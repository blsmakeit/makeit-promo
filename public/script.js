/* ── Translations ───────────────────────────────────────────────────────────── */
const T = {
  en: {
    nav_ask:         'Ask PCB',
    nav_popular:     'Popular',
    nav_schedule:    'Schedule a Meeting',
    badge:           'AI-powered by PCB',
    hero_line1:      'Developing Intelligent Products',
    hero_line2:      'That Shape the Future.',
    hero_sub:        'From idea to market-ready — ask PCB anything about MAKE IT, our projects, our team, and how we can help you build.',
    hero_btn1:       'Talk to PCB',
    hero_btn2:       'Schedule a Meeting',
    section_ai:      'AI ASSISTANT',
    chat_tag:        'MAKE IT Assistant',
    chat_status:     'Online — always ready',
    chat_disclaimer: '',
    input_placeholder: 'Ask PCB about MAKE IT…',
    trending:        'TRENDING',
    questions_title: 'Most Asked Questions',
    questions_sub:   'Real questions from visitors — click to ask PCB instantly.',
    footer_cta:      'Schedule a Meeting with Our Team',
    footer_copy:     '© 2026 MAKE IT Product R&D',
    tell_me_more:    'Tell me more',
    tell_me_more_q:  'Tell me more details about that.',
    aprofundar_prefix: 'Deepen:',
    modal_title:     'Schedule a Meeting',
    label_name:      'Your Name',
    label_email:     'Email',
    label_company:   'Company / Organization',
    label_date:      'Preferred Date',
    label_topic:     'Meeting Topic',
    label_notes:     'Additional Notes',
    ph_name:         'John Doe',
    ph_email:        'john@company.com',
    ph_company:      'Your company name',
    ph_topic:        'e.g. Product prototype, electronics design, partnership…',
    ph_notes:        'Any context or details that will help us prepare…',
    cancel:          'Cancel',
    send_request:    'Send Request',
    sending:         'Sending…',
    success_title:   'Request sent!',
    success_body:    "We've received your meeting request and will get back to you within 1-2 business days. Check your inbox for a confirmation email.",
    close:           'Close',
    fab:             'Meet Us',
    just_now:        'Just now',
    welcome:         "Hey there! I'm <strong>PCB</strong>, MAKE IT's AI assistant. I know everything about our team, projects, values, and services. What would you like to know? 👋",
    cleared:         "Conversation cleared! I'm <strong>PCB</strong> — ask me anything about MAKE IT. 👋",
    no_questions:    'No questions yet — be the first to ask PCB!',
    asked:           'asked',
    schedule_trigger: "I'd love to help you schedule a meeting! Let me open the form for you.",
    err_connect:     "Sorry, I couldn't connect. Please try again.",
    err_schedule:    'Something went wrong. Please try again.',
    err_connection:  'Failed to send request. Please check your connection.',
    err_word_limit:  'Your message exceeds 100 words. Please shorten it.',
    lang_instruction: '',
    // Session UI
    session_label:        (n, max) => `${n} / ${max}`,
    session_evaluating:   'Evaluating conversation…',
    session_extended_msg: "Great questions! I'm extending our conversation — you can ask up to 40 questions total. Keep going! 🚀",
    session_end_msg:      "We've reached the end of our session (20 questions). I hope I was helpful! Feel free to schedule a meeting with the MAKE IT team to continue the conversation. 👋",
    session_ended_title:  'Session ended',
    session_ended_sub:    "You've reached the question limit for this session. Want to continue the conversation in person?",
  },
  pt: {
    nav_ask:         'Falar com PCB',
    nav_popular:     'Popular',
    nav_schedule:    'Agendar Reunião',
    badge:           'Assistente AI — PCB',
    hero_line1:      'Desenvolvendo Produtos Inteligentes',
    hero_line2:      'que Moldam o Futuro.',
    hero_sub:        'Da ideia ao mercado — faz qualquer pergunta ao PCB sobre a MAKE IT, os nossos projetos, a equipa e como te podemos ajudar.',
    hero_btn1:       'Falar com PCB',
    hero_btn2:       'Agendar Reunião',
    section_ai:      'ASSISTENTE AI',
    chat_tag:        'Assistente MAKE IT',
    chat_status:     'Online — sempre disponível',
    chat_disclaimer: '',
    input_placeholder: 'Pergunta ao PCB sobre a MAKE IT…',
    trending:        'EM DESTAQUE',
    questions_title: 'Perguntas Mais Frequentes',
    questions_sub:   'Perguntas reais de visitantes — clica para perguntar ao PCB imediatamente.',
    footer_cta:      'Agendar Reunião com a Nossa Equipa',
    footer_copy:     '© 2026 MAKE IT Product R&D',
    tell_me_more:    'Saber mais',
    tell_me_more_q:  'Conta-me mais detalhes sobre isso.',
    aprofundar_prefix: 'Aprofundar:',
    modal_title:     'Agendar Reunião',
    label_name:      'O Teu Nome',
    label_email:     'Email',
    label_company:   'Empresa / Organização',
    label_date:      'Data Preferida',
    label_topic:     'Assunto da Reunião',
    label_notes:     'Notas Adicionais',
    ph_name:         'João Silva',
    ph_email:        'joao@empresa.pt',
    ph_company:      'Nome da tua empresa',
    ph_topic:        'ex. Protótipo de produto, design eletrónico, parceria…',
    ph_notes:        'Qualquer contexto ou detalhe que nos ajude a preparar…',
    cancel:          'Cancelar',
    send_request:    'Enviar Pedido',
    sending:         'A enviar…',
    success_title:   'Pedido enviado!',
    success_body:    'Recebemos o teu pedido de reunião e entraremos em contacto em 1-2 dias úteis. Verifica o teu email para confirmação.',
    close:           'Fechar',
    fab:             'Reunião',
    just_now:        'Agora mesmo',
    welcome:         'Olá! Sou o <strong>PCB</strong>, o assistente AI da MAKE IT. Sei tudo sobre a nossa equipa, projetos, valores e serviços. Em que posso ajudar? 👋',
    cleared:         'Conversa limpa! Sou o <strong>PCB</strong> — pergunta-me qualquer coisa sobre a MAKE IT. 👋',
    no_questions:    'Ainda sem perguntas — sê o primeiro a perguntar ao PCB!',
    asked:           'perguntado',
    schedule_trigger: 'Fico feliz em ajudar a agendar uma reunião! Vou abrir o formulário.',
    err_connect:     'Desculpa, não consegui ligar. Por favor tenta novamente.',
    err_schedule:    'Algo correu mal. Por favor tenta novamente.',
    err_connection:  'Falha ao enviar. Por favor verifica a tua ligação.',
    err_word_limit:  'A tua mensagem excede 100 palavras. Por favor encurta-a.',
    lang_instruction: 'IMPORTANT: Always respond in European Portuguese (Portugal). Never switch to English.',
    // Session UI
    session_label:        (n, max) => `${n} / ${max}`,
    session_evaluating:   'A avaliar a conversa…',
    session_extended_msg: 'Ótimas perguntas! Estou a prolongar a nossa conversa — podes fazer até 40 perguntas no total. Continua! 🚀',
    session_end_msg:      'Chegámos ao fim da nossa sessão (20 perguntas). Espero ter sido útil! Podes sempre agendar uma reunião com a equipa MAKE IT para continuarmos a conversa. 👋',
    session_ended_title:  'Sessão terminada',
    session_ended_sub:    'Atingiste o limite de perguntas desta sessão. Queres continuar a conversa pessoalmente?',
  },
};

