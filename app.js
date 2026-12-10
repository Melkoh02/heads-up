const PREP_SECONDS = 5;
const STORAGE_LANG_KEY = "heads-up-lang";

function detectInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved && UI_STRINGS[saved]) return saved;
  } catch {
    // Ignore storage access failures
  }
  const browserLang = (navigator.language || "en").slice(0, 2).toLowerCase();
  return UI_STRINGS[browserLang] ? browserLang : "en";
}

const state = {
  lang: detectInitialLanguage(),
  selectedCategory: "people",
  roundDuration: 60,
  soundEnabled: true,
  tiltEnabled: true,
  phase: "setup", // setup | countdown | play | results
  deck: [],
  deckIndex: 0,
  currentWord: "",
  history: [],
  score: 0,
  prepLeft: PREP_SECONDS,
  timeLeft: 60,
  prepTimerId: null,
  roundTimerId: null,
  feedbackTimeoutId: null,
  tiltLocked: false,
  actionLocked: false,
  audioCtx: null
};

const screens = {
  setup: document.getElementById("screen-setup"),
  countdown: document.getElementById("screen-countdown"),
  play: document.getElementById("screen-play"),
  results: document.getElementById("screen-results")
};

const els = {
  langSelect: document.getElementById("lang-select"),
  categoryGrid: document.getElementById("category-grid"),
  durationPills: document.querySelectorAll(".pill[data-duration]"),
  toggleTilt: document.getElementById("toggle-tilt"),
  btnSound: document.getElementById("btn-sound"),
  soundIcon: document.getElementById("sound-icon"),
  btnStart: document.getElementById("btn-start"),
  btnCancelCountdown: document.getElementById("btn-cancel-countdown"),
  countdownCategory: document.getElementById("countdown-category-label"),
  countdownNumber: document.getElementById("countdown-number"),
  timerDisplay: document.getElementById("timer-display"),
  timerBarTrack: document.getElementById("timer-bar-track"),
  timerBarFill: document.getElementById("timer-bar-fill"),
  scoreDisplay: document.getElementById("score-display"),
  wordText: document.getElementById("word-text"),
  feedbackLabel: document.getElementById("feedback-label"),
  btnPass: document.getElementById("btn-pass"),
  btnCorrect: document.getElementById("btn-correct"),
  btnEndRound: document.getElementById("btn-end-round"),
  resultsCategory: document.getElementById("results-category-label"),
  resultsHeading: document.getElementById("results-heading"),
  resultsScore: document.getElementById("results-score"),
  resultsList: document.getElementById("results-list"),
  btnPlayAgain: document.getElementById("btn-play-again"),
  btnChangeCategory: document.getElementById("btn-change-category")
};

function t(key) {
  const strings = UI_STRINGS[state.lang] || UI_STRINGS.en;
  return strings[key] || UI_STRINGS.en[key] || key;
}

function getCategoryLabel(categoryKey) {
  const category = CATEGORIES[categoryKey];
  return category.labels[state.lang] || category.labels.en;
}

function getCategoryDescription(categoryKey) {
  const category = CATEGORIES[categoryKey];
  return category.descriptions[state.lang] || category.descriptions.en;
}

function getCategoryWords(categoryKey) {
  const category = CATEGORIES[categoryKey];
  return category.words[state.lang] || category.words.en;
}

function renderLanguageOptions() {
  els.langSelect.innerHTML = "";
  LANGUAGES.forEach((lang) => {
    const option = document.createElement("option");
    option.value = lang.code;
    option.textContent = `${lang.flag} ${lang.label}`;
    option.selected = lang.code === state.lang;
    els.langSelect.appendChild(option);
  });
}

function renderCategories() {
  els.categoryGrid.innerHTML = "";
  Object.entries(CATEGORIES).forEach(([key, category]) => {
    const btn = document.createElement("button");
    const isSelected = key === state.selectedCategory;
    btn.className = `category-card${isSelected ? " is-selected" : ""}`;
    btn.type = "button";
    btn.dataset.category = key;
    btn.setAttribute("aria-pressed", String(isSelected));

    const emoji = document.createElement("span");
    emoji.className = "category-emoji";
    emoji.textContent = category.emoji;

    const title = document.createElement("span");
    title.className = "category-title";
    title.textContent = getCategoryLabel(key);

    const desc = document.createElement("span");
    desc.className = "category-desc";
    desc.textContent = getCategoryDescription(key);

    btn.append(emoji, title, desc);
    btn.addEventListener("click", () => {
      state.selectedCategory = key;
      els.categoryGrid.querySelectorAll(".category-card").forEach((card) => {
        const active = card === btn;
        card.classList.toggle("is-selected", active);
        card.setAttribute("aria-pressed", String(active));
      });
    });

    els.categoryGrid.appendChild(btn);
  });
}

function applyTranslations() {
  const langMeta = LANGUAGES.find((item) => item.code === state.lang) || LANGUAGES[0];
  document.documentElement.lang = langMeta.code;
  document.documentElement.dir = langMeta.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  els.btnSound.title = state.soundEnabled ? t("soundOn") : t("soundOff");
  renderCategories();
}

