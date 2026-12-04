/* =====================================================================
   MODULE 5: The Writer's Workflow: Clone → Merge Request
   ---------------------------------------------------------------------
   This file is self-contained: the module's cards AND its end-of-module
   assessment live here. Edit cards below; see CONTRIBUTING.md for the
   card format and the reusable HTML building blocks (term, browser,
   vsc, compare, flow, diff, quiz...).
===================================================================== */
Course.register({
    id: "tw-workflow",
    badge: "Module 5",
    title: "The Writer's Workflow: Clone → Merge Request",
    description:
      "The complete loop, step by step with screenshots: clone, branch, edit, commit, push, open a merge request, handle review, merge.",
    minutes: 30,
    cards: [
      {
        title: "The loop you'll run every week",
        html:`

          <p class="lead">Every docs change — typo fix or new chapter — follows the same 8 steps:</p>
          <div class="flow">
            <span class="node">1. Clone<br><small>(once)</small></span><span class="arr">→</span>
            <span class="node">2. Branch</span><span class="arr">→</span>
            <span class="node">3. Edit</span><span class="arr">→</span>
            <span class="node">4. Add</span><span class="arr">→</span>
            <span class="node">5. Commit</span><span class="arr">→</span>
            <span class="node">6. Push</span><span class="arr">→</span>
            <span class="node">7. Merge Request</span><span class="arr">→</span>
            <span class="node alt">8. Merge ✓</span>
          </div>
          <p>In this module we'll walk through a real scenario: <strong>the install guide references an outdated command, and you're fixing it.</strong></p>
          <div class="tip">Steps 2–8 repeat for every change. Step 1 happens only when you join a project.</div>`
      },
      {
        title: "Step 1 — Clone the repo (one time)",
        html:`

          <p>Copy the GitLab repo URL (the blue <strong>Code</strong> button), then clone:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — ~/work</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git clone git@gitlab.com:acme/product-docs.git</span>
<span class="out">Cloning into 'product-docs'...
remote: Enumerating objects: 482, done.
Receiving objects: 100% (482/482), 2.1 MiB | 4.2 MiB/s, done.</span>

<span class="p">$</span> <span class="cmd">cd product-docs</span></pre>
          </div>
          <p>You now have the full project — every file <em>and</em> its entire history — on your laptop.</p>
          <div class="note">Starting a new work session days later? Run <code>git pull</code> first to sync with teammates' changes.</div>`
      },
      {
        title: "Step 2 — Create a branch",
        html:`

          <p>Never edit <code>main</code> directly. Create a branch named after your change:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git switch -c docs/update-install-command</span>
<span class="out">Switched to a new branch</span> <span class="branch">'docs/update-install-command'</span></pre>
          </div>
          <p>Good branch names are short, lowercase, hyphenated, and say what the change is:</p>
          <ul>
            <li><strong>Good:</strong> <code>docs/update-install-command</code></li>
            <li><strong>Good:</strong> <code>docs/fix-faq-typos</code></li>
            <li><strong>Avoid:</strong> <code>my-changes</code>, <code>test2</code>, <code>priya-branch</code></li>
          </ul>`
      },
      {
        title: "Step 3 — Make your edit",
        html:`

          <p>Open the file in VS Code and fix the outdated command — normal writing, just in Markdown:</p>
          <div class="editor">
            <div class="editor-bar"><span class="editor-tab">docs/install.md</span></div>
            <pre class="editor-body"><span class="md-h">## Install the CLI</span>

Run the following command:

<span class="md-sym">\`\`\`bash</span>
pip install example-cli<span class="md-sym">==2.0</span>
<span class="md-sym">\`\`\`</span></pre>
          </div>
          <p>Want to see how it renders? Keep <code>mkdocs serve</code> running in a second terminal and check <code>localhost:8000</code> — your live preview, remember?</p>`
      },
      {
        title: "Step 4 — Review what changed, then stage it",
        html:`

          <p>Before committing, see your own diff — like proofreading your Track Changes:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git diff</span></pre>
          </div>
          <div class="diff">
            <div class="d-head">docs/install.md</div>
            <div class="ctx">  Run the following command:</div>
            <div class="del">- pip install example-cli</div>
            <div class="add">+ pip install example-cli==2.0</div>
          </div>
          <p>Happy with it? Stage the file:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git add docs/install.md</span></pre>
          </div>`
      },
      {
        title: "Step 5 — Commit with a clear message",
        html:`

          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git commit -m "Pin CLI install command to version 2.0"</span>
<span class="out">[docs/update-install-command <span class="hl">4e2a91c</span>] Pin CLI install command to version 2.0
 1 file changed, 1 insertion(+), 1 deletion(-)</span></pre>
          </div>
          <p>Commit message rules of thumb:</p>
          <ul>
            <li>Imperative mood: "<em>Fix</em> broken link", not "Fixed" or "Fixing".</li>
            <li>Say <strong>what and why</strong>, under ~70 characters.</li>
            <li><strong>Good:</strong> <code>Add proxy settings to the install guide</code></li>
            <li><strong>Avoid:</strong> <code>updates</code>, <code>wip</code>, <code>final changes</code></li>
          </ul>
          <div class="tip">Future-you (and reviewers) read these messages to understand the history. Write them like a writer.</div>`
      },
      {
        title: "Step 6 — Push your branch",
        html:`

          <p>Upload your branch to GitLab so others can see it:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git push -u origin docs/update-install-command</span>
<span class="out">Enumerating objects: 7, done.
To gitlab.com:acme/product-docs.git
 * [new branch]  docs/update-install-command -> docs/update-install-command</span>

<span class="out">remote:
remote: To create a merge request for docs/update-install-command, visit:
remote:   <span class="hl">https://gitlab.com/acme/product-docs/-/merge_requests/new?...</span>
remote:</span></pre>
          </div>
          <p>Notice GitLab's reply: it hands you a link to create a merge request. Convenient! (<code>-u</code> is only needed on the first push of a branch.)</p>`
      },
      {
        title: "Step 7 — Open the Merge Request",
        html:`

          <p>A <strong>merge request (MR)</strong> says: "please review my branch and merge it into main". On GitHub the same thing is called a <em>pull request</em>.</p>
          <div class="browser">
            <div class="browser-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="url">gitlab.com/acme/product-docs/-/merge_requests/new</span></div>
            <div class="browser-body">
              <p class="ui-title">New merge request</p>
              <div class="ui-row"><span class="chip">docs/update-install-command</span> <span>→</span> <span class="chip gray">main</span></div>
              <div class="ui-row"><strong>Title:</strong>&nbsp;Pin CLI install command to version 2.0</div>
              <div class="ui-row"><strong>Description:</strong>&nbsp;The install guide showed an unpinned command that breaks on v1.x. Pinned to 2.0 per the release notes.</div>
              <div class="ui-row"><strong>Reviewer:</strong>&nbsp;<span class="chip gray">@sam (docs lead)</span></div>
              <div class="ui-row"><span class="ui-btn">Create merge request</span></div>
            </div>
          </div>
          <p>Write the description for the reviewer: what changed, why, and anything they should double-check.</p>`
      },
      {
        title: "Step 8 — The review cycle",
        html:`

          <p>Reviewers comment on exact lines — Track Changes, but threaded and public to the team:</p>
          <div class="browser">
            <div class="browser-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="url">gitlab.com/acme/product-docs/-/merge_requests/142</span></div>
            <div class="browser-body">
              <div class="ui-comment"><span class="who">Sam · docs/install.md, line 12</span><br>Can we also mention Python 3.10 is required for v2.0?</div>
              <div class="ui-comment"><span class="who">You</span><br>Good catch — added a prerequisites note.</div>
            </div>
          </div>
          <p>To update the MR, you <strong>don't</strong> start over. Just edit, commit, push again on the same branch:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git add docs/install.md</span>
<span class="p">$</span> <span class="cmd">git commit -m "Note Python 3.10 requirement"</span>
<span class="p">$</span> <span class="cmd">git push</span></pre>
          </div>
          <p>The new commit appears in the MR automatically.</p>`
      },
      {
        title: "Merged!",
        html:`

          <p>Once the reviewer approves and the pipeline is green, anyone with permission clicks <strong>Merge</strong>:</p>
          <div class="browser">
            <div class="browser-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="url">gitlab.com/acme/product-docs/-/merge_requests/142</span></div>
            <div class="browser-body">
              <p class="ui-title">Pin CLI install command to version 2.0</p>
              <div class="ui-row"><span class="chip green">✓ Approved by Sam</span> <span class="chip green">✓ Pipeline passed</span></div>
              <div class="ui-row"><span class="ui-btn green">Merge</span> <span class="ui-btn ghost">Delete source branch</span></div>
            </div>
          </div>
          <p>Your commits are now part of <code>main</code>. Tidy up locally and get ready for the next change:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">zsh — product-docs</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git switch main</span>
<span class="p">$</span> <span class="cmd">git pull</span></pre>
          </div>`
      },
      {
        title: "Quick check",
        quiz: {
          question: "A reviewer requests changes on your open MR. What do you do?",
          options: [
            "Close the MR and open a brand-new one with the fix",
            "Edit the files, commit, and push to the same branch — the MR updates itself",
            "Email the reviewer a corrected Word document"
          ],
          answer: 1,
          explain: "An MR tracks a branch. Any new commit pushed to that branch appears in the MR automatically."
        }
      },
      {
        title: "Quick check (one more)",
        quiz: {
          question: "What's the correct order of commands after editing a file?",
          options: [
            "git push → git commit → git add",
            "git commit → git add → git push",
            "git add → git commit → git push"
          ],
          answer: 2,
          explain: "Stage first (add), snapshot second (commit), upload third (push)."
        }
      },
      {
        title: "Module 2 recap — pocket cheat sheet",
        html:`

          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">the whole workflow</span></div>
            <pre class="term-body"><span class="out"># once per project</span>
<span class="p">$</span> git clone &lt;url&gt;

<span class="out"># every change</span>
<span class="p">$</span> git pull                          <span class="out"># start fresh</span>
<span class="p">$</span> git switch -c docs/my-change     <span class="out"># branch</span>
<span class="out">  …edit files, preview with mkdocs serve…</span>
<span class="p">$</span> git add &lt;files&gt;                  <span class="out"># stage</span>
<span class="p">$</span> git commit -m "Clear message"    <span class="out"># snapshot</span>
<span class="p">$</span> git push -u origin docs/my-change
<span class="out">  …open MR on GitLab, respond to review, merge…</span>
<span class="p">$</span> git switch main && git pull      <span class="out"># reset for next time</span></pre>
          </div>
          <p class="lead">Final module: what happens <em>after</em> merge — how your words reach the product. →</p>`
      }
    ],

  /* ---- End-of-module assessment (scored quiz + assignment) ---- */
  assessment: {
    questions: [
      { q: "What is the correct order of the writer's loop?",
        options: ["branch → edit → push → add → commit → MR", "pull → branch → edit → add → commit → push → MR → merge", "MR → edit → commit → branch → push"],
        answer: 1, explain: "Sync first, branch, write, stage, snapshot, upload, request review, merge. Same loop every time." },
      { q: "A reviewer requests changes on your open MR. What do you do?",
        options: ["Close it and open a fresh MR with the fix", "Edit, commit, and push to the same branch — the MR updates itself", "Email the reviewer the corrected file"],
        answer: 1, explain: "The MR tracks your branch. Every new commit you push appears in it automatically." },
      { q: "Which is the best branch name for fixing FAQ typos?",
        options: ["my-changes-2", "docs/fix-faq-typos", "priyas-branch-final"],
        answer: 1, explain: "Short, lowercase, hyphenated, and descriptive of the change — not of the person or the attempt number." },
      { q: "Which commit message follows the conventions you learned?",
        options: ["\"updates\"", "\"Add proxy settings to the install guide\"", "\"fixed some stuff finally working\""],
        answer: 1, explain: "Imperative mood, says what and why, under ~70 characters. Write history like a writer." },
      { q: "Your MR was merged. What do you run locally before starting the next task?",
        options: ["git switch main, then git pull", "git clone the repo again", "Nothing — Git syncs automatically"],
        answer: 0, explain: "Return to main and pull the freshly merged state, so your next branch starts from the latest truth." }
    ],
    assignment: {
      title: "Assignment: your first real merge request",
      sub: "The graduation exercise — a tiny, real change through the whole pipeline.",
      tasks: [
        "Pick a genuinely small fix in your team's docs (a typo is perfect)",
        "Branch, fix, commit, and push it",
        "Open the MR with a clear title and a 1–2 sentence description",
        "Assign a reviewer and respond to at least one comment",
        "Get it merged — then celebrate appropriately"
      ]
    }
  }
});