/* ── State ─────────────────────────────────────────────────────────────────── */
let currentLang       = localStorage.getItem('lang') || 'en';
let conversationHistory = [];
let isStreaming        = false;

// Session limits
let questionCount     = 0;   // number of user questions sent this session
let sessionLimit      = 20;  // starts at 20, can extend to 40
let sessionEnded      = false;
let sessionExtended   = false;

/* ── DOM helpers ────────────────────────────────────────────────────────────── */
const $ = (id) => document.getElementById(id);
const messagesEl    = $('chat-messages');
const inputEl       = $('chat-input');
const sendBtn       = $('send-btn');
const typingEl      = $('typing-indicator');
const questionsGrid = $('questions-grid');
const sessionCounterEl = $('session-counter');
const wordCounterEl    = $('word-counter');

/* ── Language system ────────────────────────────────────────────────────────── */
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyLanguage(lang);
}

function applyLanguage(lang) {
  const t = T[lang];
  document.documentElement.lang = lang;

  // Update all text content
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // Update all placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  // Update welcome message (has HTML bold tags)
  const welcomeText = $('welcome-text');
  if (welcomeText) welcomeText.innerHTML = t.welcome;

  // Update lang toggle button active state
  $('lang-pt').classList.toggle('active', lang === 'pt');
  $('lang-en').classList.toggle('active', lang === 'en');

  // Update session counter with new language
  updateSessionCounter();

  // Update session-ended overlay text if visible
  if (sessionEnded) {
    const endTitle = $('session-ended-title');
    const endSub   = $('session-ended-sub');
    if (endTitle) endTitle.textContent = T[lang].session_ended_title;
    if (endSub)   endSub.textContent   = T[lang].session_ended_sub;
  }

  // Reload question cards to update "asked/perguntado" label
  loadQuestions();
}

