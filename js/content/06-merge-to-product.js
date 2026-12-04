/* =====================================================================
   MODULE 6: From Merge to Product: CI/CD for Docs
   ---------------------------------------------------------------------
   This file is self-contained: the module's cards AND its end-of-module
   assessment live here. Edit cards below; see CONTRIBUTING.md for the
   card format and the reusable HTML building blocks (term, browser,
   vsc, compare, flow, diff, quiz...).
===================================================================== */
Course.register({
    id: "merge-to-product",
    badge: "Module 6",
    title: "From Merge to Product: CI/CD for Docs",
    description:
      "What happens after you click Merge: pipelines build the site with MkDocs, deploy it, and your words appear in the product.",
    minutes: 20,
    cards: [
      {
        title: "You clicked Merge. Then what?",
        html:`

          <p class="lead">In the Word world, publishing meant exporting a PDF and uploading it somewhere. In Docs-as-Code, <strong>machines do the publishing</strong> — triggered by your merge.</p>
          <div class="flow">
            <span class="node">MR merged<br><small>to main</small></span>
            <span class="arr">→</span>
            <span class="node">Pipeline runs<br><small>automatically</small></span>
            <span class="arr">→</span>
            <span class="node">mkdocs build</span>
            <span class="arr">→</span>
            <span class="node alt">Live docs site</span>
          </div>
          <p>This automation is called <strong>CI/CD</strong> — Continuous Integration / Continuous Delivery. Let's unpack it.</p>`
      },
      {
        title: "What a pipeline is",
        html:`

          <p>A <strong>pipeline</strong> is a scripted checklist the server runs on every push and merge. A typical docs pipeline:</p>
          <div class="pipeline">
            <span class="stage ok"><span class="ic">✓</span> lint</span>
            <span class="pipe-arrow">→</span>
            <span class="stage ok"><span class="ic">✓</span> check-links</span>
            <span class="pipe-arrow">→</span>
            <span class="stage ok"><span class="ic">✓</span> build</span>
            <span class="pipe-arrow">→</span>
            <span class="stage ok"><span class="ic">✓</span> deploy</span>
          </div>
          <ul>
            <li><strong>lint</strong> — checks Markdown style (heading levels, trailing spaces).</li>
            <li><strong>check-links</strong> — finds broken links before readers do.</li>
            <li><strong>build</strong> — runs <code>mkdocs build</code> to generate the HTML site.</li>
            <li><strong>deploy</strong> — publishes the generated site to the web server.</li>
          </ul>
          <p>Think of it as an <strong>automated editor + publisher</strong> who never sleeps and never skips a step.</p>`
      },
      {
        title: "The build step up close",
        html:`

          <p>The heart of the pipeline is the exact command you could run yourself:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">CI job: build</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">mkdocs build --strict</span>
<span class="out">INFO    -  Cleaning site directory
INFO    -  Building documentation to directory: /builds/acme/product-docs/<span class="hl">site</span>
INFO    -  Documentation built in 1.92 seconds</span></pre>
          </div>
          <ul>
            <li>Output goes to a <code>site/</code> folder — plain HTML, CSS, and a search index.</li>
            <li><code>--strict</code> turns warnings (like a page missing from nav) into <strong>failures</strong>, so mistakes can't slip through.</li>
          </ul>
          <div class="tip">The server runs the same MkDocs you use locally. If <code>mkdocs build --strict</code> passes on your laptop, the pipeline build will too.</div>`
      },
      {
        title: "Watching your pipeline in GitLab",
        html:`

          <p>After merging, open <strong>CI/CD → Pipelines</strong> to watch your change ship:</p>
          <div class="browser">
            <div class="browser-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="url">gitlab.com/acme/product-docs/-/pipelines</span></div>
            <div class="browser-body">
              <p class="ui-title">Pipeline #8731 · Pin CLI install command to version 2.0</p>
              <div class="ui-row"><span class="chip green">✓ passed</span> <span class="chip gray">main</span> <span class="chip">4e2a91c</span> <span class="chip gray">2m 10s</span></div>
              <div class="pipeline">
                <span class="stage ok"><span class="ic">✓</span> lint</span>
                <span class="pipe-arrow">→</span>
                <span class="stage ok"><span class="ic">✓</span> check-links</span>
                <span class="pipe-arrow">→</span>
                <span class="stage ok"><span class="ic">✓</span> build</span>
                <span class="pipe-arrow">→</span>
                <span class="stage ok"><span class="ic">✓</span> deploy</span>
              </div>
            </div>
          </div>
          <p>Green all the way across = your fix is <strong>live on the docs site</strong>, usually within minutes.</p>`
      },
      {
        title: "When the pipeline fails",
        html:`

          <p>Red pipelines are normal — they're the safety net doing its job. Click the failed stage to read the log:</p>
          <div class="browser">
            <div class="browser-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="url">gitlab.com/acme/product-docs/-/jobs/55102</span></div>
            <div class="browser-body">
              <div class="pipeline">
                <span class="stage ok"><span class="ic">✓</span> lint</span>
                <span class="pipe-arrow">→</span>
                <span class="stage fail"><span class="ic">✕</span> build</span>
              </div>
              <div class="term" style="margin:10px 0 0">
                <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">job log</span></div>
                <pre class="term-body"><span class="out">ERROR   -  Doc file 'install.md' contains a link to
           '<span class="hl">images/setup.png</span>' which is not found.</span>
<span class="out">Aborted with 1 error in strict mode!</span></pre>
              </div>
            </div>
          </div>
          <p>The fix is just another loop you already know: edit → commit → push. The pipeline reruns automatically.</p>
          <div class="note">A failed pipeline on an MR usually <strong>blocks merging</strong> — by design. Readers never see a broken build.</div>`
      },
      {
        title: "Preview before merge: review apps",
        html:`

          <p>Many teams build the docs for <em>every MR</em> and post a temporary preview link — so reviewers see the rendered result, not just the Markdown diff:</p>
          <div class="browser">
            <div class="browser-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="url">gitlab.com/acme/product-docs/-/merge_requests/142</span></div>
            <div class="browser-body">
              <div class="ui-row"><span class="chip green">✓ Pipeline passed</span></div>
              <div class="ui-row"><strong>View app:</strong>&nbsp;<span class="chip">https://mr-142.docs-preview.acme.dev</span></div>
            </div>
          </div>
          <p>This replaces "can you check the attached PDF draft?" — reviewers click a link and browse your change exactly as readers will.</p>`
      },
      {
        title: "Where your words land in the product",
        html:`

          <p>The deployed <code>site/</code> output can surface in several places — often all at once:</p>
          <table>
            <tr><th>Destination</th><th>How it gets there</th></tr>
            <tr><td>Public docs portal<br><small>docs.example.com</small></td><td>Pipeline deploys the MkDocs site to a web host (GitLab Pages, S3, …)</td></tr>
            <tr><td>In-app Help links</td><td>The product UI links to specific doc URLs — your page slugs matter!</td></tr>
            <tr><td>Versioned docs<br><small>docs.example.com/2.0/</small></td><td>Tools like <code>mike</code> publish one site per product release</td></tr>
          </table>
          <div class="note">Because the app links to doc URLs, renaming or moving a page can break in-product Help. Set up a redirect, or coordinate with the dev team.</div>`
      },
      {
        title: "Docs ship with the release",
        html:`

          <p>Since docs live next to (or like) code, they follow the product's release rhythm:</p>
          <div class="flow">
            <span class="node">Feature branch<br><small>devs build v2.1 feature</small></span>
            <span class="arr">+</span>
            <span class="node">Docs branch<br><small>you document it</small></span>
            <span class="arr">→</span>
            <span class="node">Both merged<br><small>reviewed together</small></span>
            <span class="arr">→</span>
            <span class="node alt">v2.1 ships<br><small>code + docs, same day</small></span>
          </div>
          <ul>
            <li>Docs changes can ride in the <strong>same MR</strong> as the code they describe — or in a linked docs MR.</li>
            <li>"Definition of done" includes documentation. You're part of the release, not an afterthought.</li>
          </ul>`
      },
      {
        title: "Quick check",
        quiz: {
          question: "Your merged fix isn't visible on the live docs site. Where do you look first?",
          options: [
            "The pipeline for your merge commit — a stage may have failed",
            "Re-save the Markdown file as HTML and upload it",
            "Ask IT to restart the website"
          ],
          answer: 0,
          explain: "Publishing is done by the pipeline. If the site didn't update, check whether the pipeline passed — a red stage and its log tell you exactly what broke."
        }
      },
      {
        title: "Quick check (one more)",
        quiz: {
          question: "Why do docs pipelines run mkdocs build with --strict?",
          options: [
            "It makes the build faster",
            "It turns warnings like broken nav entries into failures, blocking bad builds",
            "It is required for the Material theme"
          ],
          answer: 1,
          explain: "--strict fails the build on warnings, so issues like orphaned pages or missing files never reach readers."
        }
      },
      {
        title: "You made it!",
        html:`

          <p class="lead">You now hold the complete Docs-as-Code picture:</p>
          <div class="flow">
            <span class="node">Markdown</span><span class="arr">→</span>
            <span class="node">Branch & commit</span><span class="arr">→</span>
            <span class="node">Merge request</span><span class="arr">→</span>
            <span class="node">Pipeline + MkDocs</span><span class="arr">→</span>
            <span class="node alt">Live in the product</span>
          </div>
          <h3>Suggested next steps</h3>
          <ul>
            <li>Clone your team's docs repo and run <code>mkdocs serve</code> — just look around.</li>
            <li>Make your first tiny MR: fix a typo. Experience the full loop end to end.</li>
            <li>Bookmark your team's pipeline page and watch one run after your merge.</li>
            <li>Keep the workflow cheat-sheet card (end of Module 5) handy for the first few weeks.</li>
          </ul>
          <p>Welcome to Docs-as-Code. Your Git history will thank you.</p>`
      }
    ],

  /* ---- End-of-module assessment (scored quiz + assignment) ---- */
  assessment: {
    questions: [
      { q: "What triggers the docs pipeline to run?",
        options: ["A writer clicking “Publish” manually", "Pushing commits or merging an MR", "A nightly timer only"],
        answer: 1, explain: "CI/CD reacts to repository events — every push and merge gets checked and (on main) deployed automatically." },
      { q: "Why do docs pipelines run mkdocs build --strict?",
        options: ["It makes builds faster", "It turns warnings (broken nav, missing files) into failures that block bad builds", "It is required by GitLab"],
        answer: 1, explain: "--strict is the quality gate: mistakes fail loudly in the pipeline instead of quietly reaching readers." },
      { q: "Your merged fix isn't on the live site. Where do you look first?",
        options: ["The pipeline for your merge commit — a stage may have failed", "Your browser's cache settings", "The mkdocs.yml file"],
        answer: 0, explain: "Publishing is the pipeline's job. A red stage and its log tell you exactly what broke and where." },
      { q: "What is a review app (MR preview)?",
        options: ["A phone app for approving MRs", "A temporary deployed version of the docs built from your MR branch, so reviewers see the rendered result", "GitLab's code editor"],
        answer: 1, explain: "It replaces “see attached PDF draft” — reviewers browse your change exactly as readers will." },
      { q: "What's the risk of renaming or moving a published docs page?",
        options: ["The Git history is deleted", "Its URL changes, which can break in-product Help links — plan a redirect", "MkDocs refuses to build"],
        answer: 1, explain: "The product links to doc URLs. Renames need redirects or coordination with the dev team." }
    ],
    assignment: {
      title: "Assignment: follow a change into production",
      sub: "Trace the machinery your team already runs.",
      tasks: [
        "Open your project's CI/CD → Pipelines page and bookmark it",
        "Open any recent pipeline and click into one job's log",
        "Find where your docs site deploys (Pages URL, portal domain…)",
        "Run mkdocs build --strict locally and read its output",
        "Find one doc page that the product links to directly (in-app Help)"
      ]
    }
  }
});
