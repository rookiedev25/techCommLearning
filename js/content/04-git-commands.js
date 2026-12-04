/* =====================================================================
   MODULE 4: Git Commands, One by One
   ---------------------------------------------------------------------
   This file is self-contained: the module's cards AND its end-of-module
   assessment live here. Edit cards below; see CONTRIBUTING.md for the
   card format and the reusable HTML building blocks (term, browser,
   vsc, compare, flow, diff, quiz...).
===================================================================== */
Course.register({
    id: "git-commands",
    badge: "Module 4 · Commands",
    title: "Git Commands, One by One",
    description:
      "Every command you'll actually type, explained card by card — what it does, when to use it, and what the output means. Ends with your first-MR checklist.",
    minutes: 30,
    cards: [
      {
        title: "Ten commands cover everything",
        html:`

          <p class="lead">You met the concepts in Module 3. Now we go command by command — each card is one tool in your belt, in the order you'll reach for them.</p>
          <div class="flow">
            <span class="node">clone</span><span class="arr">→</span>
            <span class="node">pull</span><span class="arr">→</span>
            <span class="node">switch -c</span><span class="arr">→</span>
            <span class="node">status</span><span class="arr">→</span>
            <span class="node">diff</span><span class="arr">→</span>
            <span class="node">add</span><span class="arr">→</span>
            <span class="node">commit</span><span class="arr">→</span>
            <span class="node">push</span><span class="arr">→</span>
            <span class="node alt">log · restore</span>
          </div>
          <div class="tip">Don't memorize — flip through once, then keep this module open beside your terminal during your first real task. Repetition will do the rest.</div>`
      },
      {
        title: "git clone — get the project",
        html:`

          <p><strong>When:</strong> once, when you join a project.<br>
          <strong>What it does:</strong> copies the entire repository (files + full history) from GitLab onto your computer.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git clone git@gitlab.com:acme/product-docs.git</span>
<span class="out">Cloning into 'product-docs'...
Receiving objects: 100% (482/482), done.</span>
<span class="p">$</span> <span class="cmd">cd product-docs</span></pre>
          </div>
          <ul>
            <li>Get the URL from GitLab's blue <strong>Code</strong> button → <strong>Clone with SSH</strong>.</li>
            <li>Run it <em>in the folder where you keep projects</em> (e.g. <code>~/work</code>) — it creates a subfolder named after the repo.</li>
            <li><code>cd product-docs</code> steps into that folder. All later commands run from inside it.</li>
          </ul>`
      },
      {
        title: "git pull — sync down before you start",
        html:`

          <p><strong>When:</strong> at the start of every work session.<br>
          <strong>What it does:</strong> downloads teammates' commits so your copy matches the server.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git pull</span>
<span class="out">Updating c90e812..a3f9c21
 docs/faq.md | 14 ++++++++++----
 1 file changed, 10 insertions(+), 4 deletions(-)</span></pre>
          </div>
          <ul>
            <li>Output reads: which files changed and by how much. <code>Already up to date.</code> means nothing new — also fine.</li>
            <li>Starting work on stale files is the #1 cause of conflicts. <strong>Pull first, always.</strong></li>
          </ul>`
      },
      {
        title: "git switch — move between branches",
        html:`

          <p><strong>When:</strong> before starting any change.<br>
          <strong>What it does:</strong> creates and/or jumps to a branch.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="out"># create a NEW branch and move onto it (-c = create)</span>
<span class="p">$</span> <span class="cmd">git switch -c docs/fix-faq-typos</span>
<span class="out">Switched to a new branch</span> <span class="branch">'docs/fix-faq-typos'</span>

<span class="out"># jump to a branch that already exists (no -c)</span>
<span class="p">$</span> <span class="cmd">git switch main</span>

<span class="out"># list all branches; * marks where you are</span>
<span class="p">$</span> <span class="cmd">git branch</span>
<span class="out">* <span class="branch">docs/fix-faq-typos</span>
  main</span></pre>
          </div>
          <div class="note">Older tutorials say <code>git checkout</code> — it still works, but <code>switch</code> is the modern, clearer command.</div>`
      },
      {
        title: "git status — \"where am I, what changed?\"",
        html:`

          <p><strong>When:</strong> constantly. It's free, safe, and answers everything.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git status</span>
<span class="out">On branch</span> <span class="branch">docs/fix-faq-typos</span>     <span class="hl">← ① which branch</span>
<span class="out">Changes to be committed:</span>            <span class="hl">← ② staged (green in terminal)</span>
  <span class="out">modified:   docs/faq.md</span>
<span class="out">Changes not staged for commit:</span>      <span class="hl">← ③ edited, not yet staged (red)</span>
  <span class="out">modified:   docs/install.md</span>
<span class="out">Untracked files:</span>                    <span class="hl">← ④ new files Git doesn't know</span>
  <span class="out">docs/new-page.md</span></pre>
          </div>
          <p>In a real terminal, section ② is <strong class="c-green">green</strong> and ③/④ are <strong class="c-red">red</strong> — the same color language VS Code uses in the Explorer.</p>`
      },
      {
        title: "git diff — proofread your own changes",
        html:`

          <p><strong>When:</strong> before staging — review what you actually changed.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="out"># changes you've made but not staged</span>
<span class="p">$</span> <span class="cmd">git diff</span>

<span class="out"># changes you've already staged (about to be committed)</span>
<span class="p">$</span> <span class="cmd">git diff --staged</span></pre>
          </div>
          <div class="diff">
            <div class="d-head">docs/faq.md</div>
            <div class="ctx">  ## How do I reset my password?</div>
            <div class="del">- Click the "Fogot password" link.</div>
            <div class="add">+ Click the "Forgot password" link.</div>
          </div>
          <p>Lines starting with <strong>−</strong> (red) are removed; <strong>+</strong> (green) are added. Press <code>q</code> to exit the diff viewer if it fills the screen.</p>
          <div class="tip">Prefer pictures? Clicking a file in VS Code's Source Control view shows this same diff side by side.</div>`
      },
      {
        title: "git add — choose what goes in the snapshot",
        html:`

          <p><strong>When:</strong> after editing, before committing.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="out"># stage one file (precise — recommended while learning)</span>
<span class="p">$</span> <span class="cmd">git add docs/faq.md</span>

<span class="out"># stage several</span>
<span class="p">$</span> <span class="cmd">git add docs/faq.md docs/install.md</span>

<span class="out"># stage everything you changed (handy, but review git status first!)</span>
<span class="p">$</span> <span class="cmd">git add -A</span></pre>
          </div>
          <p>Staged by mistake? Un-stage without losing the edit:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git restore --staged docs/faq.md</span></pre>
          </div>`
      },
      {
        title: "git commit — seal the snapshot",
        html:`

          <p><strong>When:</strong> once your staged changes form one complete, logical step.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git commit -m "Fix typos in password-reset FAQ"</span>
<span class="out">[docs/fix-faq-typos <span class="hl">7d3f8a2</span>] Fix typos in password-reset FAQ
 1 file changed, 2 insertions(+), 2 deletions(-)</span></pre>
          </div>
          <ul>
            <li><code>-m</code> supplies the message right there. Forget it, and Git opens an editor instead (VS Code, thanks to your Module 0 setup).</li>
            <li>Typo in the message you <em>just</em> made? <code>git commit --amend -m "Better message"</code> rewrites it (only safe before pushing).</li>
          </ul>`
      },
      {
        title: "git push — publish your commits",
        html:`

          <p><strong>When:</strong> after committing — share your work and back it up.</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="out"># first push of a new branch: tell GitLab the branch exists</span>
<span class="p">$</span> <span class="cmd">git push -u origin docs/fix-faq-typos</span>

<span class="out"># every push after that, from the same branch: just</span>
<span class="p">$</span> <span class="cmd">git push</span></pre>
          </div>
          <ul>
            <li><code>origin</code> is simply Git's nickname for "the GitLab server you cloned from".</li>
            <li><code>-u</code> links your local branch to the remote one — needed <strong>once per branch</strong>.</li>
            <li>Rejected with "fetch first"? Someone pushed before you: run <code>git pull</code>, then push again.</li>
          </ul>`
      },
      {
        title: "git log & git restore — history and undo",
        html:`

          <p>Two safety nets for when you need to look back or step back:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="out"># readable one-line history (q to quit)</span>
<span class="p">$</span> <span class="cmd">git log --oneline</span>
<span class="out"><span class="hl">7d3f8a2</span> Fix typos in password-reset FAQ
<span class="hl">a3f9c21</span> Add troubleshooting section</span>

<span class="out"># throw away your UNcommitted edits to one file — careful, no undo!</span>
<span class="p">$</span> <span class="cmd">git restore docs/faq.md</span></pre>
          </div>
          <div class="note"><code>git restore &lt;file&gt;</code> permanently discards uncommitted edits to that file. Run <code>git diff</code> first so you know what you're deleting.</div>`
      },
      {
        title: "Quick check",
        quiz: {
          question: "You staged docs/faq.md by accident and want to un-stage it, keeping your edits. Which command?",
          options: [
            "git restore docs/faq.md",
            "git restore --staged docs/faq.md",
            "git commit --amend"
          ],
          answer: 1,
          explain: "restore --staged only un-stages; your edits stay. Plain restore (no flag) would delete the edits themselves."
        }
      },
      {
        title: "Quick check (one more)",
        quiz: {
          question: "What does the -u in \"git push -u origin my-branch\" do?",
          options: [
            "Uploads faster using compression",
            "Links your local branch to the remote one, so future pushes are just \"git push\"",
            "Undoes the previous push"
          ],
          answer: 1,
          explain: "-u (set-upstream) is a one-time handshake per branch. After it, plain git push knows where to go."
        }
      },
      {
        title: "Your first Merge Request — the checklist",
        html:`

          <p class="lead">You now know every command in this sequence. Print this card mentally — it's your first real task:</p>
          <ol>
            <li><code>git pull</code> — start fresh on <code>main</code></li>
            <li><code>git switch -c docs/my-first-fix</code> — your own branch</li>
            <li>Edit one small thing (a typo is perfect) in VS Code</li>
            <li><code>git status</code> → <code>git diff</code> — confirm the change is what you think</li>
            <li><code>git add &lt;file&gt;</code> → <code>git commit -m "…"</code></li>
            <li><code>git push -u origin docs/my-first-fix</code></li>
            <li>Click the MR link GitLab prints → fill title & description → <strong>Create merge request</strong></li>
          </ol>
          <p>The next module walks through exactly this journey with full screenshots of every step. →</p>`
      }
    ],

  /* ---- End-of-module assessment (scored quiz + assignment) ---- */
  assessment: {
    questions: [
      { q: "Which command creates a new branch AND moves you onto it?",
        options: ["git branch --new docs/fix", "git switch -c docs/fix", "git clone docs/fix"],
        answer: 1, explain: "switch -c = create and switch in one step. Without -c, switch only moves between existing branches." },
      { q: "You staged a file by mistake. Which command un-stages it but keeps your edits?",
        options: ["git restore docs/faq.md", "git restore --staged docs/faq.md", "git commit --amend"],
        answer: 1, explain: "--staged only pulls it back out of the envelope. Plain restore would throw away the edits themselves." },
      { q: "Why does the first push of a new branch need -u (as in git push -u origin my-branch)?",
        options: ["It encrypts the upload", "It links your local branch to the remote one, so later pushes are just git push", "It creates the merge request automatically"],
        answer: 1, explain: "-u is a one-time handshake per branch. After it, Git knows where that branch lives on the server." },
      { q: "Which command shows the edits you've made but not yet staged?",
        options: ["git diff", "git log", "git show --new"],
        answer: 0, explain: "git diff is your self-proofread before staging; git diff --staged reviews what's about to be committed." },
      { q: "What does git restore docs/faq.md do — and what's the risk?",
        options: ["Restores a deleted branch; no risk", "Returns the file to the last committed version, permanently discarding uncommitted edits", "Downloads the newest version from GitLab"],
        answer: 1, explain: "It's the “throw away my changes” command. Run git diff first so you know exactly what you're deleting." }
    ],
    assignment: {
      title: "Assignment: run the full command loop",
      sub: "A dry run of your first MR — in a practice repo or a scratch branch.",
      tasks: [
        "git pull on main, then git switch -c docs/practice-loop",
        "Edit one file, then review it with git status and git diff",
        "Stage and commit with a clear, imperative message",
        "Push with git push -u origin docs/practice-loop",
        "Find the merge-request link GitLab prints in the push output"
      ]
    }
  }
});