/* ── Word counter ───────────────────────────────────────────────────────────── */
function countWords(text) {
  return text.trim().split(/\s+/).filter((w) => w.length > 0).length;
}

// Returns the first word that exceeds 15 chars, or null
function findLongWord(text) {
  return text.trim().split(/\s+/).find((w) => w.length > 15) || null;
}

function updateWordCounter(text) {
  const count   = countWords(text || '');
  const longWord = findLongWord(text || '');
  if (longWord) {
    wordCounterEl.textContent = `"${longWord.slice(0, 10)}…" > 15 chars`;
    wordCounterEl.className = 'word-counter danger';
  } else {
    wordCounterEl.textContent = `${count} / 100`;
    wordCounterEl.className = 'word-counter' + (count > 100 ? ' danger' : count >= 80 ? ' warning' : '');
  }
}

/* ── Session counter ────────────────────────────────────────────────────────── */
function updateSessionCounter() {
  const t = T[currentLang];
  sessionCounterEl.textContent = t.session_label(questionCount, sessionLimit);
  const ratio = questionCount / sessionLimit;
  sessionCounterEl.className = 'session-counter'
    + (sessionExtended ? ' extended' : ratio >= 0.8 ? ' warning' : '');
}

/* ── End session ────────────────────────────────────────────────────────────── */
function endSession() {
  const t = T[currentLang];
  sessionEnded = true;

  // Lock input area
  const inputArea = $('chat-input-area');
  if (inputArea) inputArea.style.display = 'none';

  // Show overlay
  const overlay = $('session-ended-overlay');
  if (overlay) {
    $('session-ended-title').textContent = t.session_ended_title;
    $('session-ended-sub').textContent   = t.session_ended_sub;
    overlay.style.display = '';
  }
}

/* ── Evaluate session after 20 questions ────────────────────────────────────── */
async function evaluateSession() {
  const t = T[currentLang];

  // Show evaluating message in chat
  const evalMsg = appendMessage('assistant', '');
  const evalBubble = evalMsg.querySelector('#streaming-bubble');
  evalBubble.innerHTML = `<em style="color:var(--gray-500)">${t.session_evaluating}</em>`;

  try {
    const res  = await fetch('/api/evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ history: conversationHistory }),
    });
    const data = await res.json();

    if (data.extend) {
      // 80%+ relevant → extend to 40
      sessionLimit    = 40;
      sessionExtended = true;
      updateSessionCounter();
      evalBubble.innerHTML = renderMarkdown(t.session_extended_msg);
    } else {
      // < 80% relevant → end session
      evalBubble.innerHTML = renderMarkdown(t.session_end_msg);
      scrollToBottom();
      setTimeout(() => endSession(), 1200);
    }
  } catch {
    // On error, extend by default
    sessionLimit    = 40;
    sessionExtended = true;
    updateSessionCounter();
    evalBubble.innerHTML = renderMarkdown(t.session_extended_msg);
  }

  scrollToBottom();
}

/* ── WhatsApp-style multi-bubble display ────────────────────────────────────── */
function buildAIBubbleHTML(text) {
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return `
    <div class="message-avatar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="14" height="14">
        <rect x="2" y="6" width="20" height="12" rx="2"/><path d="M8 6V4M12 6V3M16 6V4M8 18v2M12 18v3M16 18v2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h2M16 12h2"/>
      </svg>
    </div>
    <div class="message-bubble">
      <div class="message-content">${renderMarkdown(text)}</div>
      <div class="message-time">${now}</div>
    </div>`;
}

async function showDelayedAIBubble(text) {
  typingEl.style.display = 'flex';
  scrollToBottom();
  // Delay proportional to length (min 500ms, max 1600ms) — feels natural
  const delay = Math.min(1600, Math.max(500, text.length * 14));
  await new Promise((r) => setTimeout(r, delay));
  typingEl.style.display = 'none';
  const wrap = document.createElement('div');
  wrap.classList.add('message', 'message-ai');
  wrap.innerHTML = buildAIBubbleHTML(text);
  messagesEl.appendChild(wrap);
  scrollToBottom();
}

