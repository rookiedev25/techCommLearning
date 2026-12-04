/* =====================================================================
   MODULE 3: Git Basics
   ---------------------------------------------------------------------
   This file is self-contained: the module's cards AND its end-of-module
   assessment live here. Edit cards below; see CONTRIBUTING.md for the
   card format and the reusable HTML building blocks (term, browser,
   vsc, compare, flow, diff, quiz...).
===================================================================== */
Course.register({
    id: "git-basics",
    badge: "Module 3",
    title: "Git Basics",
    description:
      "Version control explained for writers: repositories, commits, branches, and remotes — with Track Changes as your mental model.",
    minutes: 25,
    cards: [
      {
        title: "Git = Track Changes for entire projects",
        html:`

          <p class="lead"><strong>Git</strong> is a version control system. It records the history of a whole folder of files — who changed what, when, and why.</p>
          <div class="compare">
            <div class="left">
              <h4>Word's Track Changes</h4>
              <ul>
                <li>Tracks edits in <em>one document</em></li>
                <li>History lives inside the file</li>
                <li>Accept/reject, then history is gone</li>
              </ul>
            </div>
            <div class="right">
              <h4>Git</h4>
              <ul>
                <li>Tracks <em>every file</em> in a project</li>
                <li>History is permanent and searchable</li>
                <li>Any past version can be restored</li>
              </ul>
            </div>
          </div>
          <p>No more <em>guide_v3_final_REVIEWED_2.docx</em>. There is one file — Git remembers all its versions.</p>`
      },
      {
        title: "The repository",
        html:`

          <p>A <strong>repository</strong> ("repo") is a project folder that Git watches. It looks like any folder, plus a hidden <code>.git</code> directory where the full history lives.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">ls -a</span>
<span class="hl">.git</span>   docs   mkdocs.yml   README.md</pre>
          </div>
          <ul>
            <li>The repo usually lives in <strong>two places</strong>: on a server (GitLab/GitHub) and as a copy on your laptop.</li>
            <li>Delete a file by accident? Git can bring it back. The <code>.git</code> folder has everything.</li>
          </ul>`
      },
      {
        title: "Commits = named snapshots",
        html:`

          <p>A <strong>commit</strong> is a snapshot of the project at a moment in time, with a message explaining <em>why</em>.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">git log</span></div>
            <pre class="term-body"><span class="hl">a3f9c21</span> Fix broken link in install guide        <span class="out">— Priya, 2 hours ago</span>
<span class="hl">8b17d44</span> Add troubleshooting section              <span class="out">— Priya, yesterday</span>
<span class="hl">c90e812</span> Update screenshots for v2.4 release      <span class="out">— Sam, 3 days ago</span></pre>
          </div>
          <p>Compare with Word: instead of hitting <strong>Save</strong> silently, every commit says <em>what</em> changed and <em>who</em> did it. The history above is your project's changelog — for free.</p>
          <div class="tip">Commit small and often. One logical change (e.g., "fix typos in FAQ") per commit.</div>`
      },
      {
        title: "The three areas of Git",
        html:`

          <p>Changes flow through three stations on your machine:</p>
          <div class="flow">
            <span class="node">Working directory<br><small>files you're editing</small></span>
            <span class="arr">—<code>git add</code>→</span>
            <span class="node">Staging area<br><small>changes picked for the snapshot</small></span>
            <span class="arr">—<code>git commit</code>→</span>
            <span class="node alt">Repository<br><small>permanent history</small></span>
          </div>
          <p>An analogy for writers:</p>
          <ul>
            <li><strong>Working directory</strong> — your messy desk with marked-up drafts.</li>
            <li><strong>Staging area</strong> — the pages you've placed in an envelope, ready to send.</li>
            <li><strong>Repository</strong> — the sealed, archived envelope with a label.</li>
          </ul>
          <p>Staging exists so you can commit <em>some</em> of your edits now and the rest later.</p>`
      },
      {
        title: "Branches — parallel drafts",
        html:`

          <p>A <strong>branch</strong> is an independent line of work. The published truth lives on the <code>main</code> branch; you make changes on your own branch, then merge them back.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">branch view</span></div>
            <pre class="term-body"><span class="branch">main</span>      ●───●───●───────────────●  <span class="out">← always publishable</span>
                       \\             /
<span class="branch">docs/fix-faq</span>            ●───●───●     <span class="out">← your edits, merged when ready</span></pre>
          </div>
          <ul>
            <li>Think of a branch as a <strong>private draft copy</strong> that stays in sync with everyone else's work.</li>
            <li>Nobody sees half-finished writing on <code>main</code>; your branch is your safe sandbox.</li>
          </ul>`
      },
      {
        title: "Local vs remote",
        html:`

          <p>Two copies of the repo work together:</p>
          <table>
            <tr><th></th><th>Local</th><th>Remote (GitLab / GitHub)</th></tr>
            <tr><td><strong>Where</strong></td><td>Your laptop</td><td>The server, shared by the team</td></tr>
            <tr><td><strong>You use it to</strong></td><td>Edit, commit, preview</td><td>Back up, review, collaborate</td></tr>
            <tr><td><strong>Sync with</strong></td><td><code>git push</code> (send up)</td><td><code>git pull</code> (fetch down)</td></tr>
          </table>
          <div class="flow">
            <span class="node">Local repo</span>
            <span class="arr">—<code>push</code>→<br>←<code>pull</code>—</span>
            <span class="node alt">Remote repo</span>
          </div>
          <div class="note">Commits stay on your laptop until you <code>push</code>. Push regularly — it's your backup.</div>`
      },
      {
        title: "Your 7-command survival kit",
        html:`

          <p>As a technical writer, these cover 95% of daily work:</p>
          <table>
            <tr><th>Command</th><th>What it does</th></tr>
            <tr><td><code>git clone &lt;url&gt;</code></td><td>Copy a remote repo to your laptop (once)</td></tr>
            <tr><td><code>git pull</code></td><td>Get the latest changes from the server</td></tr>
            <tr><td><code>git switch -c &lt;branch&gt;</code></td><td>Create and switch to a new branch</td></tr>
            <tr><td><code>git status</code></td><td>Show what you've changed (use constantly!)</td></tr>
            <tr><td><code>git add &lt;file&gt;</code></td><td>Stage a change for the next snapshot</td></tr>
            <tr><td><code>git commit -m "msg"</code></td><td>Save the snapshot with a message</td></tr>
            <tr><td><code>git push</code></td><td>Upload your commits to the server</td></tr>
          </table>
          <div class="tip">Unsure what state you're in? <code>git status</code> is always safe to run and tells you what to do next.</div>`
      },
      {
        title: "git status — your situational awareness",
        html:`

          <p>Here's what Git tells you after you edit a file:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git status</span>
<span class="out">On branch</span> <span class="branch">docs/fix-faq</span>
<span class="out">Changes not staged for commit:</span>
  <span class="hl">modified:   docs/faq.md</span>

<span class="out">no changes added to commit (use "git add" to stage)</span></pre>
          </div>
          <p>Read it top to bottom: <strong>which branch</strong> you're on, <strong>which files</strong> changed, and <strong>what to do next</strong>. Git literally prints the suggested command.</p>`
      },
      {
        title: "Quick check",
        quiz: {
          question: "You committed a fix on your laptop, but a teammate says they can't see it on GitLab. Why?",
          options: [
            "Commits are private forever unless exported",
            "You haven't run git push yet — commits are local until pushed",
            "The teammate needs to restart their computer"
          ],
          answer: 1,
          explain: "git commit saves locally. git push uploads your commits to the shared remote where others can see them."
        }
      },
      {
        title: "Quick check (one more)",
        quiz: {
          question: "What is the safest place to draft a new troubleshooting page?",
          options: [
            "Directly on the main branch",
            "On your own branch, created with git switch -c",
            "In a separate Word file, pasted in later"
          ],
          answer: 1,
          explain: "Branches isolate work-in-progress. main stays publishable; your branch is merged only after review."
        }
      },
      {
        title: "Module 1 recap",
        html:`

          <ul>
            <li>Git = Track Changes for entire projects, with permanent history.</li>
            <li>A <strong>commit</strong> is a labeled snapshot; small, frequent commits tell a clear story.</li>
            <li>Changes flow: working directory → <code>add</code> → staging → <code>commit</code> → history.</li>
            <li><strong>Branches</strong> keep drafts away from the published <code>main</code>.</li>
            <li><code>push</code> uploads to the remote; <code>pull</code> brings down teammates' work.</li>
          </ul>
          <p class="lead">Now let's put it together into your actual day-to-day workflow. →</p>`
      }
    ],

  /* ---- End-of-module assessment (scored quiz + assignment) ---- */
  assessment: {
    questions: [
      { q: "A commit is best described as…",
        options: ["A saved snapshot of the project with a message, author, and timestamp", "A backup copy of one file", "A request for review"],
        answer: 0, explain: "Commits are the building blocks of history — small, labeled snapshots." },
      { q: "In what order do changes flow through Git's three areas?",
        options: ["Repository → staging → working directory", "Working directory → staging area → repository", "Staging area → working directory → repository"],
        answer: 1, explain: "You edit (working dir), pick changes (git add → staging), then seal the snapshot (git commit → repository)." },
      { q: "Why work on a branch instead of directly on main?",
        options: ["Branches compress files to save space", "Your work-in-progress stays isolated; main remains publishable at all times", "main is read-only for everyone"],
        answer: 1, explain: "Branches are private draft space. They're merged into main only after review." },
      { q: "What's the difference between git push and git pull?",
        options: ["push uploads your commits to the server; pull downloads teammates' commits", "push saves locally; pull saves remotely", "They are two names for the same command"],
        answer: 0, explain: "Think elevators: push sends your work up to GitLab; pull brings the team's work down to you." },
      { q: "Which command is always safe to run and tells you what's going on?",
        options: ["git reset", "git status", "git restore"],
        answer: 1, explain: "git status changes nothing — it reports your branch, your changes, and even suggests the next command." }
    ],
    assignment: {
      title: "Assignment: read a real repository",
      sub: "Use your team's docs repo, or any repo you've cloned.",
      tasks: [
        "Run git status and identify which branch you're on",
        "Run git log --oneline and read the last five commit messages",
        "Create a branch with git switch -c practice/your-name",
        "Edit a file, then run git status again and spot the difference",
        "Switch back with git switch main (your edits come along — that's fine)"
      ]
    }
  }
});
