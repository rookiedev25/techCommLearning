# Contributing to TechComm Learning

This platform is plain HTML/CSS/JS — **no build step, no dependencies**. Open `index.html`
in a browser (or run `python3 -m http.server 8080`) and refresh to see your changes.

## Where things live

```
docs-as-code-academy/
├── index.html            # App shell + <script> list (module order = course order)
├── css/style.css         # Theme (light/dark) + reusable components
└── js/
    ├── registry.js       # Course registry — content files register into it
    ├── app.js            # Engine: routing, cards, assessments, scoring, help search
    └── content/          # ★ ALL COURSE CONTENT — edit these files
        ├── 00-setup.js
        ├── 01-vscode-ui.js
        ├── 02-foundations.js
        ├── 03-git-basics.js
        ├── 04-git-commands.js
        ├── 05-tw-workflow.js
        ├── 06-merge-to-product.js
        └── help.js       # Troubleshooting & glossary entries
```

**Rule of thumb:** content changes only ever touch `js/content/`. The engine
(`app.js`, `registry.js`) and styles only change for new features.

## Editing an existing module

Each file in `js/content/` is one self-contained module — its cards **and** its
end-of-module assessment. Find the card by its `title` and edit the `html`.

### Card format

```js
{
  title: "Card title shown as the heading",
  html: `
    <p>Any HTML. Keep paragraphs short — one idea per card.</p>`
}
```

A practice quiz card (unscored, inline in the module):

```js
{
  title: "Quick check",
  quiz: {
    question: "The question?",
    options: ["Option A", "Option B", "Option C"],
    answer: 1,                     // index into options
    explain: "Shown after a correct answer."
  }
}
```

### Reusable HTML building blocks

Use these classes inside `html` — they are styled for light + dark mode:

| Block | Markup sketch | Use for |
|---|---|---|
| Terminal | `<div class="term"><div class="term-bar">…dots…<span class="title">Terminal</span></div><pre class="term-body"><span class="p">$</span> <span class="cmd">git status</span>\n<span class="out">output…</span></pre></div>` | Command examples |
| Browser | `<div class="browser"><div class="browser-bar">…dots…<span class="url">gitlab.com/…</span></div><div class="browser-body">…</div></div>` | GitLab UI mockups |
| VS Code | `<div class="vsc">…</div>` (see `01-vscode-ui.js`) | Editor mockups |
| Editor file | `<div class="editor"><div class="editor-bar"><span class="editor-tab">file.md</span></div><pre class="editor-body">…</pre></div>` | File contents |
| Diff | `<div class="diff"><div class="d-head">file.md</div><div class="del">- old</div><div class="add">+ new</div></div>` | Before/after |
| Compare | `<div class="compare"><div class="left"><h4>Old</h4>…</div><div class="right"><h4>New</h4>…</div></div>` | Old vs new world |
| Flow | `<div class="flow"><span class="node">Step</span><span class="arr">→</span><span class="node alt">Result</span></div>` | Process diagrams |
| Callouts | `<div class="tip">…</div>` / `<div class="note">…</div>` | Tips / warnings (a TIP/NOTE label is added automatically — don't add emojis) |
| Pipeline | `<div class="pipeline"><span class="stage ok"><span class="ic">✓</span> build</span>…</div>` | CI stages |

Inside `html` template literals, escape backticks as `` \` ``.

### Assessment format

At the bottom of each module file:

```js
assessment: {
  questions: [
    { q: "…", options: ["…", "…", "…"], answer: 0, explain: "…" },
    // exactly as many as you like; 5 is the house style
  ],
  assignment: {
    title: "Assignment: …",
    sub: "One-line instruction.",
    tasks: ["Hands-on step 1", "Step 2", "…"]   // rendered as checkboxes
  }
}
```

Scores are computed by the engine; nothing else to wire up.

## Adding a NEW module

1. Copy an existing file, e.g. `cp js/content/03-git-basics.js js/content/07-style-guides.js`.
2. Change `id` (unique, URL-safe — it becomes `#/<id>/0`), `badge`, `title`,
   `description`, `minutes`, and replace the cards + assessment.
3. Add one line to `index.html`, in course order:
   `<script src="js/content/07-style-guides.js"></script>`
4. Open `index.html` — the module card appears on the home page automatically.

## Adding Help / Glossary entries

Edit `js/content/help.js`. Each section is `{ category, items }`;
each item is `{ q: "Question or term", a: "<p>HTML answer</p>" }`.
The search box covers new entries automatically.

## Conventions

- **Voice:** address the reader as "you"; assume MS Word background, zero Git knowledge.
- **One idea per card.** If a card scrolls a lot, split it.
- **No emojis.** The UI uses inline SVG icons and auto-labeled TIP/NOTE callouts.
  For good/bad examples in lists, prefix with `<strong>Good:</strong>` / `<strong>Avoid:</strong>`.
- **Every jargon term** used in a card should exist in the glossary.
- **Color discipline:** the UI is monochrome. Green/red are reserved for Git
  semantics (diffs, pipeline status, quiz feedback) — don't use them decoratively.
- **Accessibility:** mockups that convey meaning need `role="img"` + `aria-label`.
  Don't remove focus outlines. Test once at the A+ text size.

## Checklist before you ship a change

- [ ] `node --check js/content/<your-file>.js` passes
- [ ] Open `index.html`: the module renders, card count is right
- [ ] Quiz/assessment answers point at the intended option (`answer` is an index!)
- [ ] Checked once in dark mode and once at a narrow window width
