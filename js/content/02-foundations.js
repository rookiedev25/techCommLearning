/* =====================================================================
   MODULE 2: From Word to Markdown & MkDocs
   ---------------------------------------------------------------------
   This file is self-contained: the module's cards AND its end-of-module
   assessment live here. Edit cards below; see CONTRIBUTING.md for the
   card format and the reusable HTML building blocks (term, browser,
   vsc, compare, flow, diff, quiz...).
===================================================================== */
Course.register({
    id: "foundations",
    badge: "Module 2 · Foundations",
    title: "From Word to Markdown & MkDocs",
    description:
      "Unlearn the Word mindset. Understand plain text, Markdown syntax, and how MkDocs turns .md files into a docs site.",
    minutes: 20,
    cards: [
      {
        title: "Welcome to Docs-as-Code",
        html:`

          <p class="lead">You've been writing great docs in Microsoft Word. Now your team treats documentation <strong>exactly like source code</strong> — and that changes your tools, not your skills.</p>
          <div class="compare">
            <div class="left">
              <h4>Old world — Word</h4>
              <ul>
                <li>Binary <code>.docx</code> files</li>
                <li>Emailing <em>final_v2_FINAL.docx</em></li>
                <li>Track Changes & comments</li>
                <li>Export to PDF manually</li>
              </ul>
            </div>
            <div class="right">
              <h4>New world — Docs-as-Code</h4>
              <ul>
                <li>Plain-text <code>.md</code> files</li>
                <li>One shared Git repository</li>
                <li>Merge requests & reviews</li>
                <li>Site builds &amp; publishes automatically</li>
              </ul>
            </div>
          </div>
          <p>Everything you know about audience, clarity, and structure still applies. Only the <strong>container</strong> changes.</p>`
      },
      {
        title: "The 4 principles of Docs-as-Code",
        html:`

          <ol>
            <li><strong>Plain text</strong> — docs are written in Markdown, readable by humans <em>and</em> machines. No hidden formatting.</li>
            <li><strong>Version control</strong> — every change is tracked in Git. You can see who changed what, when, and why — forever.</li>
            <li><strong>Review before publish</strong> — changes go through a merge request, like code review. Nothing lands unreviewed.</li>
            <li><strong>Automated publishing</strong> — a pipeline builds the docs site. No "export to PDF and upload" steps.</li>
          </ol>
          <div class="tip">Think of it this way: Word mixes <em>content</em> and <em>formatting</em> in one file. Docs-as-Code separates them — you write content in Markdown, and the site theme handles the looks.</div>`
      },
      {
        title: "What plain text looks like",
        html:`

          <p>A Markdown file is just text. Here is a real docs page open in VS Code:</p>
          <div class="editor">
            <div class="editor-bar"><span class="editor-tab">getting-started.md</span></div>
            <pre class="editor-body"><span class="md-h"># Getting started</span>

Install the CLI before you begin.

<span class="md-h">## Prerequisites</span>

<span class="md-sym">-</span> Python 3.10 or later
<span class="md-sym">-</span> An API key from the <span class="md-sym">[</span>dashboard<span class="md-sym">](</span><span class="md-dim">https://app.example.com</span><span class="md-sym">)</span></pre>
          </div>
          <p>No ribbons, no styles pane. The <code>#</code> symbols <em>are</em> the heading levels. You always see exactly what the file contains.</p>`
      },
      {
        title: "Markdown ⇄ Word: headings & emphasis",
        html:`

          <p>Your Word muscle memory maps almost one-to-one:</p>
          <table>
            <tr><th>In Word you…</th><th>In Markdown you type</th></tr>
            <tr><td>Apply <strong>Heading 1</strong> style</td><td><code># Page title</code></td></tr>
            <tr><td>Apply <strong>Heading 2</strong> style</td><td><code>## Section</code></td></tr>
            <tr><td>Apply <strong>Heading 3</strong> style</td><td><code>### Subsection</code></td></tr>
            <tr><td>Press <strong>Ctrl+B</strong> for bold</td><td><code>**important**</code></td></tr>
            <tr><td>Press <strong>Ctrl+I</strong> for italic</td><td><code>*emphasis*</code></td></tr>
          </table>
          <div class="note">One <code>#</code> heading per page, and don't skip levels (<code>##</code> → <code>####</code>). Headings define the page's table of contents.</div>`
      },
      {
        title: "Markdown ⇄ Word: lists, links, images",
        html:`

          <table>
            <tr><th>In Word you…</th><th>In Markdown you type</th></tr>
            <tr><td>Click the bullet-list button</td><td><code>- First item</code></td></tr>
            <tr><td>Click the numbered-list button</td><td><code>1. First step</code></td></tr>
            <tr><td>Insert → Hyperlink</td><td><code>[link text](https://url)</code></td></tr>
            <tr><td>Insert → Picture</td><td><code>![alt text](images/ui.png)</code></td></tr>
            <tr><td>Insert → Table</td><td><code>| Col A | Col B |</code> rows with pipes</td></tr>
          </table>
          <div class="tip">Memory trick: an image is just a link with a <code>!</code> in front — "<em>bang, show it!</em>"</div>`
      },
      {
        title: "Code blocks — your new best friend",
        html:`

          <p>Technical docs are full of commands and snippets. Markdown has first-class support:</p>
          <div class="editor">
            <div class="editor-bar"><span class="editor-tab">install.md</span></div>
            <pre class="editor-body">Run the installer:

<span class="md-sym">\`\`\`bash</span>
pip install example-cli
<span class="md-sym">\`\`\`</span>

Then check the version with <span class="md-sym">\`example --version\`</span>.</pre>
          </div>
          <ul>
            <li>Triple backticks <code>\`\`\`</code> start and end a <strong>code block</strong>; add a language (<code>bash</code>, <code>json</code>) for syntax highlighting.</li>
            <li>Single backticks mark <strong>inline code</strong>, like <code>example --version</code>.</li>
          </ul>`
      },
      {
        title: "What is MkDocs?",
        html:`

          <p class="lead"><strong>MkDocs</strong> is a static site generator: it reads a folder of Markdown files and produces a complete, styled documentation website.</p>
          <div class="flow">
            <span class="node">.md files</span>
            <span class="arr">→</span>
            <span class="node">mkdocs build</span>
            <span class="arr">→</span>
            <span class="node alt">HTML site</span>
          </div>
          <p>Core principles:</p>
          <ul>
            <li><strong>Content and configuration are separate.</strong> Pages live in a <code>docs/</code> folder; one file — <code>mkdocs.yml</code> — controls everything else.</li>
            <li><strong>Convention over configuration.</strong> Drop a Markdown file in <code>docs/</code> and it becomes a page.</li>
            <li><strong>Themes handle design.</strong> Most teams use the <em>Material for MkDocs</em> theme — you never touch CSS.</li>
          </ul>`
      },
      {
        title: "Anatomy of a MkDocs project",
        html:`

          <p>This is a typical docs repository — note how little there is:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">product-docs</span></div>
            <pre class="term-body">product-docs/
├── mkdocs.yml          <span class="out">← site config (nav, theme, title)</span>
└── docs/
    ├── index.md        <span class="out">← home page</span>
    ├── getting-started.md
    ├── user-guide/
    │   ├── install.md
    │   └── configure.md
    └── images/
        └── dashboard.png</pre>
          </div>
          <p>As a writer, you'll spend 95% of your time inside <code>docs/</code>, and occasionally add a page to the nav in <code>mkdocs.yml</code>.</p>`
      },
      {
        title: "mkdocs.yml — the control panel",
        html:`

          <p>The config file defines the site name, theme, and navigation order:</p>
          <div class="editor">
            <div class="editor-bar"><span class="editor-tab">mkdocs.yml</span></div>
            <pre class="editor-body"><span class="md-h">site_name:</span> Example Product Docs
<span class="md-h">theme:</span>
  <span class="md-h">name:</span> material

<span class="md-h">nav:</span>
  <span class="md-sym">-</span> Home: index.md
  <span class="md-sym">-</span> Getting started: getting-started.md
  <span class="md-sym">-</span> User guide:
      <span class="md-sym">-</span> Install: user-guide/install.md
      <span class="md-sym">-</span> Configure: user-guide/configure.md</pre>
          </div>
          <div class="note">YAML is indentation-sensitive — use spaces, never tabs. If you add a new page, add it under <code>nav:</code> or it won't appear in the sidebar.</div>`
      },
      {
        title: "Live preview with mkdocs serve",
        html:`

          <p>You never need to "imagine" the result. One command gives you a live-reloading preview:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">mkdocs serve</span>
<span class="out">INFO    -  Building documentation...</span>
<span class="out">INFO    -  Documentation built in 0.48 seconds</span>
<span class="out">INFO    -  [10:42:01] Serving on <span class="hl">http://127.0.0.1:8000/</span></span></pre>
          </div>
          <p>Open that URL in a browser, keep editing your <code>.md</code> file — the page refreshes on every save. This replaces Word's print preview, permanently.</p>`
      },
      {
        title: "Quick check",
        quiz: {
          question: "You created new-feature.md in docs/, but it doesn't show in the site sidebar. Most likely cause?",
          options: [
            "Markdown files need to be converted to HTML manually first",
            "The page wasn't added to the nav section of mkdocs.yml",
            "The file must be saved as .docx instead"
          ],
          answer: 1,
          explain: "When a nav is defined in mkdocs.yml, every page must be listed there to appear in the sidebar."
        }
      },
      {
        title: "Module 0 recap",
        html:`

          <ul>
            <li>Docs-as-Code = <strong>plain text + version control + review + automated publishing</strong>.</li>
            <li>Markdown replaces Word styles: <code>#</code> headings, <code>**bold**</code>, <code>-</code> lists, <code>[text](url)</code> links, <code>\`\`\`</code> code blocks.</li>
            <li>MkDocs turns a <code>docs/</code> folder of Markdown into a website; <code>mkdocs.yml</code> is the single config.</li>
            <li><code>mkdocs serve</code> = instant live preview at <code>localhost:8000</code>.</li>
          </ul>
          <p class="lead">Next up: the tool that tracks every change you'll ever make — <strong>Git</strong>.</p>`
      }
    ],

  /* ---- End-of-module assessment (scored quiz + assignment) ---- */
  assessment: {
    questions: [
      { q: "How do you write a second-level heading in Markdown?",
        options: ["<h2>Section</h2>", "## Section", "Section, then select Heading 2 from a menu"],
        answer: 1, explain: "The number of # symbols is the heading level: # is H1, ## is H2, ### is H3." },
      { q: "Which is the correct Markdown for an image?",
        options: ["[alt text](images/ui.png)", "![alt text](images/ui.png)", "img: images/ui.png"],
        answer: 1, explain: "An image is a link with a ! in front — “bang, show it!”" },
      { q: "What does mkdocs.yml control?",
        options: ["The text content of each page", "The site configuration: title, theme, and navigation", "Your Git user identity"],
        answer: 1, explain: "Content lives in docs/*.md; mkdocs.yml is the single control panel for everything else." },
      { q: "What does mkdocs serve give you?",
        options: ["A live-reloading preview of the site at localhost:8000", "A spell-checker for Markdown", "An export to Word format"],
        answer: 0, explain: "It builds the site locally and refreshes on every save — your permanent replacement for print preview." },
      { q: "How do you mark a multi-line code block in Markdown?",
        options: ["Indent every line with two spaces", "Wrap it in triple backticks ``` (optionally with a language)", "Make the text bold"],
        answer: 1, explain: "Triple backticks fence a code block; adding a language like bash enables syntax highlighting." }
    ],
    assignment: {
      title: "Assignment: write your first Markdown page",
      sub: "Create a practice file — content is up to you.",
      tasks: [
        "Create a file called practice.md in VS Code",
        "Add one # heading and two ## sections",
        "Add a bulleted list and a [link](https://example.com)",
        "Add a fenced code block with a bash command inside",
        "View it with the Markdown preview (or mkdocs serve if you have it)"
      ]
    }
  }
});
