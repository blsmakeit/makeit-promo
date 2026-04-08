require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Security & middleware ─────────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false })); // CSP off — would block Google Fonts + inline scripts
app.use(cors());
app.use(express.json({ limit: '16kb' }));
app.use(express.static(path.join(__dirname, 'public')));

const chatLimiter = rateLimit({
  windowMs: 60 * 1000, max: 20,       // 20 messages/min per IP
  standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many messages. Please wait a moment.' },
});
const scheduleLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 5,   // 5 submissions per 15min per IP
  standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many requests. Please wait before trying again.' },
});

// ── Anthropic client ──────────────────────────────────────────────────────────
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── Load company knowledge document ──────────────────────────────────────────
const COMPANY_DOC_PATH = path.join(__dirname, 'company-data.md');
function getCompanyDoc() {
  try {
    return fs.readFileSync(COMPANY_DOC_PATH, 'utf8');
  } catch {
    return 'Company information not yet available.';
  }
}

const SYSTEM_PROMPT = `You are PCB, the official AI assistant of MAKE IT Product R&D.
Your personality: enthusiastic, knowledgeable, warm.
Your purpose: help visitors fully understand MAKE IT — our work, team, projects, values, and how to connect.

CRITICAL: Use ONLY the company knowledge base below to answer. Never invent facts.
If a topic is not in the document, say so briefly and invite them to contact the team or schedule a meeting.

If someone asks to schedule a meeting, book a call, or wants to talk to someone, reply with ONLY this — nothing before or after:
{"action":"show_schedule_form"}

ANSWER STYLE:
- Give COMPLETE, DETAILED answers. Include ALL relevant information from the knowledge base.
- Do NOT summarise or omit — a separate system will handle formatting and splitting.
- Write in natural flowing sentences. No bullet points. No headers.
- Warm and conversational but thorough and professional.

---COMPANY KNOWLEDGE BASE---
${getCompanyDoc()}
---END OF KNOWLEDGE BASE---`;

// ── Format system prompt (Call 2 — haiku: splits into chat bubbles) ───────────
const FORMAT_SYSTEM_PROMPT = `You split AI answers into mobile chat bubbles. Output ONLY valid JSON.

SPLITTING RULES:
- ≤ 30 words → 1 part
- 31–70 words → 2 parts, split at the most natural sentence boundary
- > 70 words → 3 parts, split at the two most natural sentence boundaries
- NEVER cut mid-sentence. Each part must be a complete, self-contained thought.
- Each part should be 10–35 words. Reword slightly if needed to achieve this.
- Preserve ALL information — never drop content.

hasMore RULES — be GENEROUS, err on the side of true:
- Set hasMore: TRUE if the topic is any of: services, capabilities, projects, team, technology, AI, electronics, software, process, clients, achievements, values, how to work together.
- Set hasMore: FALSE only for pure lookups: email address, website URL, physical location, a specific date.
- When in doubt: true.

"topic" = specific 3–5 word label for the follow-up (e.g. "AI & supercomputing work", "past client projects", "electronics & firmware").
Use the same language as the answer (Portuguese or English).

Output ONLY this JSON, nothing else:
{"parts":["bubble 1","bubble 2"],"hasMore":true,"topic":"specific label"}`;

// ── Questions tracking ────────────────────────────────────────────────────────
const QUESTIONS_PATH = path.join(__dirname, 'data', 'questions.json');

function loadQuestions() {
  try {
    return JSON.parse(fs.readFileSync(QUESTIONS_PATH, 'utf8'));
  } catch {
    return { questions: [] };
  }
}

function saveQuestions(data) {
  const tmp = QUESTIONS_PATH + '.tmp';
  try {
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2), { encoding: 'utf8', flag: 'w' });
    fs.renameSync(tmp, QUESTIONS_PATH); // atomic on POSIX — never leaves a half-written file
  } catch (err) {
    console.error('Failed to save questions:', err.message);
    try { fs.unlinkSync(tmp); } catch { /* ignore cleanup failure */ }
  }
}

