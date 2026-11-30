/* ==========================================================================
   quiz.js — quiz "Qual Fiat combina com você?"
   Abre automaticamente 2.5s após o carregamento (uma vez por sessão de 7 dias).
   Após o quiz, recomenda um modelo com base em pontuação por resposta.
   Sem dependências externas. IIFE.
   ========================================================================== */

(function () {
  'use strict';

  // ---------- Config ----------
  var STORAGE_KEY = 'autovia_quiz_session';
  var LEGACY_KEY = 'autovia_quiz_state'; // versão antiga em localStorage — limpamos
  var AUTO_OPEN_DELAY = 1800; // ms — tempo até o auto-open
  var SCROLL_CANCEL_THRESHOLD = 500; // se já scrollou mais que isso, não auto-abre

  var WHATSAPP_BASE = 'https://wa.me/556332283900?text=';

  // ---------- Storage adapter (resiliente a file://, modo privado, storage desabilitado) ----------
  // Usa sessionStorage por padrão: cada sessão nova reabre o quiz, mas não fica
  // incomodando se o usuário fechou na mesma sessão.
  var SafeStorage = (function () {
    var fallback = {};
    function getBackend() {
      try {
        if (typeof window.sessionStorage !== 'undefined') {
          var t = '__quiz_t__';
          window.sessionStorage.setItem(t, '1');
          window.sessionStorage.removeItem(t);
          return window.sessionStorage;
        }
      } catch (e) { /* bloqueado */ }
      return null;
    }
    var backend = getBackend();
    return {
      get: function (k) {
        try { return backend ? backend.getItem(k) : (fallback[k] || null); }
        catch (e) { return fallback[k] || null; }
      },
      set: function (k, v) {
        try { if (backend) backend.setItem(k, v); else fallback[k] = v; }
        catch (e) { fallback[k] = v; }
      },
      remove: function (k) {
        try { if (backend) backend.removeItem(k); else delete fallback[k]; }
        catch (e) { delete fallback[k]; }
      },
      available: backend !== null
    };
  })();

  // Limpa qualquer estado antigo em localStorage (de versões anteriores do quiz)
  try { if (window.localStorage) window.localStorage.removeItem(LEGACY_KEY); } catch (e) {}

  // ---------- Questions ----------
  // Cada opção atribui pontos a modelos. Maior pontuação total vence.
  var QUESTIONS = [
    {
      eyebrow: 'Pergunta 1 de 4',
      title: 'O que você mais usa o carro pra fazer?',
      hint: 'Pensa no que aparece com mais frequência na sua rotina.',
      options: [
        { emoji: '🏙️', title: 'Rotina urbana e trabalho', hint: 'Cidade, agilidade, custos baixos.',
          scores: { mobi: 3, argo: 2, cronos: 1 } },
        { emoji: '👨‍👩‍👧', title: 'Família e passeios', hint: 'Espaço, conforto, viagens de fim de semana.',
          scores: { cronos: 3, pulse: 2, fastback: 1 } },
        { emoji: '🛠️', title: 'Trabalho rural ou carga', hint: 'Robustez, capacidade, dia a dia exigente.',
          scores: { strada: 3, toro: 3 } },
        { emoji: '⛰️', title: 'Aventura e atitude', hint: 'Estrada, off-road, presença na rua.',
          scores: { fastback: 3, toro: 2, pulse: 2 } }
      ]
    },
    {
      eyebrow: 'Pergunta 2 de 4',
      title: 'Quantas pessoas costumam andar com você?',
      hint: 'Considere o uso mais comum, não o eventual.',
      options: [
        { emoji: '👤', title: 'Só eu, na maior parte do tempo', hint: 'Um ou dois ocupantes.',
          scores: { mobi: 3, argo: 2 } },
        { emoji: '👥', title: 'Eu e mais uma pessoa', hint: 'Casal, eventualmente alguém a mais.',
          scores: { argo: 2, cronos: 2, pulse: 1 } },
        { emoji: '👨‍👩‍👧', title: 'De 3 a 4 pessoas', hint: 'Família pequena ou amigos.',
          scores: { pulse: 3, cronos: 2, fastback: 2, strada: 1 } },
        { emoji: '👨‍👩‍👧‍👦', title: '5 ou mais', hint: 'Família grande, equipe de trabalho.',
          scores: { toro: 3, strada: 2 } }
      ]
    },
    {
      eyebrow: 'Pergunta 3 de 4',
      title: 'Qual faixa de investimento faz mais sentido?',
      hint: 'Preço de entrada do modelo — pode ser à vista ou financiado.',
      options: [
        { emoji: '💰', title: 'Até R$ 80 mil', hint: 'Foco em economia, primeiro carro.',
          scores: { mobi: 3, argo: 2 } },
        { emoji: '💰💰', title: 'R$ 80 mil a R$ 110 mil', hint: 'Custo-benefício, bom acabamento.',
          scores: { argo: 3, cronos: 3, mobi: 1 } },
        { emoji: '💰💰💰', title: 'R$ 110 mil a R$ 150 mil', hint: 'SUVs e picapes compactas.',
          scores: { pulse: 3, strada: 3, fastback: 2 } },
        { emoji: '💰💰💰💰', title: 'Acima de R$ 150 mil', hint: 'Topo de linha, picapes médias.',
          scores: { toro: 3, fastback: 3, pulse: 1 } }
      ]
    },
    {
      eyebrow: 'Pergunta 4 de 4',
      title: 'Qual desses chama mais a sua atenção?',
      hint: 'Última pergunta — sua prioridade.',
      options: [
        { emoji: '⛽', title: 'Economia de combustível', hint: 'Baixo custo por quilômetro rodado.',
          scores: { mobi: 3, argo: 2 } },
        { emoji: '✨', title: 'Conforto e tecnologia', hint: 'ADAS, central multimídia, design moderno.',
          scores: { pulse: 3, fastback: 2, cronos: 2 } },
        { emoji: '💪', title: 'Robustez e capacidade', hint: 'Trabalho pesado, transporte, terreno difícil.',
          scores: { strada: 3, toro: 3 } },
        { emoji: '🏁', title: 'Esportividade e desempenho', hint: 'Motor turbo, presença na pista.',
          scores: { fastback: 3, pulse: 2 } }
      ]
    }
  ];

  // ---------- Models metadata (cópia local para evitar dependência) ----------
  // Se window.AUTOVIA_MODELS existir, usaremos os dados oficiais.
  var FALLBACK_MODELS = {
    pulse:    { name: 'Pulse',    category: 'SUV compacto',     price: 'A partir de R$ 101.990', image: 'images/pulse.jpg',
                description: 'O único SUV híbrido leve da categoria. Estilo italiano, posição de dirigir elevada e tecnologias ADAS para o dia a dia urbano.' },
    fastback: { name: 'Fastback', category: 'SUV coupé',        price: 'A partir de R$ 119.990', image: 'images/fastback.jpg',
                description: 'SUV coupé com design esportivo e motor turbo de 185 cv. Quem quer presença e desempenho na cidade e na estrada.' },
    toro:     { name: 'Toro',     category: 'Picape média',     price: 'A partir de R$ 142.490', image: 'images/toro.jpg',
                description: 'Picape média com tração 4x4 disponível. Capacidade de carga, conforto de SUV e versatilidade para trabalho e família.' },
    strada:   { name: 'Strada',   category: 'Picape compacta',  price: 'A partir de R$ 132.990', image: 'images/strada.jpg',
                description: 'A picape compacta mais vendida do Brasil. Robusta para o trabalho, prática para o dia a dia.' },
    cronos:   { name: 'Cronos',   category: 'Sedã compacto',    price: 'A partir de R$ 99.990',  image: 'images/cronos.jpg',
                description: 'Sedã compacto com porta-malas de 525 L. Conforto, espaço e equipamentos para a família crescer junto.' },
    argo:     { name: 'Argo',     category: 'Hatch compacto',   price: 'A partir de R$ 88.990',  image: 'images/argo.jpg',
                description: 'Hatch compacto com bom custo-benefício e equipamentos de série. Equilibra economia e estilo no segmento.' },
    mobi:     { name: 'Mobi',     category: 'Hatch popular',    price: 'A partir de R$ 69.990',  image: 'images/mobi.jpg',
                description: 'Hatch popular econômico, com manutenção barata e consumo eficiente. Ideal pra primeiro carro ou rotina urbana.' }
  };

  // Tie-breaker: ordem de preferência quando há empate
  var TIE_BREAK_ORDER = ['pulse', 'fastback', 'cronos', 'argo', 'toro', 'strada', 'mobi'];

  // ---------- State ----------
  var state = {
    currentQuestion: 0,
    answers: [], // índices das opções escolhidas em cada pergunta
    scores: {}   // model id -> pontos
  };

  var els = {};

  // ---------- Persistence helpers ----------
  function readState() {
    try {
      var raw = SafeStorage.get(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) { return null; }
  }

  function writeState(obj) {
    try { SafeStorage.set(STORAGE_KEY, JSON.stringify(obj)); }
    catch (e) { /* ignora */ }
  }

  function clearState() {
    SafeStorage.remove(STORAGE_KEY);
  }

  // Auto-open: por padrão abre toda nova sessão (incluindo Edge, Chrome, Firefox, Safari).
  // Só não abre se nesta mesma sessão o usuário já fechou/pulou/completou o quiz.
  function shouldAutoOpen() {
    // URL parameter override
    if (typeof window.location !== 'undefined' && window.location.search) {
      var q = window.location.search.toLowerCase();
      if (q.indexOf('quiz=open') !== -1 || q.indexOf('quiz=force') !== -1) return true;
      if (q.indexOf('quiz=off') !== -1 || q.indexOf('quiz=skip') !== -1) return false;
    }
    var s = readState();
    if (!s) return true;
    // Se foi fechado/completo nesta sessão, não reabre automaticamente
    if (s.closedThisSession) return false;
    return true;
  }

  // ---------- Score helpers ----------
  function applyScores(scoresMap) {
    for (var modelId in scoresMap) {
      if (Object.prototype.hasOwnProperty.call(scoresMap, modelId)) {
        state.scores[modelId] = (state.scores[modelId] || 0) + scoresMap[modelId];
      }
    }
  }

  function removeScores(scoresMap) {
    for (var modelId in scoresMap) {
      if (Object.prototype.hasOwnProperty.call(scoresMap, modelId)) {
        state.scores[modelId] = (state.scores[modelId] || 0) - scoresMap[modelId];
        if (state.scores[modelId] <= 0) delete state.scores[modelId];
      }
    }
  }

  function pickWinner() {
    var best = null, bestPoints = -1;
    for (var i = 0; i < TIE_BREAK_ORDER.length; i++) {
      var id = TIE_BREAK_ORDER[i];
      var pts = state.scores[id] || 0;
      if (pts > bestPoints) {
        bestPoints = pts;
        best = id;
      }
    }
    return best || 'pulse';
  }

  function getModelData(id) {
    var models = (typeof window !== 'undefined' && window.AUTOVIA_MODELS) ? window.AUTOVIA_MODELS : FALLBACK_MODELS;
    return models[id] || FALLBACK_MODELS[id] || FALLBACK_MODELS.pulse;
  }

  // ---------- DOM building ----------
  function buildModal() {
    var backdrop = document.createElement('div');
    backdrop.className = 'quiz-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'quiz-title');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML =
      '<div class="quiz-modal">' +
        '<div class="quiz-progress"><div class="quiz-progress__fill" data-quiz-progress></div></div>' +
        '<div class="quiz-header">' +
          '<span class="quiz-step-indicator" data-quiz-indicator>Pergunta 1 de ' + QUESTIONS.length + '</span>' +
          '<button class="quiz-close" type="button" data-quiz-close aria-label="Fechar quiz">×</button>' +
        '</div>' +
        '<div class="quiz-body">' +
          '<div class="quiz-questions" data-quiz-questions>' +
            '<p class="quiz-eyebrow" data-quiz-eyebrow>Quiz interativo</p>' +
            '<h2 class="quiz-question" id="quiz-title" data-quiz-title>...</h2>' +
            '<p class="quiz-question__hint" data-quiz-hint></p>' +
            '<div class="quiz-options" role="radiogroup" aria-labelledby="quiz-title" data-quiz-options></div>' +
          '</div>' +
          '<div class="quiz-result" data-quiz-result>' +
            '<div class="quiz-result__media">' +
              '<span class="quiz-result__badge">Recomendação personalizada</span>' +
              '<img data-quiz-result-img alt="" />' +
            '</div>' +
            '<div class="quiz-result__content">' +
              '<p class="quiz-result__category" data-quiz-result-cat></p>' +
              '<h3 class="quiz-result__name" data-quiz-result-name></h3>' +
              '<p class="quiz-result__price" data-quiz-result-price></p>' +
              '<p class="quiz-result__description" data-quiz-result-desc></p>' +
              '<div class="quiz-result__actions">' +
                '<a class="quiz-cta quiz-cta--primary" data-quiz-cta-model href="#modelos">Ver detalhes do modelo <span class="quiz-cta__arrow">→</span></a>' +
                '<a class="quiz-cta quiz-cta--ghost" data-quiz-cta-whats target="_blank" rel="noopener">Falar pelo WhatsApp <span class="quiz-cta__arrow">→</span></a>' +
              '</div>' +
              '<button class="quiz-result__retake" type="button" data-quiz-retake>↻ Refazer o quiz</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="quiz-footer">' +
          '<button class="quiz-back" type="button" data-quiz-back hidden>← Voltar</button>' +
          '<button class="quiz-skip" type="button" data-quiz-skip>Pular por enquanto</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);

    // Launcher (botão flutuante quando modal está fechado)
    var launcher = document.createElement('button');
    launcher.className = 'quiz-launcher';
    launcher.type = 'button';
    launcher.setAttribute('aria-label', 'Abrir quiz interativo');
    launcher.innerHTML = '<span class="quiz-launcher__sparkle">✨</span> Descobrir meu Fiat ideal';
    document.body.appendChild(launcher);

    // Cache element references
    els.backdrop = backdrop;
    els.modal = backdrop.querySelector('.quiz-modal');
    els.progress = backdrop.querySelector('[data-quiz-progress]');
    els.indicator = backdrop.querySelector('[data-quiz-indicator]');
    els.eyebrow = backdrop.querySelector('[data-quiz-eyebrow]');
    els.title = backdrop.querySelector('[data-quiz-title]');
    els.hint = backdrop.querySelector('[data-quiz-hint]');
    els.optionsWrap = backdrop.querySelector('[data-quiz-options]');
    els.questions = backdrop.querySelector('[data-quiz-questions]');
    els.result = backdrop.querySelector('[data-quiz-result]');
    els.resultImg = backdrop.querySelector('[data-quiz-result-img]');
    els.resultCat = backdrop.querySelector('[data-quiz-result-cat]');
    els.resultName = backdrop.querySelector('[data-quiz-result-name]');
    els.resultPrice = backdrop.querySelector('[data-quiz-result-price]');
    els.resultDesc = backdrop.querySelector('[data-quiz-result-desc]');
    els.ctaModel = backdrop.querySelector('[data-quiz-cta-model]');
    els.ctaWhats = backdrop.querySelector('[data-quiz-cta-whats]');
    els.closeBtn = backdrop.querySelector('[data-quiz-close]');
    els.backBtn = backdrop.querySelector('[data-quiz-back]');
    els.skipBtn = backdrop.querySelector('[data-quiz-skip]');
    els.retakeBtn = backdrop.querySelector('[data-quiz-retake]');
    els.launcher = launcher;
  }

  // ---------- Question rendering ----------
  function renderQuestion(idx) {
    var q = QUESTIONS[idx];
    els.eyebrow.textContent = 'Quiz interativo';
    els.indicator.textContent = q.eyebrow;
    els.title.textContent = q.title;
    els.hint.textContent = q.hint || '';

    var pct = (idx / QUESTIONS.length) * 100;
    els.progress.style.width = pct + '%';

    els.optionsWrap.innerHTML = '';
    q.options.forEach(function (opt, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('data-opt-index', i);
      btn.innerHTML =
        '<span class="quiz-option__emoji" aria-hidden="true">' + opt.emoji + '</span>' +
        '<span class="quiz-option__title">' + opt.title + '</span>' +
        (opt.hint ? '<span class="quiz-option__hint">' + opt.hint + '</span>' : '');
      btn.addEventListener('click', function () { selectOption(idx, i); });
      els.optionsWrap.appendChild(btn);
    });

    els.backBtn.hidden = idx === 0;
    els.skipBtn.hidden = false;
    els.questions.hidden = false;
    els.result.classList.remove('is-active');
    // foco no primeiro botão para teclado
    setTimeout(function () {
      var first = els.optionsWrap.querySelector('.quiz-option');
      if (first) first.focus();
    }, 80);
  }

  function selectOption(qIdx, optIdx) {
    // se já havia resposta nessa pergunta, reverte os pontos antes
    var previous = state.answers[qIdx];
    if (previous !== undefined && previous !== null) {
      removeScores(QUESTIONS[qIdx].options[previous].scores);
    }
    state.answers[qIdx] = optIdx;
    applyScores(QUESTIONS[qIdx].options[optIdx].scores);

    if (qIdx + 1 < QUESTIONS.length) {
      state.currentQuestion = qIdx + 1;
      renderQuestion(state.currentQuestion);
    } else {
      showResult();
    }
  }

  function goBack() {
    if (state.currentQuestion === 0) return;
    state.currentQuestion -= 1;
    renderQuestion(state.currentQuestion);
  }

  // ---------- Result ----------
  function showResult() {
    var winnerId = pickWinner();
    var model = getModelData(winnerId);

    els.progress.style.width = '100%';
    els.indicator.textContent = 'Resultado';
    els.questions.hidden = true;
    els.backBtn.hidden = true;
    els.skipBtn.hidden = true; // não faz sentido pular no resultado
    els.result.classList.add('is-active');

    els.resultImg.src = model.image;
    els.resultImg.alt = 'Foto do Fiat ' + model.name;
    els.resultCat.textContent = model.category;
    els.resultName.textContent = model.name;
    els.resultPrice.innerHTML = '<strong>' + model.price + '</strong>';
    els.resultDesc.textContent = model.description;

    // CTA Ver modelo: rola para a seção #modelos e fecha o modal
    els.ctaModel.onclick = function (e) {
      e.preventDefault();
      closeQuiz();
      var target = document.querySelector('#modelos');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // CTA WhatsApp pré-preenchido
    var msg = encodeURIComponent('Olá! Fiz o quiz no site e o resultado foi o Fiat ' + model.name + '. Quero saber mais sobre disponibilidade, versões e condições.');
    els.ctaWhats.href = WHATSAPP_BASE + msg;

    // marca como completo nesta sessão
    writeState({ completed: Date.now(), winner: winnerId, closedThisSession: true });
  }

  // ---------- Open / close ----------
  function openQuiz(opts) {
    opts = opts || {};
    if (opts.reset || !state.answers.length) resetState();
    document.body.classList.add('quiz-open');
    els.backdrop.classList.add('is-open');
    els.backdrop.setAttribute('aria-hidden', 'false');
    els.launcher.classList.remove('is-visible');
    renderQuestion(state.currentQuestion);
  }

  function closeQuiz() {
    document.body.classList.remove('quiz-open');
    els.backdrop.classList.remove('is-open');
    els.backdrop.setAttribute('aria-hidden', 'true');
    // marca como fechado nesta sessão (não reabre automaticamente até o usuário recarregar/reabrir o navegador)
    var prev = readState() || {};
    prev.closedThisSession = true;
    writeState(prev);
    // após fechar, exibir launcher
    setTimeout(function () { els.launcher.classList.add('is-visible'); }, 380);
  }

  function skipQuiz() {
    writeState({ dismissed: Date.now(), closedThisSession: true });
    closeQuiz();
  }

  function resetState() {
    state.currentQuestion = 0;
    state.answers = [];
    state.scores = {};
  }

  // ---------- Event wiring ----------
  function bind() {
    els.closeBtn.addEventListener('click', closeQuiz);
    els.skipBtn.addEventListener('click', skipQuiz);
    els.backBtn.addEventListener('click', goBack);
    els.retakeBtn.addEventListener('click', function () { openQuiz({ reset: true }); });
    els.launcher.addEventListener('click', function () { openQuiz({ reset: true }); });

    els.backdrop.addEventListener('click', function (e) {
      if (e.target === els.backdrop) closeQuiz();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els.backdrop.classList.contains('is-open')) {
        closeQuiz();
      }
    });
  }

  // ---------- Auto-open scheduling ----------
  function maybeAutoOpen() {
    // Suporte explícito a URL param ?quiz=reset — limpa estado e força abertura
    if (typeof window.location !== 'undefined' && window.location.search &&
        window.location.search.toLowerCase().indexOf('quiz=reset') !== -1) {
      clearState();
    }

    if (!shouldAutoOpen()) {
      // não auto-abre; mostra launcher para acesso manual
      setTimeout(function () { els.launcher.classList.add('is-visible'); }, 1500);
      return;
    }
    setTimeout(function () {
      // não abre se o usuário já scrollou muito — sinal de engajamento ativo em outro conteúdo
      var scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      if (scrollY > SCROLL_CANCEL_THRESHOLD) {
        els.launcher.classList.add('is-visible');
        return;
      }
      openQuiz();
    }, AUTO_OPEN_DELAY);
  }

  // ---------- Debug API (acessível via console em qualquer navegador) ----------
  // window.AutoviaQuiz.open()  -> força abertura
  // window.AutoviaQuiz.reset() -> limpa estado e abre
  // window.AutoviaQuiz.close() -> fecha
  function exposeDebugAPI() {
    try {
      window.AutoviaQuiz = {
        open: function () { openQuiz({ reset: true }); },
        close: closeQuiz,
        reset: function () { clearState(); openQuiz({ reset: true }); },
        storageAvailable: SafeStorage.available
      };
    } catch (e) {}
  }

  // ---------- Init ----------
  function init() {
    buildModal();
    bind();
    exposeDebugAPI();
    maybeAutoOpen();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
