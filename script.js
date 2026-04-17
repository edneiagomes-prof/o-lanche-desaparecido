
const ASSETS = {
  openingBg: "assets/fundos/abertura.png",
  openingCharacter: "assets/personagens/julia-lanchando.png",
  narrativeBg: "assets/fundos/narrativa.png",
  questionBg: "assets/fundos/questao.png",
  timeoutBg: "assets/fundos/preto.png",
  wrongBg: "assets/fundos/preto.png",
  correctBg: "assets/fundos/certo.png",
  clueBg: "assets/fundos/pista.png",
  timeoutCharacter: "assets/personagens/julia-triste-em-pe.png",
  wrongCharacter: "assets/personagens/julia-chorando-na-carteira.png",
  correctCharacter: "assets/personagens/julia-vitoria-time.png",
  narrativeImages: [
    "assets/narrativas/narrativa1.png",
    "assets/narrativas/narrativa2.png",
    "assets/narrativas/narrativa3.png",
    "assets/narrativas/narrativa4.png",
    "assets/narrativas/narrativa5.png",
    "assets/narrativas/narrativa6.png",
    "assets/narrativas/narrativa7.png",
    "assets/narrativas/narrativa8.png",
    "assets/narrativas/narrativa9.png"
  ],
  suspects: {
    THALES: "assets/suspeitos/thales.png",
    PATRÍCIA: "assets/suspeitos/patricia.png",
    VERA: "assets/suspeitos/vera.png",
    PEDRO: "assets/suspeitos/pedro.png"
  }
};

const AUDIO = {
  backgroundMusic: "audio/tema.mp3",
  correctSfx: "audio/resposta-certa.mp3",
  wrongSfx: "audio/resposta-errada.mp3",
  timeoutSfx: "audio/tempo-esgotado.mp3",
  tickSfx: "audio/cronometro.mp3"
};

const NARRATIVES = [
  "Era quarta-feira, de manhã. A turma do 3º ano, da Escola Paraíso, estava na aula de Matemática com a professora Celeste. Tudo parecia normal até que Júlia precisou sair da sala para ir ao banheiro.",
  "Enquanto Júlia esteve fora, Thales, que se sentava na frente dela, foi até a lixeira para apontar o seu lápis.",
  "Vera, que se sentava do lado direito de Júlia, levantou-se para mostrar um adesivo à Ana.",
  "Patrícia, que se sentava do lado esquerdo de Júlia, virou-se para trás e começou a conversar com Matheus.",
  "A professora Celeste não gostou de toda aquela movimentação e pediu que todos se sentassem e fizessem a atividade em silêncio.",
  "Pedro, que se sentava atrás de Júlia, falou: “Eu só fui pegar a minha borracha que caiu!”",
  "Quando estava perto da hora do recreio, Júlia pegou sua mochila do chão e procurou o lanche. Procurou uma vez, duas vezes… e nada. O lanche havia desaparecido.",
  "Assustada e triste, ela avisou imediatamente a professora, que decidiu investigar o caso com atenção.",
  "A professora começou observando os colegas que se sentavam perto de Júlia. E suspeitou de 4 estudantes: Thales, Patrícia, Vera e Pedro. Qual deles pegou o lanche da menina?"
];

