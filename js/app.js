/* Docs-as-Code Academy — card engine: hash routing, progress, quizzes. */

(function () {
  const app = document.getElementById("app");
  const STORE_KEY = "dac-academy-progress";

  /* ---------- svg icons ---------- */
  const ICON_MEDAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>';
  const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const ICON_CLIPBOARD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="17" height="17" aria-hidden="true"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>';

  /* ---------- progress persistence ---------- */
  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveProgress(p) {
    localStorage.setItem(STORE_KEY, JSON.stringify(p));
  }

  function markSeen(modId, cardIdx) {
    const p = loadProgress();
    p[modId] = p[modId] || { seen: [] };
    if (!p[modId].seen.includes(cardIdx)) p[modId].seen.push(cardIdx);
    const mod = Course.modules.find((m) => m.id === modId);
    if (mod && p[modId].seen.length >= mod.cards.length) p[modId].done = true;
    saveProgress(p);
  }

  /* ---------- routing ---------- */
  function parseRoute() {
    const hash = location.hash.replace(/^#\/?/, "");
    if (!hash) return { view: "home" };
    if (hash.split("/")[0] === "help") return { view: "help" };
    const [modId, cardStr] = hash.split("/");
    const mod = Course.modules.find((m) => m.id === modId);
    if (!mod) return { view: "home" };
    if (cardStr === "assessment" && mod.assessment) return { view: "assessment", mod };
    let card = parseInt(cardStr, 10);
    if (isNaN(card) || card < 0) card = 0;
    if (card >= mod.cards.length) card = mod.cards.length - 1;
    return { view: "module", mod, card };
  }

  function render() {
    const route = parseRoute();
    if (route.view === "home") renderHome();
    else if (route.view === "help") renderHelp();
    else if (route.view === "assessment") renderAssessment(route.mod);
    else renderModule(route.mod, route.card);
    window.scrollTo(0, 0);
  }

  /* ---------- home ---------- */
  function renderHome() {
    const progress = loadProgress();

    // Single CTA: start fresh, or resume at the first unfinished module/card.
    const anyStarted = Course.modules.some((m) => progress[m.id] && progress[m.id].seen && progress[m.id].seen.length > 0);
    const firstOpen = Course.modules.find((m) => !(progress[m.id] && progress[m.id].done));
    let ctaLabel, ctaHref;
    if (!firstOpen) {
      ctaLabel = "Review the course";
      ctaHref = `#/${Course.modules[0].id}/0`;
    } else if (anyStarted) {
      const p = progress[firstOpen.id];
      const next = p && p.seen && p.seen.length ? Math.min(Math.max(...p.seen) + 1, firstOpen.cards.length - 1) : 0;
      ctaLabel = `Continue: ${firstOpen.title}`;
      ctaHref = `#/${firstOpen.id}/${next}`;
    } else {
      ctaLabel = "Start the course";
      ctaHref = `#/${Course.modules[0].id}/0`;
    }

    const totalMin = Course.modules.reduce((n, m) => n + m.minutes, 0);
    const hours = Math.round(totalMin / 30) / 2;

    const cardsHtml = Course.modules.map((mod) => {
      const p = progress[mod.id] || {};
      const seen = (p.seen && p.seen.length) || 0;
      const done = p.done;
      const score = p.score;
      const pct = Math.round((seen / mod.cards.length) * 100);
      const status = done ? "Completed" : seen > 0 ? "In progress" : "Not started";
      return`
        <a class="module-card" href="#/${mod.id}/0">
          <div class="mod-top">
            <span class="mod-badge">${mod.badge}</span>
            ${score ? `<span class="mod-score">${ICON_MEDAL} ${score.pct}%</span>` : ""}
          </div>
          <h2>${mod.title}</h2>
          <p>${mod.description}</p>
          <div class="mod-progress ${done ? "complete" : ""}"><span style="width:${pct}%"></span></div>
          <div class="mod-meta">${mod.cards.length} cards · ~${mod.minutes} min · ${status}</div>
        </a>`;
    }).join("");

    app.innerHTML =`
      <section class="hero">
        <h1>From Word to Docs-as-Code</h1>
        <p class="hero-sub">Learn Markdown, Git, and MkDocs the way technical writers use them —
        short visual cards, with a scored check at the end of every module.</p>
        <a class="btn primary hero-cta" href="${ctaHref}">${ctaLabel}</a>
        <p class="hero-meta">${Course.modules.length} modules · about ${hours} hours · no sign-up — progress saves in this browser</p>
      </section>
      <section class="module-grid" aria-label="Course modules">${cardsHtml}
      </section>`;
  }

  /* ---------- help / troubleshooting view ---------- */
  function renderHelp() {
    const sections = Course.help.map(
      (sec, si) =>`

      <section class="help-cat" data-cat="${si}">
        <h2>${sec.category}</h2>
        ${sec.items
          .map(
            (it) =>`

          <details class="help-item">
            <summary>${it.q}</summary>
            <div class="help-a">${it.a}</div>
          </details>`
          )
          .join("")}
      </section>`
    ).join("");

    app.innerHTML =`

      <div class="module-header">
        <div class="crumb"><a href="#/">Modules</a> / Help</div>
        <h1>Troubleshooting &amp; Glossary</h1>
        <p class="sub">Click any question to expand the answer. Use the search box to filter everything at once.</p>
      </div>
      <label for="help-search" class="sr-only" style="position:absolute;left:-9999px">Search help topics</label>
      <input id="help-search" class="help-search" type="search"
             placeholder="Search… e.g. conflict, push rejected, what is origin"
             autocomplete="off" />
      <div id="help-list">${sections}</div>
      <p class="help-empty" id="help-empty" hidden>No matches — try a shorter word, e.g. “push” or “branch”.</p>`;

    const input = document.getElementById("help-search");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      let any = false;
      app.querySelectorAll(".help-cat").forEach((cat) => {
        let catHas = false;
        cat.querySelectorAll(".help-item").forEach((item) => {
          const hit = !q || item.textContent.toLowerCase().includes(q);
          item.hidden = !hit;
          if (hit) catHas = true;
          if (q && hit) item.open = true;
          if (!q) item.open = false;
        });
        cat.hidden = !catHas;
        if (catHas) any = true;
      });
      document.getElementById("help-empty").hidden = any;
    });
  }

  /* ---------- module / card view ---------- */
  function renderModule(mod, cardIdx) {
    markSeen(mod.id, cardIdx);
    const progress = loadProgress();
    const seen = progress[mod.id].seen;
    const card = mod.cards[cardIdx];
    const total = mod.cards.length;
    const isLast = cardIdx === total - 1;
    const pct = Math.round(((cardIdx + 1) / total) * 100);

    const dots = mod.cards
      .map(
        (_, i) =>
          `<button class="${i === cardIdx ? "active" : seen.includes(i) ? "seen" : ""}" data-goto="${i}" aria-label="Go to card ${i + 1} of ${total}" ${i === cardIdx ? 'aria-current="step"' : ""}></button>`
      )
      .join("");

    const body = card.quiz ? quizHtml(card.quiz) : card.html;

    app.innerHTML =`

      <div class="module-header">
        <div class="crumb"><a href="#/">Modules</a> / ${mod.badge}</div>
        <h1>${mod.title}</h1>
        <p class="sub">${mod.description}</p>
      </div>
      <div class="progress-track">
        <div class="bar" role="progressbar" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${cardIdx + 1}" aria-label="Module progress"><span style="width:${pct}%"></span></div>
        <span class="count">Card ${cardIdx + 1} of ${total}</span>
      </div>
      <article class="card" aria-labelledby="card-title">
        <h2 id="card-title" tabindex="-1">${card.title}</h2>
        ${body}
      </article>
      <div class="card-nav">
        <button class="btn" id="prev" ${cardIdx === 0 ? "disabled" : ""}>← Back</button>
        <div class="dots" role="group" aria-label="Card navigation">${dots}</div>
        ${
          isLast
            ? (mod.assessment
                ? '<button class="btn done-btn" id="finish">Take the assessment →</button>'
                : '<button class="btn done-btn" id="finish">Finish module ✓</button>')
            : '<button class="btn primary" id="next">Next →</button>'
        }
      </div>
      <p class="kbd-hint">Tip: use <kbd>←</kbd> <kbd>→</kbd> arrow keys to flip cards</p>`;

    const go = (i) => (location.hash = `#/${mod.id}/${i}`);
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");
    const finishBtn = document.getElementById("finish");
    if (prevBtn) prevBtn.onclick = () => go(cardIdx - 1);
    if (nextBtn) nextBtn.onclick = () => go(cardIdx + 1);
    if (finishBtn)
      finishBtn.onclick = () => {
        markSeen(mod.id, cardIdx);
        location.hash = mod.assessment ? `#/${mod.id}/assessment` : "#/";
      };
    app.querySelectorAll(".dots button").forEach((d) => {
      d.onclick = () => go(parseInt(d.dataset.goto, 10));
    });
  }

  /* ---------- assessment & scorecard ---------- */
  function renderAssessment(mod) {
    const assess = mod.assessment;
    const progress = loadProgress();
    progress[mod.id] = progress[mod.id] || { seen: [] };
    const savedTasks = progress[mod.id].tasks || assess.assignment.tasks.map(() => false);
    const answers = assess.questions.map(() => null);
    let submitted = false;

    const qHtml = assess.questions
      .map(
        (q, qi) =>`

      <section class="assess-q" data-q="${qi}">
        <p class="q-num">Question ${qi + 1} of ${assess.questions.length}</p>
        <p class="q-text">${q.q}</p>
        ${q.options
          .map((o, oi) => `<button class="opt" data-q="${qi}" data-o="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`)
          .join("")}
        <p class="q-explain" hidden>${q.explain}</p>
      </section>`
      )
      .join("");

    const taskHtml = assess.assignment.tasks
      .map(
        (t, ti) =>`

      <label><input type="checkbox" data-t="${ti}" ${savedTasks[ti] ? "checked" : ""}/> <span>${t}</span></label>`
      )
      .join("");

    app.innerHTML =`

      <div class="module-header">
        <div class="crumb"><a href="#/">Modules</a> / ${mod.badge} / Assessment</div>
        <h1>Module assessment</h1>
        <p class="sub">${assess.questions.length} questions on <strong>${mod.title}</strong>. Answer all of them, then submit for your scorecard. The practice checks inside the module don't count — this does. Good luck!</p>
      </div>
      <div id="scorecard-slot"></div>
      <div id="assess-questions">${qHtml}</div>
      <div class="assignment">
        <h3>${ICON_CLIPBOARD} ${assess.assignment.title}</h3>
        <p class="a-sub">${assess.assignment.sub}</p>
        ${taskHtml}
      </div>
      <div class="assess-actions">
        <a class="btn" href="#/${mod.id}/${mod.cards.length - 1}">← Back to the cards</a>
        <button class="btn primary" id="submit-assess" disabled>Submit answers</button>
      </div>`;

    const submitBtn = document.getElementById("submit-assess");

    app.querySelectorAll(".assess-q .opt").forEach((btn) => {
      btn.onclick = () => {
        if (submitted) return;
        const qi = +btn.dataset.q;
        answers[qi] = +btn.dataset.o;
        btn.closest(".assess-q").querySelectorAll(".opt").forEach((b) => b.classList.remove("picked"));
        btn.classList.add("picked");
        submitBtn.disabled = answers.some((a) => a === null);
      };
    });

    app.querySelectorAll('.assignment input[type="checkbox"]').forEach((cb) => {
      cb.onchange = () => {
        const p = loadProgress();
        p[mod.id] = p[mod.id] || { seen: [] };
        p[mod.id].tasks = p[mod.id].tasks || assess.assignment.tasks.map(() => false);
        p[mod.id].tasks[+cb.dataset.t] = cb.checked;
        saveProgress(p);
      };
    });

    submitBtn.onclick = () => {
      submitted = true;
      let correct = 0;
      assess.questions.forEach((q, qi) => {
        const section = app.querySelector(`.assess-q[data-q="${qi}"]`);
        section.querySelectorAll(".opt").forEach((b) => {
          const oi = +b.dataset.o;
          b.disabled = true;
          if (oi === q.answer) b.classList.add("right");
          else if (oi === answers[qi]) b.classList.add("wrong");
        });
        section.querySelector(".q-explain").hidden = false;
        if (answers[qi] === q.answer) correct++;
      });

      const total = assess.questions.length;
      const pct = Math.round((correct / total) * 100);
      const tasksDone = app.querySelectorAll('.assignment input:checked').length;

      const p = loadProgress();
      p[mod.id] = p[mod.id] || { seen: [] };
      p[mod.id].score = { correct, total, pct };
      p[mod.id].done = true;
      saveProgress(p);

      const verdict =
        pct === 100 ? "Perfect score — you're more than ready." :
        pct >= 80 ? "Excellent — you've got this workflow down." :
        pct >= 60 ? "Good work — skim the cards for the ones you missed." :
        "A solid start — revisit the module and try again. Repetition is the whole trick.";

      document.getElementById("scorecard-slot").innerHTML =`

        <div class="scorecard" role="status">
          <div class="score-ring">${pct}%</div>
          <h2>${mod.title}</h2>
          <p class="verdict">${verdict}</p>
          <div class="score-stats">
            <div class="stat"><b>${correct} / ${total}</b><span>Questions</span></div>
            <div class="stat"><b>${tasksDone} / ${assess.assignment.tasks.length}</b><span>Assignment</span></div>
          </div>
        </div>`;

      document.querySelector(".assess-actions").innerHTML =`

        <button class="btn" id="retry-assess">Try again</button>
        <a class="btn primary" href="#/">Back to modules</a>`;
      document.getElementById("retry-assess").onclick = () => renderAssessment(mod);
      window.scrollTo(0, 0);
    };
  }

  /* ---------- quiz ---------- */
  function quizHtml(quiz) {
    const opts = quiz.options
      .map((o, i) => `<button class="opt" data-i="${i}">${String.fromCharCode(65 + i)}. ${o}</button>`)
      .join("");
    return`

      <div class="quiz" data-answer="${quiz.answer}" data-explain="${encodeURIComponent(quiz.explain)}">
        <p class="q">${quiz.question}</p>
        ${opts}
        <p class="feedback" aria-live="polite"></p>
      </div>`;
  }

  app.addEventListener("click", (e) => {
    const opt = e.target.closest(".quiz .opt");
    if (!opt) return;
    const quiz = opt.closest(".quiz");
    const answer = parseInt(quiz.dataset.answer, 10);
    const picked = parseInt(opt.dataset.i, 10);
    const feedback = quiz.querySelector(".feedback");
    quiz.querySelectorAll(".opt").forEach((b) => b.classList.remove("correct", "wrong"));
    if (picked === answer) {
      opt.classList.add("correct");
      feedback.className = "feedback ok";
      feedback.textContent = "✓ Correct! " + decodeURIComponent(quiz.dataset.explain);
    } else {
      opt.classList.add("wrong");
      feedback.className = "feedback no";
      feedback.textContent = "✗ Not quite — try again.";
    }
  });

  /* ---------- keyboard navigation ---------- */
  document.addEventListener("keydown", (e) => {
    // Don't hijack arrows while typing in the help search box
    if (e.target && e.target.tagName === "INPUT") return;
    const route = parseRoute();
    if (route.view !== "module") return;
    if (e.key === "ArrowRight" && route.card < route.mod.cards.length - 1)
      location.hash = `#/${route.mod.id}/${route.card + 1}`;
    if (e.key === "ArrowLeft" && route.card > 0)
      location.hash = `#/${route.mod.id}/${route.card - 1}`;
  });

  /* ---------- text size (accessibility) ---------- */
  const FONT_KEY = "dac-academy-fontsize";
  const FONT_STEPS = ["normal", "large", "xlarge"];
  function applyFontSize(step) {
    if (step === "normal") document.documentElement.removeAttribute("data-fontsize");
    else document.documentElement.setAttribute("data-fontsize", step);
    localStorage.setItem(FONT_KEY, step);
  }
  applyFontSize(localStorage.getItem(FONT_KEY) || "normal");
  document.getElementById("font-larger").onclick = () => {
    const cur = localStorage.getItem(FONT_KEY) || "normal";
    const i = FONT_STEPS.indexOf(cur);
    if (i < FONT_STEPS.length - 1) applyFontSize(FONT_STEPS[i + 1]);
  };
  document.getElementById("font-smaller").onclick = () => {
    const cur = localStorage.getItem(FONT_KEY) || "normal";
    const i = FONT_STEPS.indexOf(cur);
    if (i > 0) applyFontSize(FONT_STEPS[i - 1]);
  };

  /* ---------- dark mode ---------- */
  const THEME_KEY = "dac-academy-theme";
  const themeBtn = document.getElementById("theme-toggle");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const dark = theme === "dark";
    themeBtn.innerHTML = dark ? ICON_SUN : ICON_MOON;
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  applyTheme(
    localStorage.getItem(THEME_KEY) ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
  themeBtn.onclick = () => {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  };

  /* ---------- reset progress ---------- */
  document.getElementById("reset-progress").onclick = () => {
    if (confirm("Clear all saved progress?")) {
      localStorage.removeItem(STORE_KEY);
      render();
    }
  };

  window.addEventListener("hashchange", render);
  render();
})();
