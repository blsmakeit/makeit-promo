/* ── Translations ───────────────────────────────────────────────────────────── */
const T = {
  en: {
    nav_ask:         'Ask PCB',
    nav_popular:     'Popular',
    nav_schedule:    'Schedule a Meeting',
    badge:           'AI-powered by PCB',
    hero_line1:      "Building Tomorrow's",
    hero_line2:      'Products, Today.',
    hero_sub:        'From idea to market-ready — ask PCB anything about MAKE IT, our projects, our team, and how we can help you build.',
    hero_btn1:       'Talk to PCB',
    hero_btn2:       'Schedule a Meeting',
    section_ai:      'AI ASSISTANT',
    chat_tag:        'MAKE IT Assistant',
    chat_status:     'Online — always ready',
    chat_disclaimer: 'PCB uses your company document to answer. Keep it updated for best results.',
    input_placeholder: 'Ask PCB about MAKE IT…',
    trending:        'TRENDING',
    questions_title: 'Most Asked Questions',
    questions_sub:   'Real questions from visitors — click to ask PCB instantly.',
    footer_cta:      'Schedule a Meeting with Our Team',
    footer_copy:     '© 2026 MAKE IT Product R&D. Powered by PCB.',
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
    lang_instruction: '',  // no instruction needed — default is English
  },
  pt: {
    nav_ask:         'Falar com PCB',
    nav_popular:     'Popular',
    nav_schedule:    'Agendar Reunião',
    badge:           'Assistente AI — PCB',
    hero_line1:      'Construindo os Produtos',
    hero_line2:      'de Amanhã, Hoje.',
    hero_sub:        'Da ideia ao mercado — faz qualquer pergunta ao PCB sobre a MAKE IT, os nossos projetos, a equipa e como te podemos ajudar.',
    hero_btn1:       'Falar com PCB',
    hero_btn2:       'Agendar Reunião',
    section_ai:      'ASSISTENTE AI',
    chat_tag:        'Assistente MAKE IT',
    chat_status:     'Online — sempre disponível',
    chat_disclaimer: 'O PCB usa o documento da empresa para responder. Mantém-no atualizado para melhores resultados.',
    input_placeholder: 'Pergunta ao PCB sobre a MAKE IT…',
    trending:        'EM DESTAQUE',
    questions_title: 'Perguntas Mais Frequentes',
    questions_sub:   'Perguntas reais de visitantes — clica para perguntar ao PCB imediatamente.',
    footer_cta:      'Agendar Reunião com a Nossa Equipa',
    footer_copy:     '© 2026 MAKE IT Product R&D. Com tecnologia PCB.',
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
    lang_instruction: 'IMPORTANT: Always respond in European Portuguese (Portugal). Never switch to English.',
  },
};

/* ── State ─────────────────────────────────────────────────────────────────── */
let currentLang = localStorage.getItem('lang') || 'en';
let conversationHistory = [];
let isStreaming = false;

/* ── DOM helpers ────────────────────────────────────────────────────────────── */
const $ = (id) => document.getElementById(id);
const messagesEl    = $('chat-messages');
const inputEl       = $('chat-input');
const sendBtn       = $('send-btn');
const typingEl      = $('typing-indicator');
const questionsGrid = $('questions-grid');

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

  // Reload question cards to update "asked/perguntado" label
  loadQuestions();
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
  const t = T[currentLang];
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
  if (!text || isStreaming) return;

  inputEl.value = '';
  isStreaming = true;
  sendBtn.disabled = true;

  appendMessage('user', text);
  conversationHistory.push({ role: 'user', content: text });

  typingEl.style.display = 'flex';
  scrollToBottom();

  let fullResponse = '';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: text,
        history: conversationHistory.slice(-10),
        language: currentLang,            // ← tells server which language Claude should reply in
      }),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    typingEl.style.display = 'none';
    const msgEl = appendMessage('assistant', '');
    const bubbleContent = msgEl.querySelector('#streaming-bubble');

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

          if (parsed.error) {
            bubbleContent.innerHTML = `<span style="color:#f87171">${escapeHtml(parsed.error)}</span>`;
            break;
          }

          if (parsed.text) {
            fullResponse += parsed.text;

            // Detect schedule form trigger from AI
            if (fullResponse.includes('{"action":"show_schedule_form"}')) {
              typingEl.style.display = 'none';
              const cleanResponse = fullResponse.replace('{"action":"show_schedule_form"}', '').trim();
              bubbleContent.innerHTML = cleanResponse
                ? renderMarkdown(cleanResponse)
                : t.schedule_trigger;
              setTimeout(() => openScheduleModal(), 600);
              break;
            }

            bubbleContent.innerHTML = renderMarkdown(fullResponse);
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

  if (fullResponse && !fullResponse.includes('{"action":"show_schedule_form"}')) {
    conversationHistory.push({ role: 'assistant', content: fullResponse });
  } else if (fullResponse) {
    conversationHistory.push({ role: 'assistant', content: T[currentLang].schedule_trigger });
  }

  isStreaming = false;
  sendBtn.disabled = false;
  inputEl.focus();

  if (Math.random() < 0.4) loadQuestions();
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

    questionsGrid.innerHTML = data.questions.map((q, i) => `
      <div class="question-card" onclick="askQuestion(${JSON.stringify(q.text)})" style="animation-delay:${i * 0.07}s">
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
  inputEl.value = text;
  document.getElementById('chat').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    inputEl.focus();
    sendMessage();
  }, 500);
}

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
applyLanguage(currentLang);