const QUESTIONS = [
  { id: 1, level: 1, prompt: "5 + 6 = ?", options: ["12", "10", "11", "13"], correctIndex: 2 },
  { id: 2, level: 1, prompt: "9 - 4 = ?", options: ["4", "5", "6", "3"], correctIndex: 1 },
  { id: 3, level: 1, prompt: "7 + 3 = ?", options: ["9", "10", "11", "8"], correctIndex: 1 },
  { id: 4, level: 1, prompt: "10 - 2 = ?", options: ["6", "7", "8", "9"], correctIndex: 2 },
  { id: 5, level: 1, prompt: "6 + 2 = ?", options: ["7", "8", "9", "6"], correctIndex: 1 },

  { id: 6, level: 2, prompt: "12 + 5 = ?", options: ["16", "17", "18", "15"], correctIndex: 1 },
  { id: 7, level: 2, prompt: "10 - 7 = ?", options: ["4", "2", "3", "5"], correctIndex: 2 },
  { id: 8, level: 2, prompt: "9 + 6 = ?", options: ["14", "15", "16", "17"], correctIndex: 1 },
  { id: 9, level: 2, prompt: "18 - 9 = ?", options: ["9", "8", "7", "6"], correctIndex: 0 },
  { id: 10, level: 2, prompt: "8 + 5 = ?", options: ["12", "13", "14", "15"], correctIndex: 1 },

  { id: 11, level: 3, prompt: "17 + 3 = ?", options: ["19", "20", "18", "17"], correctIndex: 1 },
  { id: 12, level: 3, prompt: "20 - 8 = ?", options: ["11", "12", "13", "10"], correctIndex: 1 },
  { id: 13, level: 3, prompt: "16 + 2 = ?", options: ["19", "18", "20", "17"], correctIndex: 1 },
  { id: 14, level: 3, prompt: "19 - 7 = ?", options: ["12", "11", "10", "13"], correctIndex: 0 },
  { id: 15, level: 3, prompt: "12 + 2 = ?", options: ["13", "14", "15", "17"], correctIndex: 1 }
];

const CLUES = [
  { level: 1, text: "Pista 1: O lanche de Júlia sumiu quando ela saiu da sala." },
  { level: 2, text: "Pista 2: A mochila com o lanche estava no chão, perto da carteira de Júlia." },
  { level: 3, text: "Pista 3: O culpado se agachou perto da carteira de Júlia." }
];

const FINAL_SUSPECTS = [
  { name: "THALES", note: "Sentava-se na frente de Júlia." },
  { name: "PATRÍCIA", note: "Sentava-se à esquerda de Júlia." },
  { name: "VERA", note: "Sentava-se à direita de Júlia." },
  { name: "PEDRO", note: "Sentava-se atrás de Júlia." }
];

const FINAL_CULPRIT = "PEDRO";
const FINAL_SOLUTION = "PEDRO, que se sentava atrás de Júlia, pegou o lanche.";
const QUESTION_TIME = 60;
const FINAL_TIME = 60;

const state = {
  screen: "opening",
  narrativeIndex: 0,
  questionIndex: 0,
  timeLeft: QUESTION_TIME,
  timerId: null,
  mode: null,
  levelCorrect: { 1: 0, 2: 0, 3: 0 },
  unlockedClues: [],
  muted: false,
  musicStarted: false,
  finalGuess: null,
  finalResult: null,
  installPromptEvent: null,
  installAvailable: false,
  fullscreenStatus: "idle"
};

const app = document.getElementById("app");

const audio = {
  backgroundMusic: createAudio(AUDIO.backgroundMusic, true, 0.35),
  correctSfx: createAudio(AUDIO.correctSfx, false, 0.9),
  wrongSfx: createAudio(AUDIO.wrongSfx, false, 0.9),
  timeoutSfx: createAudio(AUDIO.timeoutSfx, false, 0.9),
  tickSfx: createAudio(AUDIO.tickSfx, true, 0.35)
};

function createAudio(src, loop, volume) {
  const a = new Audio(src);
  a.loop = loop;
  a.volume = volume;
  return a;
}

function playSound(sound) {
  if (!sound || state.muted) return;
  try {
    sound.currentTime = 0;
    void sound.play().catch(() => {});
  } catch (_) {}
}

function startLoop(sound) {
  if (!sound || state.muted) return;
  try {
    void sound.play().catch(() => {});
  } catch (_) {}
}

function stopLoop(sound) {
  if (!sound) return;
  try {
    sound.pause();
    sound.currentTime = 0;
  } catch (_) {}
}

function setMusicPlaying(shouldPlay) {
  if (!audio.backgroundMusic) return;
  if (state.muted || !shouldPlay) {
    try { audio.backgroundMusic.pause(); } catch (_) {}
    return;
  }
  try {
    void audio.backgroundMusic.play().catch(() => {});
  } catch (_) {}
}

function safeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function getCurrentQuestion() {
  return QUESTIONS[state.questionIndex] || null;
}

function getCurrentLevel() {
  return getCurrentQuestion()?.level || 1;
}

function getQuestionPositionInLevel(questionIndex) {
  const current = QUESTIONS[questionIndex];
  if (!current) return 0;
  const sameLevel = QUESTIONS.filter(q => q.level === current.level);
  return sameLevel.findIndex(q => q.id === current.id) + 1;
}