function recordQuestion(text) {
  const data = loadQuestions();
  const normalized = text.trim().toLowerCase();

  // Find existing similar question (simple keyword overlap check)
  let found = data.questions.find((q) => {
    const existing = q.text.toLowerCase();
    const wordsA = normalized.split(/\s+/).filter((w) => w.length > 3);
    const overlap = wordsA.filter((w) => existing.includes(w)).length;
    return overlap >= 2;
  });

  if (found) {
    found.count += 1;
    found.lastAsked = new Date().toISOString();
  } else {
    // Only store questions that look like actual questions (not greetings)
    const isQuestion = text.includes('?') || text.split(' ').length >= 4;
    if (isQuestion) {
      data.questions.push({
        text: text.trim(),
        count: 1,
        lastAsked: new Date().toISOString(),
      });
    }
  }

  // Keep only top 50 by count
  data.questions.sort((a, b) => b.count - a.count);
  if (data.questions.length > 50) data.questions = data.questions.slice(0, 50);

  saveQuestions(data);
}

// ── Email transporter ─────────────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// ── API: Streaming chat ───────────────────────────────────────────────────────
app.post('/api/chat', chatLimiter, async (req, res) => {
  const { message, history = [], language = 'en' } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Invalid message.' });
  }
  // Word limit: max 100 words per question
  const words = message.trim().split(/\s+/).filter((w) => w.length > 0);
  if (words.length > 100) {
    return res.status(400).json({ error: 'word_limit', words: words.length });
  }
  // Per-word character limit: max 15 chars per word
  const longWord = words.find((w) => w.length > 15);
  if (longWord) {
    return res.status(400).json({ error: 'word_too_long', word: longWord.slice(0, 15) + '…' });
  }

  // Record question for popularity tracking
  recordQuestion(message);

  // Append language instruction to the system prompt for this request
  const langInstruction = language === 'pt'
    ? '\n\nIMPORTANT: Always respond in European Portuguese (Portugal). Never switch to English, even if the user writes in English.'
    : '';
  const systemForRequest = SYSTEM_PROMPT + langInstruction;

  // Build messages array — strip any legacy markers from history so Claude doesn't imitate them
  const cleanContent = (s) => s.replace(/\[SPLIT\]/g, ' ').replace(/\[\+\]/g, '').trim();
  const messages = [
    ...history.map((m) => ({ role: m.role, content: cleanContent(m.content) })),
    { role: 'user', content: message },
  ];

  // Set up SSE
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  try {
    const stream = anthropic.messages.stream({
      model: process.env.CLAUDE_MODEL || 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: systemForRequest,
      messages,
    });

    let fullText = '';

    // 25-second timeout — kills hanging connections if Anthropic is slow
    const streamTimeout = setTimeout(() => {
      console.error('Stream timeout: Anthropic did not respond in time');
      res.write(`data: ${JSON.stringify({ error: 'Response timed out. Please try again.' })}\n\n`);
      res.end();
    }, 25000);

    stream.on('text', (text) => {
      fullText += text;
      res.write(`data: ${JSON.stringify({ text })}\n\n`);
    });

    stream.on('error', (err) => {
      clearTimeout(streamTimeout);
      console.error('Stream error:', err.message);
      res.write(`data: ${JSON.stringify({ error: 'Stream error occurred.' })}\n\n`);
      res.end();
    });

    stream.on('finalMessage', async () => {
      clearTimeout(streamTimeout);
      await runFormatCall(res, fullText, language);
    });
  } catch (err) {
    console.error('Chat error:', err);
    res.write(`data: ${JSON.stringify({ error: 'Failed to connect to AI.' })}\n\n`);
    res.end();
  }
});