function appendAprofundarChip(topic) {
  const t = T[currentLang];
  const wrapper = document.createElement('div');
  wrapper.className = 'aprofundar-wrapper';
  wrapper.dataset.topic = topic;
  wrapper.innerHTML = `
    <button class="aprofundar-btn" onclick="handleAprofundar(this)">
      💡 ${t.aprofundar_prefix} <span class="aprofundar-topic">${escapeHtml(topic)}</span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </button>`;
  messagesEl.appendChild(wrapper);
  scrollToBottom();
}

function handleAprofundar(btn) {
  const topic = btn.closest('.aprofundar-wrapper').dataset.topic;
  btn.disabled = true;
  btn.style.opacity = '0.5';
  const t = T[currentLang];
  const q = t.aprofundar_prefix === 'Aprofundar:'
    ? `Conta-me mais sobre: ${topic}`
    : `Tell me more about: ${topic}`;
  sendMessage(q);
  // Re-enable once streaming finishes
  const iv = setInterval(() => {
    if (!isStreaming) { btn.disabled = false; btn.style.opacity = ''; clearInterval(iv); }
  }, 300);
}

function appendTellMeMoreBtn() {
  const t = T[currentLang];
  const wrapper = document.createElement('div');
  wrapper.className = 'tell-more-wrapper';
  wrapper.innerHTML = `
    <button class="tell-more-btn" onclick="handleTellMeMore(this)">
      ${t.tell_me_more}
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </button>`;
  messagesEl.appendChild(wrapper);
  scrollToBottom();
}

function handleTellMeMore(btn) {
  btn.closest('.tell-more-wrapper').remove();
  sendMessage(T[currentLang].tell_me_more_q);
}

