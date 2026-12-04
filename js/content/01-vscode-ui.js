/* =====================================================================
   MODULE 1: Know Your Editor: A Writer's Tour of VS Code
   ---------------------------------------------------------------------
   This file is self-contained: the module's cards AND its end-of-module
   assessment live here. Edit cards below; see CONTRIBUTING.md for the
   card format and the reusable HTML building blocks (term, browser,
   vsc, compare, flow, diff, quiz...).
===================================================================== */
Course.register({
    id: "vscode-ui",
    badge: "Module 1 · Editor",
    title: "Know Your Editor: A Writer's Tour of VS Code",
    description:
      "The 20% of VS Code you'll use daily: the Explorer, the integrated terminal, the Source Control view, and what the colors mean during Git work.",
    minutes: 20,
    cards: [
      {
        title: "The five zones of VS Code",
        html:`

          <p>VS Code looks busy at first. It's really just five areas — and you'll only use a few:</p>
          <div class="vsc" role="img" aria-label="Diagram of the VS Code window layout showing activity bar, explorer sidebar, editor, and status bar">
            <div class="vsc-title"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="name">product-docs — Visual Studio Code</span></div>
            <div class="vsc-main">
              <div class="vsc-activity"><span class="on">▤</span><span>⌕</span><span>⎇</span><span>⧉</span></div>
              <div class="vsc-side">
                <div class="vsc-side-h">① EXPLORER — your files</div>
                <div class="vsc-file">docs/</div>
                <div class="vsc-file sel">&nbsp;&nbsp;install.md</div>
                <div class="vsc-file">&nbsp;&nbsp;faq.md</div>
                <div class="vsc-file">mkdocs.yml</div>
              </div>
              <div class="vsc-editor">② EDITOR — where you write

③ TERMINAL opens below this
   area (Ctrl + \`)</div>
            </div>
            <div class="vsc-status"><span>⑤ ⎇ main</span><span>④ Activity bar is on the far left</span></div>
          </div>
          <ol>
            <li><strong>Explorer</strong> (sidebar) — your project files, like a mini Finder/File Explorer.</li>
            <li><strong>Editor</strong> — the writing surface. Tabs along the top, one per open file.</li>
            <li><strong>Terminal</strong> — a command line <em>inside</em> the editor. This is where you'll type Git commands.</li>
            <li><strong>Activity bar</strong> (far-left icons) — switches the sidebar between views.</li>
            <li><strong>Status bar</strong> (bottom strip) — shows your current <strong>Git branch</strong>, among other things.</li>
          </ol>`
      },
      {
        title: "① The Explorer — your file cabinet",
        html:`

          <p>Open your docs project with <strong>File → Open Folder…</strong> and pick the repo folder. The Explorer then shows every file:</p>
          <ul>
            <li><strong>Single-click</strong> a file to peek at it; <strong>double-click</strong> to keep it open.</li>
            <li><strong>Right-click</strong> in the file list for New File, New Folder, Rename, Delete — just like Finder / File Explorer.</li>
            <li>Click the icon at the top of the Activity bar if the Explorer ever disappears.</li>
          </ul>
          <div class="tip">Always open the <strong>folder</strong>, not a single file. VS Code treats the open folder as "the project", which is what makes Git features light up.</div>`
      },
      {
        title: "② The Editor — writing Markdown with live preview",
        html:`

          <p>Open a <code>.md</code> file and write. Two features make Markdown comfortable:</p>
          <ul>
            <li><strong>Preview pane:</strong> press <code>Cmd+K V</code> (Mac) or <code>Ctrl+K V</code> (Windows) — or click the <strong>split-with-magnifier icon</strong> at the top-right of the editor. The formatted page renders beside your text and updates as you type.</li>
            <li><strong>Word wrap:</strong> if long lines run off-screen, press <code>Alt+Z</code> (<code>Option+Z</code> on Mac).</li>
          </ul>
          <div class="note">The preview shows <em>generic</em> Markdown rendering. The exact final look comes from <code>mkdocs serve</code> — the preview is for structure, not styling.</div>`
      },
      {
        title: "③ The integrated terminal",
        html:`

          <p>Press <code>Ctrl + \`</code> (the backtick key, above Tab) — a terminal slides up from the bottom. This is where all your Git commands happen.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal — inside VS Code</span></div>
            <pre class="term-body"><span class="p">product-docs $</span> <span class="cmd">git status</span>
<span class="out">On branch</span> <span class="branch">main</span>
<span class="out">nothing to commit, working tree clean</span></pre>
          </div>
          <p>Why use <em>this</em> terminal instead of a separate app?</p>
          <ul>
            <li>It opens <strong>already inside your project folder</strong> — no navigating needed.</li>
            <li>Your files, your preview, and your commands live in one window.</li>
            <li>Press <code>Ctrl + \`</code> again to hide it.</li>
          </ul>`
      },
      {
        title: "The colors: what VS Code tells you during Git work",
        html:`

          <p>Once your folder is a Git repo, file names in the Explorer <strong>change color</strong> to reflect their Git status:</p>
          <div class="vsc" role="img" aria-label="VS Code Explorer showing a modified file in yellow with an M, a new file in green with a U, and a deleted file in red with a D">
            <div class="vsc-title"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="name">product-docs — Visual Studio Code</span></div>
            <div class="vsc-main">
              <div class="vsc-activity"><span class="on">▤</span><span>⌕</span><span class="on">⎇<span class="cnt">3</span></span></div>
              <div class="vsc-side">
                <div class="vsc-side-h">EXPLORER</div>
                <div class="vsc-file">docs/</div>
                <div class="vsc-file mod">&nbsp;&nbsp;install.md <span class="gl">M</span></div>
                <div class="vsc-file new">&nbsp;&nbsp;troubleshooting.md <span class="gl">U</span></div>
                <div class="vsc-file del">&nbsp;&nbsp;old-notes.md <span class="gl">D</span></div>
                <div class="vsc-file">mkdocs.yml</div>
              </div>
              <div class="vsc-editor">Yellow M = modified
Green U = new (untracked)
Red D = deleted

White = unchanged</div>
            </div>
            <div class="vsc-status"><span>⎇ docs/add-troubleshooting</span><span>↑1 pending</span></div>
          </div>
          <table>
            <tr><th>Color + letter</th><th>Meaning</th></tr>
            <tr><td><span class="swatch" style="background:#d7a944"></span> Yellow/orange, <strong>M</strong></td><td><strong>Modified</strong> — you changed this file since the last commit</td></tr>
            <tr><td><span class="swatch" style="background:#4e9e68"></span> Green, <strong>U</strong></td><td><strong>Untracked</strong> — a brand-new file Git hasn't seen before (<strong>A</strong> once staged)</td></tr>
            <tr><td><span class="swatch" style="background:#c74747"></span> Red, <strong>D</strong></td><td><strong>Deleted</strong></td></tr>
            <tr><td><span class="swatch swatch-plain"></span> Normal</td><td>Unchanged since the last commit</td></tr>
          </table>`
      },
      {
        title: "④ The Source Control view",
        html:`

          <p>The <strong>⎇ branch icon</strong> in the Activity bar shows a number bubble when you have uncommitted changes. Click it:</p>
          <ul>
            <li>Every changed file is listed under <strong>Changes</strong>.</li>
            <li><strong>Click a file</strong> to see a side-by-side diff — old version left (red), your version right (green). It's Track Changes view, reborn.</li>
            <li>The <strong>+</strong> next to a file stages it (same as <code>git add</code>); the message box + <strong>Commit</strong> button commit.</li>
          </ul>
          <div class="tip">Buttons or commands — your choice. Many writers review diffs <em>visually</em> here, then run <code>git add</code> / <code>git commit</code> in the terminal. Both do exactly the same thing.</div>`
      },
      {
        title: "⑤ The status bar — always know your branch",
        html:`

          <p>The bottom-left of the window always answers the two questions that matter most:</p>
          <ul>
            <li><strong>⎇ docs/fix-faq</strong> — which branch you're on. <em>Glance here before every edit.</em> Clicking it opens a branch switcher.</li>
            <li><strong>↑1 ↓2</strong> — sync state: 1 commit of yours waiting to be pushed up, 2 commits from teammates waiting to be pulled down.</li>
          </ul>
          <div class="note">The #1 beginner mistake is editing while on <code>main</code>. Make the status-bar glance a habit — it takes half a second.</div>`
      },
      {
        title: "Quick check",
        quiz: {
          question: "A file name in the Explorer turns yellow-orange with an \"M\" next to it. What does that mean?",
          options: [
            "The file has a Markdown error",
            "You modified the file since the last commit",
            "The file is marked read-only"
          ],
          answer: 1,
          explain: "M = modified. VS Code colors files by Git status: yellow M = modified, green U = new/untracked, red D = deleted."
        }
      },
      {
        title: "Module recap",
        html:`

          <ul>
            <li>Open the <strong>folder</strong>, not the file — that makes VS Code project- and Git-aware.</li>
            <li><strong>Explorer</strong> = files · <strong>Editor</strong> = writing (+ Markdown preview) · <strong>Terminal</strong> (<code>Ctrl+\`</code>) = Git commands.</li>
            <li>Colors speak Git: M modified, U new, D deleted.</li>
            <li><strong>Source Control view</strong> shows visual diffs; the <strong>status bar</strong> shows your branch — glance at it constantly.</li>
          </ul>
          <p class="lead">Tools ready, editor familiar. Now the concepts: what Markdown and MkDocs actually are. →</p>`
      }
    ],

  /* ---- End-of-module assessment (scored quiz + assignment) ---- */
  assessment: {
    questions: [
      { q: "Which keyboard shortcut opens the integrated terminal in VS Code?",
        options: ["Ctrl + ` (the backtick key, above Tab)", "Ctrl + T", "F11"],
        answer: 0, explain: "Ctrl+` toggles the terminal panel — your Git command center inside the editor." },
      { q: "A file name in the Explorer turns yellow-orange with an “M”. What does it mean?",
        options: ["The file has a Markdown syntax error", "You modified the file since the last commit", "The file is locked by a teammate"],
        answer: 1, explain: "M = modified. Green U = new/untracked, red D = deleted — VS Code speaks Git in color." },
      { q: "Where do you glance to check which branch you're on?",
        options: ["The window title bar", "The bottom-left status bar, next to the ⎇ symbol", "The Extensions panel"],
        answer: 1, explain: "The status bar always shows your branch. Make that half-second glance a habit before editing." },
      { q: "Why open the folder (not a single file) in VS Code?",
        options: ["Single files load too slowly", "The open folder becomes “the project”, which activates Git features and the full Explorer", "Folders use less memory"],
        answer: 1, explain: "File → Open Folder makes VS Code project-aware: Source Control, colors, and the terminal all key off it." },
      { q: "In the Source Control view, what does the + next to a changed file do?",
        options: ["Creates a copy of the file", "Stages it — the same as running git add on it", "Marks it as a favorite"],
        answer: 1, explain: "The Source Control buttons are visual shortcuts for the same Git commands you type in the terminal." }
    ],
    assignment: {
      title: "Assignment: a lap around your editor",
      sub: "Use any Git repository folder (or your team's docs repo).",
      tasks: [
        "Open the repo folder with File → Open Folder",
        "Open the integrated terminal and run git status",
        "Edit any file and watch its name turn yellow with an M",
        "Open the Source Control view and click the file to see the side-by-side diff",
        "Open a .md file and toggle the Markdown preview pane"
      ]
    }
  }
});