function showScreen(name) {
  state.phase = name;
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle("screen--active", key === name);
  });
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function ensureAudioContext() {
  if (!state.soundEnabled) return null;
  if (!state.audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      state.audioCtx = new AudioContextClass();
    }
  }
  if (state.audioCtx && state.audioCtx.state === "suspended") {
    state.audioCtx.resume().catch(() => {});
  }
  return state.audioCtx;
}

function playTone(freq, duration = 0.12, type = "sine", gainVal = 0.18) {
  const ctx = ensureAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);

  gain.gain.setValueAtTime(gainVal, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

function playBeep(kind) {
  if (!state.soundEnabled) return;
  if (kind === "tick") playTone(520, 0.08, "sine", 0.14);
  if (kind === "go") playTone(880, 0.22, "triangle", 0.2);
  if (kind === "correct") {
    playTone(587, 0.09, "triangle", 0.18);
    setTimeout(() => playTone(880, 0.14, "triangle", 0.2), 70);
  }
  if (kind === "pass") playTone(290, 0.15, "sawtooth", 0.12);
  if (kind === "end") {
    playTone(440, 0.14, "triangle", 0.18);
    setTimeout(() => playTone(330, 0.28, "triangle", 0.18), 140);
  }
}

async function requestTiltPermissionIfNeeded() {
  if (!state.tiltEnabled) return;
  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    try {
      const response = await DeviceOrientationEvent.requestPermission();
      if (response !== "granted") {
        state.tiltEnabled = false;
        els.toggleTilt.checked = false;
      }
    } catch {
      // Ignore if permission request is blocked or unsupported
    }
  }
}

function clearTimers() {
  clearInterval(state.prepTimerId);
  clearInterval(state.roundTimerId);
  clearTimeout(state.feedbackTimeoutId);
  state.prepTimerId = null;
  state.roundTimerId = null;
  state.feedbackTimeoutId = null;
}

function startCountdown() {
  clearTimers();
  ensureAudioContext();
  requestTiltPermissionIfNeeded();

  els.countdownCategory.textContent = getCategoryLabel(state.selectedCategory);

  state.prepLeft = PREP_SECONDS;
  renderCountdownNumber(state.prepLeft);
  showScreen("countdown");
  playBeep("tick");

  state.prepTimerId = setInterval(() => {
    state.prepLeft -= 1;
    if (state.prepLeft > 0) {
      renderCountdownNumber(state.prepLeft);
      playBeep("tick");
    } else {
      clearInterval(state.prepTimerId);
      state.prepTimerId = null;
      beginRound();
    }
  }, 1000);
}

function renderCountdownNumber(num) {
  els.countdownNumber.textContent = num;
  els.countdownNumber.style.animation = "none";
  void els.countdownNumber.offsetWidth;
  els.countdownNumber.style.animation = "";
}

function beginRound() {
  clearTimers();
  state.deck = shuffle(getCategoryWords(state.selectedCategory));
  state.deckIndex = 0;
  state.history = [];
  state.score = 0;
  state.timeLeft = state.roundDuration;
  state.tiltLocked = false;
  state.actionLocked = false;

  screens.play.classList.remove("flash-correct", "flash-pass");
  els.feedbackLabel.classList.remove("is-visible");
  els.scoreDisplay.textContent = "0";
  updateTimerUI();
  nextWord();

  showScreen("play");
  playBeep("go");

  if (state.roundDuration > 0) {
    state.roundTimerId = setInterval(() => {
      state.timeLeft -= 1;
      updateTimerUI();
      if (state.timeLeft <= 5 && state.timeLeft > 0) {
        playBeep("tick");
      }
      if (state.timeLeft <= 0) {
        finishRound();
      }
    }, 1000);
  }
}

function updateTimerUI() {
  if (state.roundDuration <= 0) {
    els.timerDisplay.textContent = t("noLimit");
    els.timerDisplay.classList.remove("is-low");
    els.timerBarTrack.classList.add("is-hidden");
    els.timerBarFill.style.width = "100%";
    return;
  }

  els.timerBarTrack.classList.remove("is-hidden");
  els.timerDisplay.textContent = Math.max(0, state.timeLeft);
  els.timerDisplay.classList.toggle("is-low", state.timeLeft <= 10);
  const pct = Math.max(0, (state.timeLeft / state.roundDuration) * 100);
  els.timerBarFill.style.width = `${pct}%`;
}

function nextWord() {
  if (state.deckIndex >= state.deck.length) {
    state.deck = shuffle(getCategoryWords(state.selectedCategory));
    state.deckIndex = 0;
  }
  state.currentWord = state.deck[state.deckIndex];
  state.deckIndex += 1;
  els.wordText.textContent = state.currentWord;
}

function handleAnswer(correct) {
  if (state.phase !== "play" || state.actionLocked) return;

  state.actionLocked = true;
  state.history.push({ word: state.currentWord, correct });

  if (correct) {
    state.score += 1;
    els.scoreDisplay.textContent = String(state.score);
  }

  playBeep(correct ? "correct" : "pass");
  flashStage(correct);

  setTimeout(() => {
    if (state.phase === "play") {
      nextWord();
      state.actionLocked = false;
    }
  }, 260);
}