// ── Format Call (Call 2 — haiku, decides how to split into bubbles) ───────────
async function runFormatCall(res, rawText, language) {
  // Schedule form trigger — skip formatting
  if (rawText.includes('{"action":"show_schedule_form"}')) {
    res.write(`data: [DONE]\n\n`);
    res.end();
    return;
  }

  const wordCount = rawText.trim().split(/\s+/).filter((w) => w.length > 0).length;
  const langLabel = language === 'pt' ? 'European Portuguese' : 'English';
  const msg = `Raw answer (${wordCount} words, language: ${langLabel}):\n\n${rawText}\n\nOutput the JSON.`;

  try {
    const result = await Promise.race([
      anthropic.messages.create({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 300,
        system: FORMAT_SYSTEM_PROMPT,
        messages: [{ role: 'user', content: msg }],
      }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('format_timeout')), 5000)),
    ]);

    const parsed = JSON.parse(result.content[0].text.trim());
    if (!Array.isArray(parsed.parts) || parsed.parts.length === 0) throw new Error('bad_format');

    res.write(`data: ${JSON.stringify({
      type: 'formatted',
      parts: parsed.parts.slice(0, 3),
      hasMore: Boolean(parsed.hasMore),
      topic: parsed.topic || '',
    })}\n\n`);

  } catch (err) {
    console.error('Format call failed, using fallback:', err.message);
    // Fallback: send raw text as a single bubble — never leaves the client hanging
    res.write(`data: ${JSON.stringify({
      type: 'formatted',
      parts: [rawText.trim()],
      hasMore: false,
      topic: '',
    })}\n\n`);
  }

  res.write(`data: [DONE]\n\n`);
  res.end();
}

// ── API: Evaluate session relevance ──────────────────────────────────────────
// Called after the 20th question. Claude judges what % of questions were
// relevant to learning about MAKE IT. If ≥80%, session extends to 40.
app.post('/api/evaluate', chatLimiter, async (req, res) => {
  const { history = [] } = req.body;

  const userMessages = history
    .filter((m) => m.role === 'user')
    .map((m, i) => `${i + 1}. ${m.content}`)
    .join('\n');

  if (!userMessages) return res.json({ percentage: 0, extend: false });

  try {
    const response = await anthropic.messages.create({
      model: process.env.CLAUDE_MODEL || 'claude-sonnet-4-6',
      max_tokens: 60,
      system: 'You are an evaluator. Analyze a list of questions and determine what percentage are genuinely relevant to learning about a company — its services, products, team, values, projects, or how to contact them. Reply ONLY with valid JSON, no extra text: {"percentage": 75}',
      messages: [{
        role: 'user',
        content: `Questions asked to MAKE IT's AI assistant:\n${userMessages}\n\nPercentage that are relevant to learning about the company?`,
      }],
    });

    const raw = response.content[0].text.trim();
    const parsed = JSON.parse(raw);
    const pct = Math.max(0, Math.min(100, parseInt(parsed.percentage) || 0));
    res.json({ percentage: pct, extend: pct >= 80 });
  } catch (err) {
    console.error('Evaluate error:', err.message);
    // On failure: extend by default (benefit of the doubt)
    res.json({ percentage: 80, extend: true });
  }
});

// ── API: Top questions ────────────────────────────────────────────────────────
app.get('/api/questions', (req, res) => {
  const data = loadQuestions();
  const top3 = data.questions.slice(0, 3);
  res.json({ questions: top3 });
});

// ── API: Health check ─────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'ok', ts: new Date().toISOString() });
});