function shouldUnlockClue(score) {
  return score >= 4;
}

function totalCorrect() {
  return Object.values(state.levelCorrect).reduce((a, b) => a + b, 0);
}

function registerUnlockedClue(level, unlock) {
  if (!unlock) return;
  if (!state.unlockedClues.includes(level)) {
    state.unlockedClues.push(level);
  }
}

function clearTimer() {
  if (state.timerId) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
  stopLoop(audio.tickSfx);
}

function beginTimer(mode, duration) {
  clearTimer();
  state.mode = mode;
  state.timeLeft = duration;
  startLoop(audio.tickSfx);

  state.timerId = window.setInterval(() => {
    state.timeLeft -= 1;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      clearTimer();
      playSound(audio.timeoutSfx);

      if (mode === "question") {
        state.screen = "timeout";
      } else if (mode === "finalChallenge") {
        state.finalResult = "timeout";
        state.screen = "finalTimeout";
      }
      render();
      return;
    }
    updateTimerUI();
  }, 1000);
}

function updateTimerUI() {
  const timeNodes = document.querySelectorAll("[data-time-left]");
  const barNodes = document.querySelectorAll("[data-time-bar]");
  timeNodes.forEach(node => {
    node.textContent = state.timeLeft;
    node.classList.toggle("pulse", state.timeLeft <= 10);
  });

  const total = state.mode === "finalChallenge" ? FINAL_TIME : QUESTION_TIME;
  const pct = Math.max(0, Math.min(100, (state.timeLeft / total) * 100));
  barNodes.forEach(node => {
    node.style.width = `${pct}%`;
  });
}

function startGame() {
  state.screen = "narrative";
  state.narrativeIndex = 0;
  state.musicStarted = true;
  setMusicPlaying(true);
  render();
}

function nextNarrative() {
  if (state.narrativeIndex < NARRATIVES.length - 1) {
    state.narrativeIndex += 1;
    render();
    return;
  }
  state.screen = "question";
  render();
  beginTimer("question", QUESTION_TIME);
  updateTimerUI();
}

function answerQuestion(index) {
  const q = getCurrentQuestion();
  if (!q) return;

  clearTimer();
  if (index === q.correctIndex) {
    state.levelCorrect[q.level] += 1;
    playSound(audio.correctSfx);
    state.screen = "correct";
  } else {
    playSound(audio.wrongSfx);
    state.screen = "wrong";
  }
  render();
}

function advanceAfterFeedback() {
  const currentLevel = getCurrentLevel();
  const positionInLevel = getQuestionPositionInLevel(state.questionIndex);
  const nextIndex = state.questionIndex + 1;

  if (positionInLevel === 5) {
    registerUnlockedClue(currentLevel, shouldUnlockClue(state.levelCorrect[currentLevel]));
    state.screen = "clue";
    render();
    return;
  }

  if (nextIndex >= QUESTIONS.length) {
    openFinalChallenge();
    return;
  }

  state.questionIndex = nextIndex;
  state.screen = "question";
  render();
  beginTimer("question", QUESTION_TIME);
  updateTimerUI();
}

function continueAfterClue() {
  const nextIndex = state.questionIndex + 1;
  if (nextIndex >= QUESTIONS.length) {
    openFinalChallenge();
    return;
  }
  state.questionIndex = nextIndex;
  state.screen = "question";
  render();
  beginTimer("question", QUESTION_TIME);
  updateTimerUI();
}

function openFinalChallenge() {
  state.screen = "finalChallenge";
  state.finalGuess = null;
  state.finalResult = null;
  render();
  beginTimer("finalChallenge", FINAL_TIME);
  updateTimerUI();
}

function submitFinalGuess(name) {
  clearTimer();
  state.finalGuess = name;
  if (name === FINAL_CULPRIT) {
    state.finalResult = "win";
    playSound(audio.correctSfx);
    state.screen = "finalWin";
  } else {
    state.finalResult = "wrong";
    playSound(audio.wrongSfx);
    state.screen = "finalWrong";
  }
  render();
}

function openSolutionScreen() {
  state.screen = "finalSolution";
  render();
}