function flashStage(correct) {
  clearTimeout(state.feedbackTimeoutId);
  screens.play.classList.remove("flash-correct", "flash-pass");
  screens.play.classList.add(correct ? "flash-correct" : "flash-pass");
  els.feedbackLabel.textContent = correct ? t("gotIt") : t("pass");
  els.feedbackLabel.classList.add("is-visible");

  state.feedbackTimeoutId = setTimeout(() => {
    screens.play.classList.remove("flash-correct", "flash-pass");
    els.feedbackLabel.classList.remove("is-visible");
  }, 350);
}

function finishRound() {
  clearTimers();
  playBeep("end");

  const expired = state.roundDuration > 0 && state.timeLeft <= 0;
  els.resultsHeading.textContent = expired ? t("timesUp") : t("roundComplete");
  els.resultsCategory.textContent = getCategoryLabel(state.selectedCategory);
  els.resultsScore.textContent = String(state.score);
  els.resultsList.innerHTML = "";

  if (state.history.length === 0) {
    const empty = document.createElement("li");
    empty.className = "results-item results-item--pass";
    empty.textContent = t("noWords");
    els.resultsList.appendChild(empty);
  } else {
    state.history.forEach((entry) => {
      const li = document.createElement("li");
      li.className = `results-item ${
        entry.correct ? "results-item--correct" : "results-item--pass"
      }`;

      const wordSpan = document.createElement("span");
      wordSpan.textContent = entry.word;

      const badge = document.createElement("span");
      badge.className = `results-badge ${
        entry.correct ? "results-badge--correct" : "results-badge--pass"
      }`;
      badge.textContent = entry.correct ? t("gotItBadge") : t("passedBadge");

      li.append(wordSpan, badge);
      els.resultsList.appendChild(li);
    });
  }

  showScreen("results");
}

function handleOrientation(event) {
  if (state.phase !== "play" || !state.tiltEnabled) return;
  const gamma = event.gamma;
  const beta = event.beta;
  if (gamma === null && beta === null) return;

  const isLandscape = window.innerWidth > window.innerHeight;
  const angle = isLandscape ? gamma : beta;
  if (angle === null) return;

  if (!state.tiltLocked) {
    if (isLandscape) {
      if (angle > -35 && angle < 35) return;
      if (angle < -115 || (angle > 35 && angle < 65)) {
        state.tiltLocked = true;
        handleAnswer(true);
      } else if (angle > 115 || (angle < -35 && angle > -65)) {
        state.tiltLocked = true;
        handleAnswer(false);
      }
    } else {
      if (angle > 128) {
        state.tiltLocked = true;
        handleAnswer(true);
      } else if (angle < 52) {
        state.tiltLocked = true;
        handleAnswer(false);
      }
    }
  } else {
    if (isLandscape) {
      if (Math.abs(angle) >= 72 && Math.abs(angle) <= 108) {
        state.tiltLocked = false;
      }
    } else if (angle >= 70 && angle <= 110) {
      state.tiltLocked = false;
    }
  }
}

// Event Listeners
els.langSelect.addEventListener("change", () => {
  state.lang = els.langSelect.value;
  try {
    localStorage.setItem(STORAGE_LANG_KEY, state.lang);
  } catch {
    // Ignore storage access failures
  }
  applyTranslations();
});

els.durationPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    state.roundDuration = Number(pill.dataset.duration);
    els.durationPills.forEach((p) => {
      p.classList.toggle("is-selected", p === pill);
    });
  });
});

els.toggleTilt.addEventListener("change", () => {
  state.tiltEnabled = els.toggleTilt.checked;
});

els.btnSound.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  els.soundIcon.textContent = state.soundEnabled ? "🔊" : "🔇";
  els.btnSound.title = state.soundEnabled ? t("soundOn") : t("soundOff");
});

els.btnStart.addEventListener("click", startCountdown);
els.btnCancelCountdown.addEventListener("click", () => {
  clearTimers();
  showScreen("setup");
});

els.btnPass.addEventListener("click", () => handleAnswer(false));
els.btnCorrect.addEventListener("click", () => handleAnswer(true));
els.btnEndRound.addEventListener("click", finishRound);

els.btnPlayAgain.addEventListener("click", startCountdown);
els.btnChangeCategory.addEventListener("click", () => showScreen("setup"));

window.addEventListener("deviceorientation", handleOrientation);
window.addEventListener("keydown", (event) => {
  if (state.phase !== "play") return;
  if (event.code === "ArrowRight" || event.code === "Space" || event.code === "Enter") {
    event.preventDefault();
    handleAnswer(true);
  } else if (event.code === "ArrowLeft" || event.key.toLowerCase() === "p") {
    event.preventDefault();
    handleAnswer(false);
  } else if (event.code === "Escape") {
    finishRound();
  }
});

// Initialize UI
renderLanguageOptions();
applyTranslations();
