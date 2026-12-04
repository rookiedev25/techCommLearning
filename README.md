# TechComm Learning — Docs-as-Code for Technical Writers

A lightweight, self-paced learning platform for **Technical Writers** moving from a conventional
writing environment (MS Word) to a **Docs-as-Code** workflow.

## Modules

| # | Module | Covers |
|---|--------|--------|
| 0 | Set Up Your Toolkit | VS Code + Git installation (macOS & Windows), `git config`, SSH keys, connecting to GitLab |
| 1 | Know Your Editor | VS Code tour for writers: Explorer, Markdown preview, integrated terminal, Source Control view, Git color codes (M/U/D) |
| 2 | From Word to Markdown & MkDocs | Plain text, Markdown syntax (Word ⇄ Markdown mapping), MkDocs principles, `mkdocs.yml`, `mkdocs serve` |
| 3 | Git Basics | Repos, commits, staging, branches, local vs remote, 7-command survival kit |
| 4 | Git Commands, One by One | clone, pull, switch, status, diff, add, commit, push, log, restore — ending in a first-MR checklist |
| 5 | The Writer's Workflow | Clone → branch → edit → add → commit → push → merge request → review → merge |
| 6 | From Merge to Product | CI/CD pipelines, `mkdocs build --strict`, review apps, failed builds, where docs land in the product |
| — | Troubleshooting & Glossary | Searchable Q&A (Git, GitLab/MRs, repositories) plus a plain-language jargon decoder — at `#/help` |

## Features

- **Card-based learning** — short flip-through cards with Back/Next and arrow-key navigation
- **Visual "screenshots"** — terminal, VS Code (incl. Git color codes), GitLab MR, and pipeline mockups rendered in pure CSS
- **Practice checks + scored assessments** — unscored quick-checks inside modules, then a 5-question assessment and hands-on assignment checklist at the end of each module, producing a **scorecard** (score shown on the home page)
- **Troubleshooting & Glossary** — searchable accordion reference, always one click away
- **Progress tracking** — saved in `localStorage`: per-module progress bars, assessment scores, assignment checklists
- **Minimal monochrome design** — black/white/gray palette with pill buttons and large-radius cards, matching the docParseConvo product design; green/red reserved for Git semantics (diffs, pipeline status, quiz feedback)
- **Dark mode** — 🌙/☀️ toggle in the top bar; defaults to your system preference and is remembered
- **Accessibility-first** — A−/A+ text-size control (persisted), high-contrast palette, visible focus outlines, large click targets, ARIA roles/labels on navigation and mockups, `prefers-reduced-motion` support
- **Zero dependencies** — plain HTML/CSS/JS, no build step, works offline

## Run it

Open `index.html` directly in a browser, or serve it:

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## Structure

```
docs-as-code-academy/
├── index.html         # app shell + script list (module order = course order)
├── CONTRIBUTING.md    # ★ how to add/edit modules, cards, quizzes, help entries
├── css/style.css      # monochrome theme (light/dark) + reusable mockup components
└── js/
    ├── registry.js    # course registry — content files register into it
    ├── app.js         # engine: routing, progress, assessments & scoring, help search
    └── content/       # ★ all course content, one self-contained file per module
        ├── 00-setup.js … 06-merge-to-product.js   # cards + co-located assessment
        └── help.js                                 # troubleshooting & glossary
```

## Adding or changing content

All content lives in `js/content/` — one file per module, with that module's
end-of-module assessment co-located in the same file. The engine and styles never
need to change for content work. See **[CONTRIBUTING.md](CONTRIBUTING.md)** for the
card format, the reusable HTML building blocks (terminal/browser/VS Code mockups,
diffs, callouts…), assessment format, and the pre-ship checklist.

Quick version — a card is either:

```js
{ title: "Card title", html: `<p>any HTML…</p>` }
```

or a practice quiz:

```js
{ title: "Quick check", quiz: { question, options: [...], answer: 1, explain } }
```
