(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const LETTERS = ["A", "B", "C", "D"];
  const STORE_KEY = "biogen-quiz-best-v1";
  const EXAM_STORE_KEY = "biogen-quiz-exam-best-v1";
  const THEME_KEY = "biogen-quiz-theme";
  const AUTO_NEXT_MS = 1200;

  const els = {
    themeBtn: $("btn-theme"),
    btnHomeTop: $("btn-home-top"),
    start: $("screen-start"),
    quiz: $("screen-quiz"),
    end: $("screen-end"),
    exam: $("screen-exam"),
    examEnd: $("screen-exam-end"),
    startLede: $("start-lede"),
    startFine: $("start-fine"),
    modeSelect: $("mode-select"),
    countRow: $("count-row"),
    mech1Ic: $("mech1-ic"), mech1B: $("mech1-b"), mech1S: $("mech1-s"),
    mech2Ic: $("mech2-ic"), mech2B: $("mech2-b"), mech2S: $("mech2-s"),
    mech3Ic: $("mech3-ic"), mech3B: $("mech3-b"), mech3S: $("mech3-s"),
    examCard: $("exam-card"),
    examAnswered: $("exam-answered"),
    examPos: $("exam-pos"),
    examTotal: $("exam-total"),
    examProgress: $("exam-progress"),
    examProgressFill: $("exam-progress-fill"),
    examCat: $("exam-cat"),
    examNum: $("exam-num"),
    examQText: $("exam-q-text"),
    examOptions: $("exam-options"),
    examFeedback: $("exam-feedback"),
    examNav: $("exam-nav"),
    examNavSummary: $("exam-nav-summary"),
    examGrid: $("exam-grid"),
    examPrev: $("exam-prev"),
    examNext: $("exam-next"),
    examRingVal: $("exam-ring-val"),
    examRingPct: $("exam-ring-pct"),
    examRingSub: $("exam-ring-sub"),
    examRingStops: document.querySelectorAll("#examRingGrad stop"),
    examEndTitle: $("exam-end-title"),
    examEndSub: $("exam-end-sub"),
    examEndBest: $("exam-end-best"),
    examStatScore: $("exam-stat-score"),
    examStatBlank: $("exam-stat-blank"),
    examStatMissed: $("exam-stat-missed"),
    examCatSection: $("exam-cat-section"),
    examCatBreakdown: $("exam-cat-breakdown"),
    examReviewCount: $("exam-review-count"),
    examReviewList: $("exam-review-list"),
    examBtnReplay: $("exam-btn-replay"),
    examBtnHome: $("exam-btn-home"),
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
    startMode: "revision",
    lastPct: 0,
    timer: null,
    flashTimer: null
  };

  const exam = {
    deck: [],
    index: 0,
    answers: [],
    armed: false,
    submitted: false,
    lastPct: 0,
    results: []
  };

  /* Textes de l'écran d'accueil selon le mode choisi */
  const MODE_COPY = {
    revision: {
      lede: "105 questions à choix multiples pour balayer les deux supports de cours : de l’ADN aux banques de données, en passant par la génomique, les mutations, le séquençage, l’extraction et la PCR.",
      btn: 'Commencer le quiz <span aria-hidden="true">→</span>',
      fine: "Le point n’est compté que si tu trouves la bonne réponse du premier coup. Une erreur ou un passage ne retire pas de point : la question est simplement marquée « à revoir » dans le bilan final. Raccourcis : touches 1–4 ou A–D pour répondre, Entrée pour valider « Suivant ».",
      mechs: [
        ["◉", "4 options", "Une seule bonne réponse par question, avec une explication."],
        ["✕", "Erreur = flash rouge", "La question reste à l’écran : réessaie ou passe-la."],
        ["✓", "Juste = on avance", "Bonne réponse du premier coup : +1 point, puis question suivante."]
      ]
    },
    exam: {
      lede: "65 questions niveau examen pour te tester en conditions réelles : ADN, gène et génome, annotation, mutations, Sanger, NGS (454, Illumina, SOLiD), extraction, PCR et banques de données.",
      btn: 'Commencer l’examen <span aria-hidden="true">→</span>',
      fine: "Une seule réponse par question, que tu peux modifier tant que l’examen n’est pas terminé. Pas de correction immédiate : le score, le détail par thème et une explication pour chaque question s’affichent à la fin. Raccourcis : 1–4 ou A–D pour répondre, ← / → pour naviguer, Entrée pour valider « Suivant ».",
      mechs: [
        ["◉", "4 options", "Une seule bonne réponse par question, modifiable avant la validation."],
        ["✎", "Pas de correction immédiate", "Réponds à ton rythme, question par question ou par groupes de 10."],
        ["✓", "Correction détaillée", "À la fin : score, détail par thème et explication pour chaque question."]
      ]
    }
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

  function paintRing(stops, pct) {
    const pal = ringPalette(pct);
    Array.from(stops).forEach((s, i) => s.setAttribute("stop-color", pal[i]));
  }

  function applyRingPalette() {
    paintRing(els.ringStops, state.lastPct || 0);
    paintRing(els.examRingStops, exam.lastPct || 0);
  }

  function scoreTitle(pct) {
    if (pct >= 90) return "Excellent !";
    if (pct >= 75) return "Très bien !";
    if (pct >= 60) return "Bien joué !";
    if (pct >= 40) return "À consolider";
    return "À retravailler";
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
    els.exam.classList.toggle("hidden", name !== "exam");
    els.examEnd.classList.toggle("hidden", name !== "examEnd");
    if (els.btnHomeTop) els.btnHomeTop.classList.toggle("hidden", name === "start");
    try {
      window.scrollTo(0, 0);
    } catch (e) {
      /* ignore */
    }
  }

  /* Écrit un texte où les passages entre `backticks` deviennent des <code> */
  function setRich(el, text) {
    el.textContent = "";
    String(text).split("`").forEach((part, i) => {
      if (!part) return;
      if (i % 2 === 1) {
        const c = document.createElement("code");
        c.textContent = part;
        el.appendChild(c);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function setFeedback(kind, icon, title, detail, explain) {
    const fb = arguments.length > 5 && arguments[5] ? arguments[5] : els.feedback;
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
  function readBest(key) {
    try {
      const raw = localStorage.getItem(key || STORE_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return obj && typeof obj.pct === "number" ? obj : null;
    } catch (e) {
      return null;
    }
  }

  function writeBest(best, key) {
    try {
      localStorage.setItem(key || STORE_KEY, JSON.stringify(best));
    } catch (e) {
      /* stockage indisponible : on ignore */
    }
  }

  /* Ligne « thème : barre + score » réutilisée par les deux écrans de résultats */
  function buildCatRow(cat, ok, total) {
    const ratio = total ? ok / total : 0;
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
    sc.className = "cat-score" + (ok === total ? " perfect" : "");
    sc.textContent = ok + "/" + total;

    row.append(name, bar, sc);
    return row;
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
    els.endTitle.textContent = scoreTitle(pct);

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
      els.catBreakdown.appendChild(buildCatRow(cat, s.ok, s.total));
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

  /* ---------- Mode de session (écran d'accueil) ---------- */
  function setStartMode(mode) {
    state.startMode = mode === "exam" ? "exam" : "revision";
    const copy = MODE_COPY[state.startMode];
    Array.from(els.modeSelect.querySelectorAll(".mode-card")).forEach((b) => {
      const active = b.dataset.mode === state.startMode;
      b.classList.toggle("active", active);
      b.setAttribute("aria-checked", active ? "true" : "false");
    });
    els.countRow.classList.toggle("hidden", state.startMode === "exam");
    els.startLede.textContent = copy.lede;
    els.startFine.textContent = copy.fine;
    els.btnStart.innerHTML = copy.btn;
    [
      [els.mech1Ic, els.mech1B, els.mech1S],
      [els.mech2Ic, els.mech2B, els.mech2S],
      [els.mech3Ic, els.mech3B, els.mech3S]
    ].forEach((m, i) => {
      m[0].textContent = copy.mechs[i][0];
      m[1].textContent = copy.mechs[i][1];
      m[2].textContent = copy.mechs[i][2];
    });
  }

  /* ---------- Examen blanc (65 questions, correction à la fin) ---------- */
  function buildExamDeck() {
    const source = EXAM_QUESTIONS.slice();
    if (state.settings.shuffleQ) shuffle(source);
    return source.map((q) => {
      const opts = q.options.map((text, i) => ({ text: text, correct: i === q.answer }));
      if (state.settings.shuffleA) shuffle(opts);
      return { id: q.id, num: q.id - 1000, cat: q.cat, q: q.q, explain: q.explain, options: opts };
    });
  }

  function startExam() {
    clearTimeout(state.timer);
    clearTimeout(state.flashTimer);
    exam.deck = buildExamDeck();
    exam.index = 0;
    exam.answers = exam.deck.map(() => null);
    exam.armed = false;
    exam.submitted = false;
    if (!exam.deck.length) {
      showScreen("start");
      return;
    }
    showScreen("exam");
    renderExamQuestion();
  }

  function examAnsweredCount() {
    return exam.answers.filter((a) => a !== null).length;
  }

  function renderExamNavigator() {
    els.examGrid.textContent = "";
    exam.deck.forEach((item, pos) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nav-btn";
      b.dataset.pos = String(pos);
      b.textContent = String(pos + 1);
      const done = exam.answers[pos] !== null;
      const cur = pos === exam.index;
      b.classList.toggle("answered", done);
      b.classList.toggle("current", cur);
      if (cur) b.setAttribute("aria-current", "true");
      b.setAttribute("aria-label", "Question " + (pos + 1) + (done ? ", répondue" : ", sans réponse"));
      els.examGrid.appendChild(b);
    });
    els.examNavSummary.textContent = "Navigateur de questions — " + examAnsweredCount() + " / " + exam.deck.length + " répondues";
  }

  function setExamHint(text) {
    setFeedback(null, "", text, "", "", els.examFeedback);
    if (text.indexOf("Réponse enregistrée") === 0) els.examFeedback.classList.add("sel");
  }

  function renderExamQuestion() {
    const item = exam.deck[exam.index];
    const chosen = exam.answers[exam.index];

    els.examPos.textContent = String(exam.index + 1);
    els.examTotal.textContent = String(exam.deck.length);
    els.examAnswered.textContent = String(examAnsweredCount());
    els.examCat.textContent = item.cat;
    els.examNum.textContent = "Question " + (exam.index + 1) + " sur " + exam.deck.length;
    setRich(els.examQText, item.q);

    els.examOptions.textContent = "";
    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.dataset.i = String(i);
      if (chosen === i) btn.classList.add("selected");
      btn.setAttribute("aria-pressed", chosen === i ? "true" : "false");
      btn.setAttribute("aria-label", LETTERS[i] + ". " + opt.text.replace(/`/g, ""));

      const key = document.createElement("span");
      key.className = "opt-key";
      key.setAttribute("aria-hidden", "true");
      key.textContent = LETTERS[i];

      const txt = document.createElement("span");
      txt.className = "opt-text";
      setRich(txt, opt.text);

      const mark = document.createElement("span");
      mark.className = "opt-mark";
      mark.setAttribute("aria-hidden", "true");
      if (chosen === i) mark.textContent = "●";

      btn.append(key, txt, mark);
      btn.addEventListener("click", () => selectExamOption(i));
      els.examOptions.appendChild(btn);
    });

    els.examPrev.disabled = exam.index === 0;
    const last = exam.index === exam.deck.length - 1;
    els.examNext.innerHTML = last
      ? 'Terminer l’examen <span aria-hidden="true">✓</span>'
      : 'Suivant <span aria-hidden="true">→</span>';

    setExamHint(chosen === null
      ? "Choisis une réponse. Tu pourras la modifier avant de terminer l’examen."
      : "Réponse enregistrée. Tu peux encore la modifier.");

    const pct = Math.round(((exam.index + 1) / exam.deck.length) * 100);
    els.examProgressFill.style.width = pct + "%";
    els.examProgress.setAttribute("aria-valuenow", String(pct));
    els.examCard.classList.remove("flash-good", "flash-bad");
    renderExamNavigator();

    try {
      els.examQText.focus({ preventScroll: true });
    } catch (e) {
      els.examQText.focus();
    }
  }

  function selectExamOption(i) {
    const item = exam.deck[exam.index];
    if (!item || !item.options[i]) return;
    exam.answers[exam.index] = i;
    exam.armed = false;
    if (exam.index === exam.deck.length - 1) {
      els.examNext.innerHTML = 'Terminer l’examen <span aria-hidden="true">✓</span>';
    }
    Array.from(els.examOptions.children).forEach((b, idx) => {
      const on = idx === i;
      b.classList.toggle("selected", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.querySelector(".opt-mark").textContent = on ? "●" : "";
    });
    els.examAnswered.textContent = String(examAnsweredCount());
    setExamHint("Réponse enregistrée. Tu peux encore la modifier.");
    renderExamNavigator();
  }

  function examNext() {
    if (exam.index < exam.deck.length - 1) {
      exam.index += 1;
      exam.armed = false;
      renderExamQuestion();
      return;
    }
    const blank = exam.deck.length - examAnsweredCount();
    if (blank > 0 && !exam.armed) {
      exam.armed = true;
      els.examNext.innerHTML = 'Valider quand même <span aria-hidden="true">✓</span>';
      setFeedback(
        "info", "!",
        "Il reste " + blank + " question" + (blank > 1 ? "s" : "") + " sans réponse.",
        "Clique à nouveau sur ce bouton pour terminer l’examen quand même.",
        "", els.examFeedback
      );
      return;
    }
    finishExam();
  }

  function examPrev() {
    if (exam.index === 0) return;
    exam.index -= 1;
    exam.armed = false;
    renderExamQuestion();
  }

  function finishExam() {
    clearTimeout(state.timer);
    clearTimeout(state.flashTimer);
    const results = exam.deck.map((item, pos) => {
      const pick = exam.answers[pos];
      const good = item.options.find((o) => o.correct);
      const pickOpt = pick === null ? null : item.options[pick];
      return {
        id: item.id,
        num: item.num,
        cat: item.cat,
        q: item.q,
        explain: item.explain,
        status: pick === null ? "blank" : pickOpt.correct ? "correct" : "wrong",
        userText: pickOpt ? pickOpt.text : "",
        userLetter: pickOpt ? LETTERS[pick] : "",
        correctText: good.text,
        correctLetter: LETTERS[item.options.indexOf(good)]
      };
    }).sort((a, b) => a.id - b.id);
    exam.results = results;
    exam.submitted = true;
    exam.armed = false;
    showScreen("examEnd");
    renderExamResults();
  }

  function renderExamResults() {
    const total = exam.results.length;
    const correct = exam.results.filter((r) => r.status === "correct").length;
    const blank = exam.results.filter((r) => r.status === "blank").length;
    const missed = total - correct;
    const wrong = missed - blank;
    const pct = total ? Math.round((correct / total) * 100) : 0;

    /* Anneau de score */
    const C = 2 * Math.PI * 54;
    els.examRingVal.style.strokeDasharray = C.toFixed(2);
    els.examRingVal.style.strokeDashoffset = C.toFixed(2);
    els.examRingPct.textContent = pct + " %";
    els.examRingSub.textContent = correct + " / " + total;

    exam.lastPct = pct;
    applyRingPalette();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.examRingVal.style.strokeDashoffset = (C * (1 - pct / 100)).toFixed(2);
      });
    });

    /* Titre et message */
    els.examEndTitle.textContent = scoreTitle(pct);
    let sub = "Tu as obtenu " + correct + " bonne" + (correct > 1 ? "s" : "") + " réponse" + (correct > 1 ? "s" : "") + " sur " + total + " (" + pct + " %).";
    if (!missed) {
      sub += " Sans faute, tout est parfait !";
    } else {
      if (blank && wrong) {
        sub += " " + blank + " question" + (blank > 1 ? "s" : "") + " sans réponse et " + wrong + " erreur" + (wrong > 1 ? "s" : "") + ".";
      } else if (blank) {
        sub += " " + blank + " question" + (blank > 1 ? "s" : "") + " sans réponse.";
      } else {
        sub += " " + wrong + " erreur" + (wrong > 1 ? "s" : "") + ".";
      }
      sub += " La correction complète est plus bas.";
    }
    els.examEndSub.textContent = sub;

    /* Statistiques */
    els.examStatScore.textContent = correct + " / " + total;
    els.examStatBlank.textContent = String(blank);
    els.examStatMissed.textContent = String(missed);

    /* Meilleur score de l'examen (clé dédiée) */
    let best = readBest(EXAM_STORE_KEY);
    const isNew = !best || pct > best.pct;
    if (isNew) {
      best = { pct: pct, score: correct, total: total };
      writeBest(best, EXAM_STORE_KEY);
    }
    if (best) {
      els.examEndBest.textContent = isNew ? "Nouveau record : " + best.pct + " %" : "Meilleur score : " + best.pct + " %";
      els.examEndBest.classList.remove("hidden");
    }

    /* Détail par thème */
    const stats = new Map();
    exam.results.forEach((r) => {
      const s = stats.get(r.cat) || { total: 0, ok: 0 };
      s.total += 1;
      if (r.status === "correct") s.ok += 1;
      stats.set(r.cat, s);
    });
    const order = EXAM_CATS.filter((c) => stats.has(c));
    els.examCatBreakdown.textContent = "";
    order.forEach((cat) => {
      const s = stats.get(cat);
      els.examCatBreakdown.appendChild(buildCatRow(cat, s.ok, s.total));
    });
    els.examCatSection.classList.toggle("hidden", order.length === 0);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        Array.from(els.examCatBreakdown.querySelectorAll(".cat-bar i")).forEach((fill) => {
          fill.style.width = fill.dataset.width + "%";
        });
      });
    });

    /* Correction détaillée : les 65 questions, dans l'ordre du QCM */
    els.examReviewCount.textContent = "(" + total + " questions)";
    els.examReviewList.textContent = "";
    exam.results.forEach((r) => {
      const card = document.createElement("div");
      card.className = "review-item " + (r.status === "correct" ? "is-ok" : r.status === "blank" ? "is-blank" : "is-bad");

      const q = document.createElement("p");
      q.className = "rq";
      const badge = document.createElement("span");
      badge.className = "rq-num";
      badge.textContent = "Q" + r.num;
      const qt = document.createElement("span");
      qt.className = "rq-text";
      setRich(qt, r.q);
      q.append(badge, qt);

      let user;
      if (r.status === "blank") {
        user = document.createElement("p");
        user.className = "ra bad-ans";
        user.textContent = "Sans réponse";
      } else {
        user = document.createElement("p");
        user.className = "ra " + (r.status === "correct" ? "good-ans" : "bad-ans");
        user.textContent = "Ta réponse : " + r.userLetter + " — " + r.userText.replace(/`/g, "") + (r.status === "correct" ? "  ✓" : "  ✗");
      }
      card.append(q, user);

      if (r.status !== "correct") {
        const good = document.createElement("p");
        good.className = "ra good-ans";
        good.textContent = "Bonne réponse : " + r.correctLetter + " — " + r.correctText.replace(/`/g, "");
        card.appendChild(good);
      }

      const ex = document.createElement("p");
      ex.className = "rex";
      setRich(ex, r.explain);
      card.appendChild(ex);
      els.examReviewList.appendChild(card);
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

  els.modeSelect.addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-card");
    if (!btn) return;
    setStartMode(btn.dataset.mode);
  });

  els.btnStart.addEventListener("click", () => {
    if (state.startMode === "exam") startExam();
    else startQuiz(null);
  });
  els.btnNext.addEventListener("click", nextQuestion);
  els.btnSkip.addEventListener("click", skipQuestion);

  els.examPrev.addEventListener("click", examPrev);
  els.examNext.addEventListener("click", examNext);
  els.examGrid.addEventListener("click", (e) => {
    const b = e.target.closest(".nav-btn");
    if (!b) return;
    const pos = Number(b.dataset.pos);
    if (!Number.isFinite(pos) || !exam.deck[pos]) return;
    exam.index = pos;
    exam.armed = false;
    renderExamQuestion();
  });
  els.examBtnReplay.addEventListener("click", startExam);
  els.examBtnHome.addEventListener("click", () => showScreen("start"));

  function goHome() {
    clearTimeout(state.timer);
    clearTimeout(state.flashTimer);
    showScreen("start");
  }
  if (els.btnHomeTop) els.btnHomeTop.addEventListener("click", goHome);

  els.btnReview.addEventListener("click", () => {
    const ids = state.results.filter((r) => r.status !== "perfect").map((r) => r.id);
    startQuiz(ids);
  });
  els.btnReplay.addEventListener("click", () => startQuiz(null));
  els.btnHome.addEventListener("click", goHome);

  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const key = e.key.toLowerCase();
    let idx = -1;
    if (key === "1" || key === "2" || key === "3" || key === "4") idx = Number(key) - 1;
    else if (key === "a" || key === "b" || key === "c" || key === "d") idx = LETTERS.indexOf(key.toUpperCase());
    const ae = document.activeElement;

    /* Examen blanc : 1–4 / A–D pour choisir, ← / → pour naviguer, Entrée pour suivre */
    if (!els.exam.classList.contains("hidden")) {
      if (idx >= 0) {
        e.preventDefault();
        selectExamOption(idx);
      } else if (key === "arrowright") {
        e.preventDefault();
        examNext();
      } else if (key === "arrowleft") {
        e.preventDefault();
        examPrev();
      } else if (key === "enter" && (!ae || ae === document.body || ae === els.examQText)) {
        e.preventDefault();
        examNext();
      }
      return;
    }

    if (els.quiz.classList.contains("hidden")) return;
    if (idx >= 0) {
      e.preventDefault();
      choose(idx);
      return;
    }
    if (key === "enter" && !els.btnNext.disabled) {
      if (!ae || ae === document.body || ae === els.qText) {
        e.preventDefault();
        nextQuestion();
      }
    }
  });

  /* ---------- Initialisation ---------- */
  setStartMode("revision");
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