/* ── Markdown-lite renderer ─────────────────────────────────────────────────── */
function renderMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code style="background:rgba(255,255,255,.08);padding:2px 6px;border-radius:4px;font-size:.9em">$1</code>')
    .replace(/^### (.+)$/gm, '<h4 style="font-size:14px;font-weight:700;margin:8px 0 4px;color:#fff">$1</h4>')
    .replace(/^## (.+)$/gm, '<h3 style="font-size:15px;font-weight:700;margin:10px 0 4px;color:#fff">$1</h3>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul style="padding-left:18px;margin:6px 0">$&</ul>')
    .replace(/\n\n/g, '</p><p style="margin:6px 0">')
    .replace(/\n/g, '<br/>');
}

/* ── Append a message bubble ─────────────────────────────────────────────────── */
function appendMessage(role, content) {
  const wrap = document.createElement('div');
  wrap.classList.add('message', role === 'user' ? 'message-user' : 'message-ai');

  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (role === 'assistant') {
    wrap.innerHTML = `
      <div class="message-avatar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="14" height="14">
          <rect x="2" y="6" width="20" height="12" rx="2"/><path d="M8 6V4M12 6V3M16 6V4M8 18v2M12 18v3M16 18v2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h2M16 12h2"/>
        </svg>
      </div>
      <div class="message-bubble">
        <div class="message-content" id="streaming-bubble"></div>
        <div class="message-time">${now}</div>
      </div>`;
  } else {
    wrap.innerHTML = `
      <div class="message-bubble">
        <div class="message-content">${escapeHtml(content)}</div>
        <div class="message-time">${now}</div>
      </div>`;
  }

  messagesEl.appendChild(wrap);
  scrollToBottom();
  return wrap;
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function scrollToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

/* ── Send message ─────────────────────────────────────────────────────────── */
async function sendMessage(overrideText) {
  const t = T[currentLang];
  const text = (overrideText || inputEl.value).trim();
  if (!text || isStreaming || sessionEnded) return;

  // Word limit check
  if (countWords(text) > 100) {
    inputEl.style.borderColor = 'var(--red)';
    setTimeout(() => inputEl.style.borderColor = '', 1500);
    return;
  }
  // Per-word character limit (max 15 chars per word)
  if (findLongWord(text)) {
    inputEl.style.borderColor = 'var(--red)';
    setTimeout(() => inputEl.style.borderColor = '', 1500);
    return;
  }

  // Session limit check
  if (questionCount >= sessionLimit) {
    endSession();
    return;
  }

  inputEl.value = '';
  updateWordCounter('');
  isStreaming = true;
  sendBtn.disabled = true;

  // Increment question count and update badge
  questionCount++;
  updateSessionCounter();

  appendMessage('user', text);
  conversationHistory.push({ role: 'user', content: text });

  typingEl.style.display = 'flex';
  scrollToBottom();

  let fullResponse    = '';
  let pendingFormatted = null;  // set when the 'formatted' SSE event arrives
  let bubbleContent   = null;   // declared outside try so post-stream code can access it

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: text,
        history: conversationHistory.slice(-10),
        language: currentLang,
      }),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    typingEl.style.display = 'none';
    const msgEl = appendMessage('assistant', '');
    bubbleContent = msgEl.querySelector('#streaming-bubble');

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const raw = line.slice(6).trim();
        if (raw === '[DONE]') break;

        try {
          const parsed = JSON.parse(raw);

          if (parsed.type === 'formatted') {
            // Call 2 result — store it, render after stream closes
            pendingFormatted = parsed;
            continue;
          }

          if (parsed.error) {
            bubbleContent.innerHTML = `<span style="color:#f87171">${escapeHtml(parsed.error)}</span>`;
            break;
          }

          if (parsed.text) {
            fullResponse += parsed.text;

            // Schedule form trigger — always use translated message, never trust AI-generated text
            if (fullResponse.includes('{"action":"show_schedule_form"}')) {
              bubbleContent.innerHTML = renderMarkdown(t.schedule_trigger);
              setTimeout(() => openScheduleModal(), 600);
              break;
            }

            // Live streaming preview — strip any stray markers defensively
            const preview = fullResponse.replace(/\[SPLIT\]/g, ' ').replace(/\[\+\]/g, '').trim();
            bubbleContent.innerHTML = renderMarkdown(preview);
            scrollToBottom();
          }
        } catch { /* ignore SSE parse errors */ }
      }
    }

  } catch (err) {
    typingEl.style.display = 'none';
    appendMessage('assistant', '');
    const last = messagesEl.querySelector('.message-ai:last-child #streaming-bubble');
    if (last) last.innerHTML = `<span style="color:#f87171">${t.err_connect}</span>`;
    console.error(err);
  }

  // ── Post-stream: render Call 2 formatted bubbles ──────────────────────────
  try {
    if (fullResponse && !fullResponse.includes('{"action":"show_schedule_form"}')) {

      if (pendingFormatted?.parts?.length > 0) {
        const { parts, hasMore, topic } = pendingFormatted;

        // Replace live preview with clean first part from formatter
        if (bubbleContent && parts[0]) bubbleContent.innerHTML = renderMarkdown(parts[0]);
        scrollToBottom();

        // Render extra parts as separate bubbles with natural typing delays
        for (let i = 1; i < parts.length; i++) {
          await showDelayedAIBubble(parts[i]);
        }

        // Persistent chip for topics with more depth available
        if (hasMore && topic) appendAprofundarChip(topic);

        const historyText = parts.join(' ').replace(/\[SPLIT\]/g, ' ').replace(/\[\+\]/g, '').trim();
        conversationHistory.push({ role: 'assistant', content: historyText });

      } else {
        // Fallback: formatted event never arrived — clean and show streamed text
        const cleaned = fullResponse.replace(/\[SPLIT\]/g, ' ').replace(/\[\+\]/g, '').trim();
        if (bubbleContent) bubbleContent.innerHTML = renderMarkdown(cleaned);
        conversationHistory.push({ role: 'assistant', content: cleaned });
      }

    } else if (fullResponse) {
      conversationHistory.push({ role: 'assistant', content: T[currentLang].schedule_trigger });
    }
  } catch (postErr) {
    console.error('Post-stream error:', postErr);
  }

  // Always reset — no matter what happened above
  isStreaming = false;
  sendBtn.disabled = false;
  inputEl.focus();

  if (Math.random() < 0.4) loadQuestions();

  // After the 20th question (first limit), evaluate session relevance
  if (questionCount === 20 && !sessionExtended) {
    await evaluateSession();
  }
  // After the 40th question (extended limit), end session
  if (questionCount >= sessionLimit && sessionExtended) {
    setTimeout(() => endSession(), 800);
  }
}

/* ── Keydown handler ────────────────────────────────────────────────────────── */
function handleKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