function restartGame() {
  clearTimer();
  state.screen = "opening";
  state.narrativeIndex = 0;
  state.questionIndex = 0;
  state.timeLeft = QUESTION_TIME;
  state.mode = null;
  state.levelCorrect = { 1: 0, 2: 0, 3: 0 };
  state.unlockedClues = [];
  state.finalGuess = null;
  state.finalResult = null;
  render();
}

async function safeEnterFullscreen() {
  const element = document.documentElement;
  const request = element.requestFullscreen?.bind(element)
    || element.webkitRequestFullscreen?.bind(element)
    || element.msRequestFullscreen?.bind(element);
  if (!request) {
    state.fullscreenStatus = "unsupported";
    renderTopStatus();
    return;
  }
  try {
    await Promise.resolve(request());
    state.fullscreenStatus = "entered";
  } catch (_) {
    state.fullscreenStatus = "blocked";
  }
  renderTopStatus();
}

function renderTopStatus() {
  const installClass = state.installAvailable ? "show" : "";
  const top = `
    <div class="topbar fade-in">
      <button class="chip-btn" id="mute-toggle">${state.muted ? "🔇 Som desligado" : "🔊 Som ligado"}</button>
      <button class="chip-btn" id="fullscreen-btn">⛶ Tela cheia</button>
      <button class="chip-btn ${installClass}" id="install-inline">📲 Instalar app</button>
      ${state.fullscreenStatus === "blocked" ? '<div class="chip warning">Tela cheia bloqueada pelo navegador.</div>' : ""}
      ${state.fullscreenStatus === "unsupported" ? '<div class="chip info">Tela cheia não suportada neste ambiente.</div>' : ""}
    </div>
  `;
  const existing = document.getElementById("global-topbar");
  if (existing) {
    existing.innerHTML = top;
  }
}

function renderLayout(content, bg, miniFooter = "Versão profissional máxima • HTML + CSS + JS + PWA") {
  return `
    <section class="screen fade-in" style="background-image:url('${bg}')">
      <div id="global-topbar">${renderTopOnly()}</div>
      <div class="layout slide-up">${content}</div>
      <div class="footer-mini">${miniFooter}</div>
    </section>
  `;
}

function renderTopOnly() {
  return `
    <div class="topbar">
      <button class="chip-btn" id="mute-toggle">${state.muted ? "🔇 Som desligado" : "🔊 Som ligado"}</button>
      <button class="chip-btn" id="fullscreen-btn">⛶ Tela cheia</button>
      <button class="chip-btn ${state.installAvailable ? "show" : ""}" id="install-inline">📲 Instalar app</button>
      ${state.fullscreenStatus === "blocked" ? '<div class="chip warning">Tela cheia bloqueada pelo navegador.</div>' : ""}
      ${state.fullscreenStatus === "unsupported" ? '<div class="chip info">Tela cheia não suportada neste ambiente.</div>' : ""}
    </div>
  `;
}

function timerMarkup() {
  return `
    <div class="timer-wrap">
      <div class="timer">
        <div class="timer-inner">
          <div style="font-size:1.6vw">⏰</div>
          <div class="timer-num" data-time-left>${state.timeLeft}</div>
          <div class="timer-label">seg</div>
        </div>
      </div>
      <div class="timer-bar"><div data-time-bar style="width:${Math.max(0, (state.timeLeft / (state.mode === "finalChallenge" ? FINAL_TIME : QUESTION_TIME)) * 100)}%"></div></div>
    </div>
  `;
}

function renderOpening() {
  return renderLayout(`
    <div class="opening">
      <div class="opening-copy">
        <div>
          <div class="kicker">Escape Room</div>
          <div class="kicker-sub">O lanche desaparecido</div>
        </div>

        <div>
          <div class="hero-title">Adição e subtração em um mistério matemático</div>
          <p class="hero-text">
            Resolva os desafios, libere as pistas e descubra quem pegou o lanche de Júlia.
          </p>
        </div>

        <div class="action-row">
          <button class="btn btn-red" id="start-btn">Começar investigação</button>
          <button class="btn btn-soft" id="opening-install" ${state.installAvailable ? "" : "style='display:none'"}>Instalar app</button>
        </div>
      </div>

      <div class="hero-media">
        <div class="hero-circle">
          <img src="${ASSETS.openingCharacter}" alt="Júlia com seu lanche" />
        </div>
      </div>
    </div>
  `, ASSETS.openingBg, "Instale no celular para jogar em tela cheia");
}

