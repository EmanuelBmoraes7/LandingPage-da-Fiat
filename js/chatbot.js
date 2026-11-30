/* ====== Emanuel Chatbot Widget — Autovia Fiat ======
 * Configure CHAT_API_URL para apontar para seu endpoint.
 */
(function () {
  'use strict';

  // ⚙️ URL do endpoint do chat (TanStack server route).
  // Em produção, troque pelo domínio onde o backend Lovable está hospedado.
  var CHAT_API_URL = (window.EMANUEL_API_URL) ||
    (location.hostname === 'localhost'
      ? 'http://localhost:5173/api/public/chat'
      : location.origin.includes('lovable')
        ? location.origin + '/api/public/chat'
        : 'https://project--62249d33-be78-45ee-9e7f-b1d8dbe5a52b.lovable.app/api/public/chat');

  var AVATAR = (window.EMANUEL_AVATAR) || 'images/emanuel.jpg';

  var GREETING = 'Oii! 👋 Sou o Emanuel, da Autovia Fiat Palmas. Posso te ajudar a escolher o Fiat ideal, tirar dúvidas sobre modelos, preços, financiamento ou agendar um test drive 🚗💨\n\nNo que posso te ajudar hoje?';

  // Estado da conversa
  var history = []; // [{ role: 'user'|'assistant', content: string }]
  var isOpen = false;
  var isSending = false;

  // ===== Render do widget =====
  var root = document.createElement('div');
  root.className = 'emanuel-chat';
  root.innerHTML =
    '<div class="emanuel-panel" role="dialog" aria-label="Chat com Emanuel" popover="manual">' +
      '<div class="emanuel-header">' +
        '<img class="emanuel-avatar" src="' + AVATAR + '" alt="Emanuel" onerror="this.style.display=\'none\'"/>' +
        '<div class="emanuel-info">' +
          '<div class="emanuel-name">Emanuel <span aria-hidden="true">·</span> <span style="font-weight:400;font-size:12px;opacity:.7">Autovia Fiat</span></div>' +
          '<div class="emanuel-status"><span class="emanuel-dot"></span>Online agora</div>' +
        '</div>' +
        '<button class="emanuel-close" aria-label="Fechar chat">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M6 18L18 6"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="emanuel-messages" id="emanuel-messages" aria-live="polite"></div>' +
      '<form class="emanuel-form" id="emanuel-form">' +
        '<textarea class="emanuel-input" id="emanuel-input" placeholder="Escreva sua mensagem..." rows="1" maxlength="500" aria-label="Mensagem" style="resize:none" autocomplete="off" autocorrect="off" spellcheck="true"></textarea>' +
        '<button class="emanuel-send" type="submit" aria-label="Enviar">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>' +
        '</button>' +
      '</form>' +
    '</div>' +
    '<button class="emanuel-bubble" aria-label="Abrir chat com Emanuel">' +
      '<img class="emanuel-bubble-avatar" src="' + AVATAR + '" alt="Emanuel" onerror="this.replaceWith(Object.assign(document.createElement(\'div\'),{innerHTML:\'💬\',style:\'font-size:30px\'}))"/>' +
    '</button>';

  document.body.appendChild(root);

  var bubble = root.querySelector('.emanuel-bubble');
  var panel = root.querySelector('.emanuel-panel');
  var closeBtn = root.querySelector('.emanuel-close');
  var messagesEl = root.querySelector('#emanuel-messages');
  var form = root.querySelector('#emanuel-form');
  var input = root.querySelector('#emanuel-input');
  var sendBtn = form.querySelector('.emanuel-send');
  var badge = root.querySelector('#emanuel-badge');

  function addMessage(role, text) {
    var div = document.createElement('div');
    div.className = 'emanuel-msg ' + role;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTyping() {
    var t = document.createElement('div');
    t.className = 'emanuel-typing';
    t.id = 'emanuel-typing-indicator';
    t.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(t);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }
  function hideTyping() {
    var t = document.getElementById('emanuel-typing-indicator');
    if (t) t.remove();
  }

  function openPanel() {
    // Usa Popover API quando disponível — move o painel pro top layer,
    // de modo que ele funcione mesmo quando há um <dialog> modal aberto no site.
    try {
      if (typeof panel.showPopover === 'function') {
        panel.showPopover();
      } else {
        panel.classList.add('open');
      }
    } catch (err) {
      panel.classList.add('open');
    }
    isOpen = true;
    if (badge) badge.style.display = 'none';
    if (history.length === 0) {
      addMessage('bot', GREETING);
      history.push({ role: 'assistant', content: GREETING });
    }
    setTimeout(function () { input.focus(); }, 100);
  }
  function closePanel() {
    try {
      if (typeof panel.hidePopover === 'function' && panel.matches(':popover-open')) {
        panel.hidePopover();
      } else {
        panel.classList.remove('open');
      }
    } catch (err) {
      panel.classList.remove('open');
    }
    isOpen = false;
  }

  bubble.addEventListener('click', function () {
    if (isOpen) closePanel(); else openPanel();
  });
  closeBtn.addEventListener('click', closePanel);

  // Auto-resize textarea
  input.addEventListener('input', function () {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 100) + 'px';
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text || isSending) return;

    addMessage('user', text);
    history.push({ role: 'user', content: text });
    input.value = '';
    input.style.height = 'auto';
    isSending = true;
    sendBtn.disabled = true;
    showTyping();

    try {
      var res = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history })
      });
      hideTyping();
      if (!res.ok) {
        var msg = res.status === 429
          ? 'Opa, muita gente perguntando ao mesmo tempo 😅 Tenta de novo em alguns segundinhos!'
          : res.status === 402
            ? 'Eita, atingimos o limite de mensagens por hoje 🙈 Fala comigo no WhatsApp: (63) 3228-3900'
            : 'Ih, tive um problema técnico aqui 😬 Pode tentar de novo?';
        addMessage('bot', msg);
        return;
      }
      var data = await res.json();
      var reply = (data && data.reply) || 'Desculpa, não consegui responder agora 😔';
      addMessage('bot', reply);
      history.push({ role: 'assistant', content: reply });
    } catch (err) {
      hideTyping();
      addMessage('bot', 'Sem conexão no momento 📡 Tenta de novo em instantes!');
    } finally {
      isSending = false;
      sendBtn.disabled = false;
      input.focus();
    }
  });
})();