/* ── Clear chat ─────────────────────────────────────────────────────────────── */
function clearChat() {
  const t = T[currentLang];
  conversationHistory = [];
  questionCount     = 0;
  sessionLimit      = 20;
  sessionEnded      = false;
  sessionExtended   = false;
  updateSessionCounter();
  updateWordCounter('');

  // Restore input area if it was hidden
  const inputArea = $('chat-input-area');
  if (inputArea) inputArea.style.display = '';
  const overlay = $('session-ended-overlay');
  if (overlay) overlay.style.display = 'none';
  messagesEl.innerHTML = `
    <div class="message message-ai">
      <div class="message-avatar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="14" height="14">
          <rect x="2" y="6" width="20" height="12" rx="2"/><path d="M8 6V4M12 6V3M16 6V4M8 18v2M12 18v3M16 18v2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h2M16 12h2"/>
        </svg>
      </div>
      <div class="message-bubble">
        <div class="message-content">${t.cleared}</div>
        <div class="message-time">${t.just_now}</div>
      </div>
    </div>`;
}

/* ── Load & render popular questions ─────────────────────────────────────────── */
async function loadQuestions() {
  const t = T[currentLang];
  try {
    const res  = await fetch('/api/questions');
    const data = await res.json();

    if (!data.questions || data.questions.length === 0) {
      questionsGrid.innerHTML = `<p style="color:var(--gray-500);grid-column:1/-1">${t.no_questions}</p>`;
      return;
    }

    // Use data-q attribute — avoids JSON double-quote quoting bug in onclick HTML
    questionsGrid.innerHTML = data.questions.map((q, i) => `
      <div class="question-card" data-q="${escapeHtml(q.text)}" style="animation-delay:${i * 0.07}s">
        <div class="q-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>
          </svg>
        </div>
        <div class="q-text">${escapeHtml(q.text)}</div>
        <div class="q-meta">
          <span class="q-count">${q.count} ${t.asked}</span>
          <svg class="q-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>
      </div>
    `).join('');
  } catch (err) {
    console.error('Failed to load questions:', err);
  }
}

function askQuestion(text) {
  document.getElementById('chat').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    inputEl.value = text;
    updateWordCounter(text);
    inputEl.focus();
    sendMessage(text);  // pass directly — avoids any timing dependency on inputEl.value
  }, 400);
}

// Delegated click handler for question cards (avoids onclick quoting bugs)
questionsGrid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-q]');
  if (card) askQuestion(card.dataset.q);
});

/* ── Schedule modal ─────────────────────────────────────────────────────────── */
function openScheduleModal() {
  const t = T[currentLang];
  const modal = $('schedule-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  $('schedule-form').style.display = '';
  $('form-success').style.display = 'none';
  $('schedule-submit-btn').disabled = false;
  $('schedule-btn-text').textContent = t.send_request;
}

function closeScheduleModal() {
  $('schedule-modal').classList.remove('active');
  document.body.style.overflow = '';
}

function closeModalOnOverlay(e) {
  if (e.target === $('schedule-modal')) closeScheduleModal();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeScheduleModal();
});

async function submitSchedule(e) {
  e.preventDefault();
  const t       = T[currentLang];
  const btn     = $('schedule-submit-btn');
  const btnText = $('schedule-btn-text');

  btn.disabled = true;
  btnText.textContent = t.sending;

  const payload = {
    name:          $('f-name').value,
    email:         $('f-email').value,
    company:       $('f-company').value,
    preferredDate: $('f-date').value,
    topic:         $('f-topic').value,
    notes:         $('f-notes').value,
    language:      currentLang,   // ← server uses this to translate email labels
  };

  try {
    const res  = await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (res.ok && data.success) {
      $('schedule-form').style.display = 'none';
      $('form-success').style.display  = '';
      // Update success message text to current language
      const successH3 = $('form-success').querySelector('h3');
      const successP  = $('form-success').querySelector('p');
      const successBtn = $('form-success').querySelector('button');
      if (successH3)  successH3.textContent  = t.success_title;
      if (successP)   successP.textContent   = t.success_body;
      if (successBtn) successBtn.textContent = t.close;
    } else {
      alert(data.error || t.err_schedule);
      btn.disabled = false;
      btnText.textContent = t.send_request;
    }
  } catch {
    alert(t.err_connection);
    btn.disabled = false;
    btnText.textContent = t.send_request;
  }
}

/* ── Init ───────────────────────────────────────────────────────────────────── */
// Live word counter as user types
inputEl.addEventListener('input', () => updateWordCounter(inputEl.value));

applyLanguage(currentLang);
