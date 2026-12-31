(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const LETTERS = ["A", "B", "C", "D"];
  const STORE_KEY = "biogen-quiz-best-v1";
  const THEME_KEY = "biogen-quiz-theme";
  const AUTO_NEXT_MS = 1200;

  const els = {
    themeBtn: $("btn-theme"),
    start: $("screen-start"),
    quiz: $("screen-quiz"),
    end: $("screen-end"),
    countSeg: $("count-seg"),
    optShuffleQ: $("opt-shuffle-q"),
    optShuffleA: $("opt-shuffle-a"),
    btnStart: $("btn-start"),
    quizCard: $("quiz-card"),
    scorePill: $("score-pill"),
    scoreVal: $("score-val"),
    qPos: $("q-pos"),
    qTotal: $("q-total"),
    progress: $("progress"),
    progressFill: $("progress-fill"),
    qCat: $("q-cat"),
    qText: $("q-text"),
    options: $("options"),
    feedback: $("feedback"),
    btnSkip: $("btn-skip"),
    btnNext: $("btn-next"),
    endCard: $("end-card"),
    ringVal: $("ring-val"),
    ringPct: $("ring-pct"),
    ringSub: $("ring-sub"),
    ringStops: document.querySelectorAll("#ringGrad stop"),
    endTitle: $("end-title"),
    endSub: $("end-sub"),
    endBest: $("end-best"),
    statScore: $("stat-score"),
    statPerfect: $("stat-perfect"),
    statMissed: $("stat-missed"),
    btnReview: $("btn-review-missed"),
    btnReplay: $("btn-replay"),
    btnHome: $("btn-home"),
    catSection: $("cat-section"),
    catBreakdown: $("cat-breakdown"),
    reviewSection: $("review-section"),
    reviewList: $("review-list")
  };

  const state = {
    settings: { count: "all", shuffleQ: true, shuffleA: true },
    deck: [],
    index: 0,
    score: 0,
    locked: false,
    firstTry: true,
    wrongPick: null,
    results: [],
    mode: "normal",
    lastPct: 0,
    timer: null,
    flashTimer: null
  };

  /* ---------- Thème clair / sombre ---------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function ringPalette(pct) {
    const dark = currentTheme() === "dark";
    const palettes = dark
      ? {
          great: ["#2dd4bf", "#38bdf8", "#818cf8"],
          ok: ["#fbbf24", "#f59e0b", "#38bdf8"],
          low: ["#f87171", "#ef4444", "#fb923c"]
        }
      : {
          great: ["#0f766e", "#0e7490", "#4338ca"],
          ok: ["#b45309", "#d97706", "#0e7490"],
          low: ["#b91c1c", "#dc2626", "#ea580c"]
        };
    return pct >= 75 ? palettes.great : pct >= 50 ? palettes.ok : palettes.low;
  }

  function applyRingPalette() {
    const pal = ringPalette(state.lastPct || 0);
    Array.from(els.ringStops).forEach((s, i) => s.setAttribute("stop-color", pal[i]));
  }

  function applyTheme(theme, persist) {
    const dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
      } catch (e) {
        /* stockage indisponible : le choix reste actif pour la session */
      }
    }
    if (els.themeBtn) {
      const label = dark ? "Mode clair" : "Mode sombre";
      els.themeBtn.setAttribute("aria-label", "Activer le " + label.toLowerCase());
      els.themeBtn.title = "Passer en " + label.toLowerCase();
      els.themeBtn.textContent = "";
      const ic = document.createElement("span");
      ic.className = "theme-ic";
      ic.setAttribute("aria-hidden", "true");
      ic.textContent = dark ? "☀️" : "🌙";
      const lb = document.createElement("span");
      lb.className = "theme-label";
      lb.textContent = label;
      els.themeBtn.append(ic, lb);
    }
    applyRingPalette();
  }

  /* ---------- Utilitaires ---------- */
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function showScreen(name) {
    els.start.classList.toggle("hidden", name !== "start");
    els.quiz.classList.toggle("hidden", name !== "quiz");
    els.end.classList.toggle("hidden", name !== "end");
    try {
      window.scrollTo(0, 0);
    } catch (e) {
      /* ignore */
    }
  }

  function setFeedback(kind, icon, title, detail, explain) {
    const fb = els.feedback;
    fb.className = "feedback hint";
    if (kind) {
      fb.className = "feedback show " + kind;
    }
    fb.textContent = "";
    if (!kind) {
      fb.textContent = title || "";
      return;
    }
    const ic = document.createElement("span");
    ic.className = "fb-icon";
    ic.setAttribute("aria-hidden", "true");
    ic.textContent = icon;
    const body = document.createElement("span");
    body.className = "fb-body";
    const strong = document.createElement("b");
    strong.textContent = title;
    body.appendChild(strong);
    if (detail) {
      body.appendChild(document.createTextNode(" " + detail));
    }
    if (explain) {
      const ex = document.createElement("span");
      ex.className = "fb-expl";
      ex.textContent = explain;
      body.appendChild(ex);
    }
    fb.append(ic, body);
  }

  /* ---------- Construction du quiz ---------- */
  function buildDeck(ids) {
    const source = ids && ids.length
      ? QUESTIONS.filter((q) => ids.indexOf(q.id) !== -1)
      : QUESTIONS.slice();
    if (state.settings.shuffleQ) shuffle(source);
    const limited = ids && ids.length
      ? source
      : (state.settings.count === "all" ? source : source.slice(0, Number(state.settings.count)));
    return limited.map((q) => {
      const opts = q.options.map((text, i) => ({ text: text, correct: i === q.answer }));
      if (state.settings.shuffleA) shuffle(opts);
      return { id: q.id, cat: q.cat, q: q.q, explain: q.explain, options: opts };
    });
  }

  function startQuiz(ids) {
    clearTimeout(state.timer);
    clearTimeout(state.flashTimer);
    state.deck = buildDeck(ids);
    state.index = 0;
    state.score = 0;
    state.results = [];
    state.mode = ids && ids.length ? "review" : "normal";
    if (!state.deck.length) {
      showScreen("start");
      return;
    }
    showScreen("quiz");
    renderQuestion();
  }

  /* ---------- Rendu d'une question ---------- */
  function renderQuestion() {
    const item = state.deck[state.index];
    state.locked = false;
    state.firstTry = true;
    state.wrongPick = null;

    els.qPos.textContent = String(state.index + 1);
    els.qTotal.textContent = String(state.deck.length);
    els.scoreVal.textContent = String(state.score);
    els.qCat.textContent = state.mode === "review" ? item.cat + " • révision" : item.cat;
    els.qText.textContent = item.q;

    setFeedback(null, "", "Choisis la bonne réponse parmi les quatre propositions.");
    els.feedback.setAttribute("aria-live", "polite");

    els.options.textContent = "";
    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.dataset.i = String(i);
      btn.setAttribute("aria-label", LETTERS[i] + ". " + opt.text);

      const key = document.createElement("span");
      key.className = "opt-key";
      key.setAttribute("aria-hidden", "true");
      key.textContent = LETTERS[i];

      const txt = document.createElement("span");
      txt.className = "opt-text";
      txt.textContent = opt.text;

      const mark = document.createElement("span");
      mark.className = "opt-mark";
      mark.setAttribute("aria-hidden", "true");

      btn.append(key, txt, mark);
      btn.addEventListener("click", () => choose(i));
      els.options.appendChild(btn);
    });

    els.btnNext.disabled = true;
    els.btnNext.innerHTML = state.index === state.deck.length - 1
      ? 'Voir le score <span aria-hidden="true">→</span>'
      : 'Suivant <span aria-hidden="true">→</span>';
    els.btnSkip.disabled = false;
    els.btnSkip.classList.remove("hidden");

    els.quizCard.classList.remove("flash-bad", "flash-good");
    updateProgress(false);

    try {
      els.qText.focus({ preventScroll: true });
    } catch (e) {
      els.qText.focus();
    }
  }

  function updateProgress(done) {
    const total = state.deck.length;
    const pct = total ? Math.round(((state.index + (done ? 1 : 0)) / total) * 100) : 0;
    els.progressFill.style.width = pct + "%";
    els.progress.setAttribute("aria-valuenow", String(pct));
  }

  function flashCard(kind) {
    const cls = kind === "good" ? "flash-good" : "flash-bad";
    els.quizCard.classList.remove("flash-good", "flash-bad");
    void els.quizCard.offsetWidth;
    els.quizCard.classList.add(cls);
    setTimeout(() => els.quizCard.classList.remove(cls), 760);
  }

  function popScore() {
    els.scoreVal.textContent = String(state.score);
    els.scorePill.classList.remove("pop");
    void els.scorePill.offsetWidth;
    els.scorePill.classList.add("pop");
  }

  /* ---------- Réponses ---------- */
  function choose(i) {
    if (state.locked) return;
    const item = state.deck[state.index];
    const opt = item.options[i];
    if (!opt) return;
    const btn = els.options.querySelector('.option[data-i="' + i + '"]');
    if (!btn || btn.disabled) return;
    if (opt.correct) {
      handleCorrect(btn, item);
    } else {
      handleWrong(btn, i);
    }
  }

  function handleWrong(btn, i) {
    state.firstTry = false;
    if (state.wrongPick === null) {
      state.wrongPick = state.deck[state.index].options[i].text;
    }
    btn.classList.remove("flash-bad", "wrong");
    void btn.offsetWidth;
    btn.classList.add("wrong", "flash-bad");
    btn.disabled = true;
    btn.setAttribute("aria-disabled", "true");
    btn.querySelector(".opt-mark").textContent = "✗";

    clearTimeout(state.flashTimer);
    state.flashTimer = setTimeout(() => btn.classList.remove("flash-bad"), 700);

    flashCard("bad");
    els.feedback.setAttribute("aria-live", "assertive");
    setFeedback("bad", "✗", "Mauvaise réponse !", "Ce n'est pas la bonne option, réessaie.");
  }

  function handleCorrect(btn, item) {
    state.locked = true;
    const earned = state.firstTry;
    if (earned) {
      state.score += 1;
      popScore();
    }

    Array.from(els.options.children).forEach((b) => {
      b.disabled = true;
      b.setAttribute("aria-disabled", "true");
      if (b === btn) {
        b.classList.remove("dim");
        b.classList.add("correct");
        b.querySelector(".opt-mark").textContent = "✓";
      } else {
        b.classList.add("dim");
      }
    });

    recordResult(earned ? "perfect" : "retry");

    els.btnSkip.disabled = true;
    els.btnSkip.classList.add("hidden");
    els.btnNext.disabled = false;

    flashCard("good");
    updateProgress(true);
    els.feedback.setAttribute("aria-live", "polite");
    if (earned) {
      setFeedback("good", "✓", "Bonne réponse ! +1 point", "", item.explain);
    } else {
      setFeedback("good", "✓", "Bonne réponse !", "Pas de point cette fois (erreur au premier essai).", item.explain);
    }

    clearTimeout(state.timer);
    state.timer = setTimeout(nextQuestion, AUTO_NEXT_MS);
  }

  function skipQuestion() {
    if (state.locked) return;
    const item = state.deck[state.index];
    state.locked = true;
    state.firstTry = false;

    let correctText = "";
    Array.from(els.options.children).forEach((b, idx) => {
      b.disabled = true;
      b.setAttribute("aria-disabled", "true");
      if (item.options[idx].correct) {
        b.classList.remove("dim", "wrong", "flash-bad");
        b.classList.add("reveal");
        b.querySelector(".opt-mark").textContent = "✓";
        correctText = item.options[idx].text;
      } else {
        b.classList.add("dim");
      }
    });

    recordResult("skipped");

    els.btnSkip.disabled = true;
    els.btnSkip.classList.add("hidden");
    els.btnNext.disabled = false;
    updateProgress(true);
    els.feedback.setAttribute("aria-live", "polite");
    setFeedback("info", "→", "Question passée.", "La bonne réponse est : « " + correctText + " »", item.explain);
    try {
      els.btnNext.focus({ preventScroll: true });
    } catch (e) {
      els.btnNext.focus();
    }
  }

  function recordResult(status) {
    const item = state.deck[state.index];
    const good = item.options.find((o) => o.correct);
    state.results.push({
      id: item.id,
      cat: item.cat,
      q: item.q,
      explain: item.explain,
      status: status,
      userAnswer: state.wrongPick,
      correctText: good ? good.text : ""
    });
  }

  /* ---------- Passage à la suite ---------- */
  function nextQuestion() {
    clearTimeout(state.timer);
    if (!state.locked) return;
    if (state.index >= state.deck.length - 1) {
      finishQuiz();
      return;
    }
    state.index += 1;
    renderQuestion();
  }

  function finishQuiz() {
    clearTimeout(state.timer);
    showScreen("end");
    renderResults();
  }

  /* ---------- Résultats ---------- */
  function readBest() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return obj && typeof obj.pct === "number" ? obj : null;
    } catch (e) {
      return null;
    }
  }

  function writeBest(best) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(best));
    } catch (e) {
      /* stockage indisponible : on ignore */
    }
  }

  function renderResults() {
    const total = state.results.length;
    const perfect = state.results.filter((r) => r.status === "perfect").length;
    const missed = state.results.filter((r) => r.status !== "perfect");
    const pct = total ? Math.round((perfect / total) * 100) : 0;

    /* Anneau de score */
    const C = 2 * Math.PI * 54;
    els.ringVal.style.strokeDasharray = C.toFixed(2);
    els.ringVal.style.strokeDashoffset = C.toFixed(2);
    els.ringPct.textContent = pct + " %";
    els.ringSub.textContent = perfect + " / " + total + (total > 1 ? " points" : " point");

    state.lastPct = pct;
    applyRingPalette();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.ringVal.style.strokeDashoffset = (C * (1 - pct / 100)).toFixed(2);
      });
    });

    /* Titre et message */
    let title;
    if (pct >= 90) title = "Excellent !";
    else if (pct >= 75) title = "Très bien !";
    else if (pct >= 60) title = "Bien joué !";
    else if (pct >= 40) title = "À consolider";
    else title = "À retravailler";
    els.endTitle.textContent = title;

    let sub = "Tu as obtenu " + perfect + " point" + (perfect > 1 ? "s" : "") + " sur " + total + " (" + pct + " %).";
    if (!missed.length) sub += " Sans faute, tout est parfait !";
    else sub += " Les questions ratées ou passées sont listées plus bas.";
    els.endSub.textContent = sub;

    /* Statistiques */
    els.statScore.textContent = perfect + " / " + total;
    els.statPerfect.textContent = String(perfect);
    els.statMissed.textContent = String(missed.length);

    /* Meilleur score (uniquement pour les sessions complètes / normales) */
    els.endBest.classList.add("hidden");
    els.endBest.textContent = "";
    if (state.mode === "normal" && total >= 5) {
      let best = readBest();
      const isNew = !best || pct > best.pct;
      if (isNew) {
        best = { pct: pct, score: perfect, total: total };
        writeBest(best);
      }
      if (best) {
        els.endBest.textContent = isNew ? "Nouveau record : " + best.pct + " %" : "Meilleur score : " + best.pct + " %";
        els.endBest.classList.remove("hidden");
      }
    }

    /* Bouton "Revoir mes erreurs" */
    if (missed.length) {
      els.btnReview.classList.remove("hidden");
      els.btnReview.textContent = "Revoir mes erreurs (" + missed.length + ")";
    } else {
      els.btnReview.classList.add("hidden");
    }

    /* Détail par thème */
    const stats = new Map();
    state.results.forEach((r) => {
      const s = stats.get(r.cat) || { total: 0, ok: 0 };
      s.total += 1;
      if (r.status === "perfect") s.ok += 1;
      stats.set(r.cat, s);
    });
    const order = CATS.filter((c) => stats.has(c));
    els.catBreakdown.textContent = "";
    order.forEach((cat) => {
      const s = stats.get(cat);
      const ratio = s.total ? s.ok / s.total : 0;
      const row = document.createElement("div");
      row.className = "cat-row";

      const name = document.createElement("span");
      name.className = "cat-name";
      name.textContent = cat;

      const bar = document.createElement("span");
      bar.className = "cat-bar";
      const fill = document.createElement("i");
      fill.dataset.width = String(Math.round(ratio * 100));
      if (ratio < 0.6) fill.className = "low";
      fill.style.width = "0%";
      bar.appendChild(fill);

      const sc = document.createElement("span");
      sc.className = "cat-score" + (s.ok === s.total ? " perfect" : "");
      sc.textContent = s.ok + "/" + s.total;

      row.append(name, bar, sc);
      els.catBreakdown.appendChild(row);
    });
    els.catSection.classList.toggle("hidden", order.length === 0);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        Array.from(els.catBreakdown.querySelectorAll(".cat-bar i")).forEach((fill) => {
          fill.style.width = fill.dataset.width + "%";
        });
      });
    });

    /* Questions à revoir */
    els.reviewSection.classList.toggle("hidden", missed.length === 0);
    els.reviewList.textContent = "";
    missed.forEach((r) => {
      const card = document.createElement("div");
      card.className = "review-item";

      const q = document.createElement("p");
      q.className = "rq";
      q.textContent = r.q;

      const wrong = document.createElement("p");
      wrong.className = "ra bad-ans";
      if (r.status === "skipped") {
        wrong.textContent = r.userAnswer
          ? "Ta réponse : " + r.userAnswer + " (puis question passée)"
          : "Ta réponse : question passée";
      } else {
        wrong.textContent = "Ta réponse : " + r.userAnswer;
      }

      const good = document.createElement("p");
      good.className = "ra good-ans";
      good.textContent = "Bonne réponse : " + r.correctText;

      const ex = document.createElement("p");
      ex.className = "rex";
      ex.textContent = r.explain;

      card.append(q, wrong, good, ex);
      els.reviewList.appendChild(card);
    });
  }

  /* ---------- Écouteurs ---------- */
  els.countSeg.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg");
    if (!btn) return;
    state.settings.count = btn.dataset.count;
    Array.from(els.countSeg.querySelectorAll(".seg")).forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-checked", active ? "true" : "false");
    });
  });

  els.optShuffleQ.addEventListener("change", () => {
    state.settings.shuffleQ = els.optShuffleQ.checked;
  });
  els.optShuffleA.addEventListener("change", () => {
    state.settings.shuffleA = els.optShuffleA.checked;
  });

  els.btnStart.addEventListener("click", () => startQuiz(null));
  els.btnNext.addEventListener("click", nextQuestion);
  els.btnSkip.addEventListener("click", skipQuestion);

  els.btnReview.addEventListener("click", () => {
    const ids = state.results.filter((r) => r.status !== "perfect").map((r) => r.id);
    startQuiz(ids);
  });
  els.btnReplay.addEventListener("click", () => startQuiz(null));
  els.btnHome.addEventListener("click", () => showScreen("start"));

  document.addEventListener("keydown", (e) => {
    if (els.quiz.classList.contains("hidden")) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const key = e.key.toLowerCase();
    let idx = -1;
    if (key === "1" || key === "2" || key === "3" || key === "4") idx = Number(key) - 1;
    else if (key === "a" || key === "b" || key === "c" || key === "d") idx = LETTERS.indexOf(key.toUpperCase());
    if (idx >= 0) {
      e.preventDefault();
      choose(idx);
      return;
    }
    if (key === "enter" && !els.btnNext.disabled) {
      const ae = document.activeElement;
      if (!ae || ae === document.body || ae === els.qText) {
        e.preventDefault();
        nextQuestion();
      }
    }
  });

  /* ---------- Initialisation ---------- */
  applyTheme(currentTheme(), false);

  if (els.themeBtn) {
    els.themeBtn.addEventListener("click", () => {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSchemeChange = (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch (err) {
        /* ignore */
      }
      if (saved !== "dark" && saved !== "light") {
        applyTheme(e.matches ? "dark" : "light", false);
      }
    };
    if (mq.addEventListener) mq.addEventListener("change", onSchemeChange);
    else if (mq.addListener) mq.addListener(onSchemeChange);
  }

  Array.from(els.countSeg.querySelectorAll(".seg")).forEach((b) => {
    const active = b.dataset.count === state.settings.count;
    b.classList.toggle("active", active);
    b.setAttribute("aria-checked", active ? "true" : "false");
  });
})();