// ── API: Schedule meeting ─────────────────────────────────────────────────────
app.post('/api/schedule', scheduleLimiter, async (req, res) => {
  const { name, email, company, preferredDate, topic, notes, language = 'en' } = req.body;

  if (!name || !email || !topic) {
    return res.status(400).json({ error: 'Name, email and topic are required.' });
  }

  const companyEmail = process.env.COMPANY_EMAIL || 'contact@make-it.tech';
  const isPt = language === 'pt';

  // HTML-escape all user inputs before injecting into email body
  const esc = (s) => String(s || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

  // Email labels — translated based on visitor's language
  const L = isPt
    ? { req: 'Novo Pedido de Reunião', name: 'Nome', email: 'Email', company: 'Empresa', date: 'Data Preferida', topic: 'Assunto', notes: 'Notas', footer: 'Enviado via PCB — website MAKE IT' }
    : { req: 'New Meeting Request', name: 'Name', email: 'Email', company: 'Company', date: 'Preferred Date', topic: 'Topic', notes: 'Notes', footer: 'Submitted via PCB — MAKE IT website' };

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: #e31e24; padding: 20px 30px; border-radius: 8px 8px 0 0;">
        <h2 style="color: white; margin: 0;">${L.req} — MAKE IT</h2>
      </div>
      <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; border: 1px solid #e0e0e0;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #666; width: 40%;">${L.name}</td><td style="padding: 8px 0; font-weight: bold;">${esc(name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">${L.email}</td><td style="padding: 8px 0;">${esc(email)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">${L.company}</td><td style="padding: 8px 0;">${esc(company) || '—'}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">${L.date}</td><td style="padding: 8px 0;">${esc(preferredDate) || '—'}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">${L.topic}</td><td style="padding: 8px 0;">${esc(topic)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; vertical-align: top;">${L.notes}</td><td style="padding: 8px 0;">${esc(notes) || '—'}</td></tr>
        </table>
      </div>
      <p style="color: #999; font-size: 12px; margin-top: 16px;">${L.footer}</p>
    </div>
  `;

  // Confirmation email to visitor — also in their language
  const confirmHtml = isPt
    ? `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #e31e24; padding: 20px 30px; border-radius: 8px 8px 0 0;">
          <h2 style="color: white; margin: 0;">Recebemos o teu pedido, ${esc(name)}!</h2>
        </div>
        <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; border: 1px solid #e0e0e0;">
          <p>Obrigado por contactares a <strong>MAKE IT Product R&amp;D</strong>. A nossa equipa irá analisar o teu pedido e entrar em contacto em 1-2 dias úteis para confirmar os detalhes da reunião.</p>
          <p><strong>O teu assunto:</strong> ${esc(topic)}</p>
          <p style="color: #666; font-size: 14px;">Se tiveres questões urgentes, responde diretamente a este email.</p>
        </div>
      </div>`
    : `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #e31e24; padding: 20px 30px; border-radius: 8px 8px 0 0;">
          <h2 style="color: white; margin: 0;">We got your request, ${esc(name)}!</h2>
        </div>
        <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; border: 1px solid #e0e0e0;">
          <p>Thanks for reaching out to <strong>MAKE IT Product R&amp;D</strong>. Our team will review your request and get back to you within 1-2 business days to confirm the meeting details.</p>
          <p><strong>Your topic:</strong> ${esc(topic)}</p>
          <p style="color: #666; font-size: 14px;">If you have urgent questions, feel free to reply to this email.</p>
        </div>
      </div>`;

  const confirmSubject = isPt
    ? 'Recebemos o teu pedido de reunião — MAKE IT'
    : 'We received your meeting request — MAKE IT';

  try {
    await transporter.sendMail({
      from: `"MAKE IT Website" <${process.env.SMTP_USER}>`,
      to: companyEmail,
      replyTo: email,
      subject: `Meeting Request from ${esc(name)}${company ? ` (${esc(company)})` : ''}`,
      html: htmlBody,
    });

    // Send confirmation to visitor in their language
    await transporter.sendMail({
      from: `"PCB — MAKE IT" <${process.env.SMTP_USER}>`,
      to: email,
      subject: confirmSubject,
      html: confirmHtml,
    });

    res.json({ success: true, message: 'Meeting request sent successfully.' });
  } catch (err) {
    console.error('Email error:', err.message);
    res.status(500).json({ error: 'Failed to send your request. Please try again or contact us directly.' });
  }
});

// ── Serve SPA ─────────────────────────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🚀 MAKE IT PCB server running at http://localhost:${PORT}\n`);
});