function renderNarrative() {
  const i = state.narrativeIndex;
  const pct = ((i + 1) / NARRATIVES.length) * 100;
  return renderLayout(`
    <div class="narrative">
      <div class="panel">
        <div class="label">Narrativa ${i + 1}</div>
        <div class="narrative-text">${safeHtml(NARRATIVES[i])}</div>
        <div class="progress-wrap">
          <button class="btn btn-red" id="next-narrative">${i === NARRATIVES.length - 1 ? "Ir para as questões" : "Próxima narrativa"}</button>
          <div class="progress"><div style="width:${pct}%"></div></div>
        </div>
      </div>
      <div class="narrative-side">
        <img src="${ASSETS.narrativeImages[i]}" alt="Cena da narrativa ${i + 1}" />
      </div>
    </div>
  `, ASSETS.narrativeBg);
}

function renderQuestion() {
  const q = getCurrentQuestion();
  return renderLayout(`
    <div class="question">
      <div class="question-main">
        <div>
          <div class="question-title">Questão ${state.questionIndex + 1}</div>
          <div class="question-meta">Nível ${q.level} • Acertos no nível: ${state.levelCorrect[q.level]}/5 • Total: ${state.questionIndex + 1}/${QUESTIONS.length}</div>
        </div>

        <div class="question-prompt">${safeHtml(q.prompt)}</div>

        <div class="answers">
          ${q.options.map((opt, idx) => `
            <button class="answer" data-answer="${idx}">
              ${String.fromCharCode(65 + idx)}) ${safeHtml(opt)}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="side">${timerMarkup()}</div>
    </div>
  `, ASSETS.questionBg);
}

function renderFeedback(type) {
  const map = {
    correct: {
      bg: ASSETS.correctBg,
      title: "PARABÉNS\nVOCÊ\nACERTOU!!!",
      image: ASSETS.correctCharacter,
      button: "Próxima questão",
      hint: "Você está cada vez mais perto de resolver o mistério."
    },
    wrong: {
      bg: ASSETS.wrongBg,
      title: "RESPOSTA\nERRADA!!!",
      image: ASSETS.wrongCharacter,
      button: "Continuar",
      hint: "Siga em frente e tente descobrir a próxima pista."
    },
    timeout: {
      bg: ASSETS.timeoutBg,
      title: "TEMPO\nESGOTADO!!!",
      image: ASSETS.timeoutCharacter,
      button: "Próxima questão",
      hint: "O relógio venceu desta vez, mas a investigação continua."
    },
    finalWrong: {
      bg: ASSETS.wrongBg,
      title: "DESAFIO FINAL\nERRADO!!!",
      image: ASSETS.wrongCharacter,
      button: "Ver solução",
      hint: `Você marcou ${state.finalGuess || "um suspeito"}, mas o culpado era outro.`
    },
    finalTimeout: {
      bg: ASSETS.timeoutBg,
      title: "TEMPO DO\nDESAFIO FINAL\nESGOTADO!!!",
      image: ASSETS.timeoutCharacter,
      button: "Ver solução",
      hint: "O tempo acabou antes da decisão final."
    },
    finalWin: {
      bg: ASSETS.correctBg,
      title: "CASO\nRESOLVIDO!!!",
      image: ASSETS.correctCharacter,
      button: "Ver solução",
      hint: "Excelente trabalho de investigação!"
    }
  };
  const cfg = map[type];
  const action = type.startsWith("final") ? "open-solution" : "feedback-next";
  return renderLayout(`
    <div class="feedback">
      <div class="feedback-copy">
        <div class="feedback-title ${type === "correct" || type === "finalWin" ? "light" : "red"}">${cfg.title}</div>
        <div class="hint">${cfg.hint}</div>
        <div>
          <button class="btn btn-red btn-arrow" id="${action}">◀ ${cfg.button}</button>
        </div>
      </div>
      <div class="feedback-media">
        <img src="${cfg.image}" alt="Tela ${type}" />
      </div>
    </div>
  `, cfg.bg);
}

function renderClue() {
  const level = getCurrentLevel();
  const unlocked = shouldUnlockClue(state.levelCorrect[level]);
  const clue = CLUES.find(c => c.level === level)?.text || "Pista não encontrada.";
  return renderLayout(`
    <div class="clue">
      <div class="clue-icon">
        <div class="clue-icon-badge">🔑</div>
      </div>
      <div class="clue-card">
        <div class="clue-title">Pista ${level}</div>
        <div class="clue-text">${safeHtml(unlocked ? clue : "Você não atingiu 4 acertos neste nível. Continue jogando para tentar descobrir o enigma!")}</div>
        <div style="margin-top:3vh">
          <button class="btn btn-red" id="continue-clue">Continuar</button>
        </div>
      </div>
    </div>
  `, ASSETS.clueBg);
}

function renderFinalChallenge() {
  return renderLayout(`
    <div class="final-challenge">
      <div class="challenge-main">
        <div class="panel">
          <div class="label">Desafio final</div>
          <div class="challenge-headline">Quem pegou o lanche de Júlia?</div>
          <div class="challenge-sub">
            Escolha um dos quatro suspeitos antes que o tempo acabe. As pistas desbloqueadas ao longo do jogo podem te ajudar.
          </div>
          <div class="suspects">
            ${FINAL_SUSPECTS.map(s => `
              <button class="suspect" data-suspect="${s.name}">
                <img src="${ASSETS.suspects[s.name]}" alt="${s.name}" />
                <div>
                  <div class="suspect-name">${s.name}</div>
                  <div class="suspect-note">${safeHtml(s.note)}</div>
                </div>
              </button>
            `).join("")}
          </div>
          <div class="install-panel">
            Pistas liberadas: ${state.unlockedClues.length}/3 • Acertos totais: ${totalCorrect()}/15
          </div>
        </div>
      </div>
      <div class="side">${timerMarkup()}</div>
    </div>
  `, ASSETS.questionBg, "Desafio final com cronômetro");
}

function renderSolution() {
  const guessLine = state.finalGuess
    ? `Sua escolha no desafio final: <strong>${safeHtml(state.finalGuess)}</strong>.`
    : "Você não chegou a fazer uma escolha no desafio final.";
  return renderLayout(`
    <div class="final-solution">
      <div class="solution-card">
        <div class="solution-title">Fim da investigação</div>
        <div class="solution-text">
          Você acertou <strong>${totalCorrect()}</strong> das 15 questões e desbloqueou <strong>${state.unlockedClues.length}</strong> pista(s).<br><br>
          ${guessLine}<br><br>
          <strong>Solução do caso:</strong> ${safeHtml(FINAL_SOLUTION)}
        </div>

        <ul class="solution-list">
          <li>✔ Pista 1: quem pegou o lanche estava sentado atrás de Júlia.</li>
          <li>✔ Pista 2: não era Thales, nem Vera, nem Patrícia.</li>
          <li>✔ Pista 3: o culpado era Pedro.</li>
        </ul>

        <div class="action-row" style="margin-top:3vh">
          <button class="btn btn-red" id="restart-btn">Jogar novamente</button>
          <button class="btn btn-soft" id="solution-install" ${state.installAvailable ? "" : "style='display:none'"}>Instalar app</button>
        </div>
      </div>
      <div class="solution-media">
        <img src="${ASSETS.correctCharacter}" alt="Vitória" />
      </div>
    </div>
  `, ASSETS.correctBg, "Pronto para usar no celular e na TV");
}

function render() {
  let html = "";
  switch (state.screen) {
    case "opening":
      html = renderOpening();
      break;
    case "narrative":
      html = renderNarrative();
      break;
    case "question":
      html = renderQuestion();
      break;
    case "correct":
      html = renderFeedback("correct");
      break;
    case "wrong":
      html = renderFeedback("wrong");
      break;
    case "timeout":
      html = renderFeedback("timeout");
      break;
    case "clue":
      html = renderClue();
      break;
    case "finalChallenge":
      html = renderFinalChallenge();
      break;
    case "finalWrong":
      html = renderFeedback("finalWrong");
      break;
    case "finalTimeout":
      html = renderFeedback("finalTimeout");
      break;
    case "finalWin":
      html = renderFeedback("finalWin");
      break;
    case "finalSolution":
      html = renderSolution();
      break;
    default:
      html = renderOpening();
  }

  app.innerHTML = html;
  bindEvents();
  updateTimerUI();
}

function bindEvents() {
  const mute = document.getElementById("mute-toggle");
  const fullscreen = document.getElementById("fullscreen-btn");
  const installInline = document.getElementById("install-inline");
  const openingInstall = document.getElementById("opening-install");
  const solutionInstall = document.getElementById("solution-install");
  const startBtn = document.getElementById("start-btn");
  const nextNarrativeBtn = document.getElementById("next-narrative");
  const feedbackNext = document.getElementById("feedback-next");
  const continueClueBtn = document.getElementById("continue-clue");
  const openSolutionBtn = document.getElementById("open-solution");
  const restartBtn = document.getElementById("restart-btn");

  if (mute) {
    mute.onclick = () => {
      state.muted = !state.muted;
      if (state.muted) {
        clearTimer();
      } else if (state.screen === "question" || state.screen === "finalChallenge") {
        startLoop(audio.tickSfx);
      }
      setMusicPlaying(state.musicStarted);
      render();
      if ((state.screen === "question" || state.screen === "finalChallenge") && !state.muted) {
        startLoop(audio.tickSfx);
      }
    };
  }

  if (fullscreen) fullscreen.onclick = safeEnterFullscreen;

  [installInline, openingInstall, solutionInstall].forEach(btn => {
    if (btn) btn.onclick = installPWA;
  });

  if (startBtn) startBtn.onclick = startGame;
  if (nextNarrativeBtn) nextNarrativeBtn.onclick = nextNarrative;
  if (feedbackNext) feedbackNext.onclick = advanceAfterFeedback;
  if (continueClueBtn) continueClueBtn.onclick = continueAfterClue;
  if (openSolutionBtn) openSolutionBtn.onclick = openSolutionScreen;
  if (restartBtn) restartBtn.onclick = restartGame;

  document.querySelectorAll("[data-answer]").forEach(btn => {
    btn.addEventListener("click", () => answerQuestion(Number(btn.getAttribute("data-answer"))));
  });

  document.querySelectorAll("[data-suspect]").forEach(btn => {
    btn.addEventListener("click", () => submitFinalGuess(btn.getAttribute("data-suspect")));
  });
}

async function installPWA() {
  if (!state.installPromptEvent) return;
  state.installPromptEvent.prompt();
  const choice = await state.installPromptEvent.userChoice.catch(() => null);
  if (choice?.outcome) {
    state.installPromptEvent = null;
    state.installAvailable = false;
    document.body.classList.remove("installable");
    render();
  }
}

function preloadAssets() {
  const images = [
    ASSETS.openingBg, ASSETS.openingCharacter, ASSETS.narrativeBg, ASSETS.questionBg,
    ASSETS.timeoutBg, ASSETS.wrongBg, ASSETS.correctBg, ASSETS.clueBg,
    ASSETS.timeoutCharacter, ASSETS.wrongCharacter, ASSETS.correctCharacter,
    ...ASSETS.narrativeImages,
    ...Object.values(ASSETS.suspects)
  ];
  images.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

function registerPWA() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.installPromptEvent = e;
    state.installAvailable = true;
    document.body.classList.add("installable");
    render();
  });

  window.addEventListener("appinstalled", () => {
    state.installPromptEvent = null;
    state.installAvailable = false;
    document.body.classList.remove("installable");
    render();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
}

function runInlineTests() {
  const tests = [
    { name: "pista com 4 acertos", pass: shouldUnlockClue(4) === true },
    { name: "sem pista com 3 acertos", pass: shouldUnlockClue(3) === false },
    { name: "questão 5 fecha nível 1", pass: getQuestionPositionInLevel(4) === 5 },
    { name: "culpado final é Pedro", pass: FINAL_CULPRIT === "Pedro" },
    { name: "existem 15 questões", pass: QUESTIONS.length === 15 }
  ];
  const failed = tests.filter(t => !t.pass);
  if (failed.length) console.warn("Testes internos com falha:", failed);
}

preloadAssets();
registerPWA();
runInlineTests();
render();
