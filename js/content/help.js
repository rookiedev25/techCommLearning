/* =====================================================================
   TROUBLESHOOTING & GLOSSARY — rendered at #/help
   ---------------------------------------------------------------------
   Each section: { category, items: [{ q, a }] }. "a" is HTML.
   Add new questions to the right category; see CONTRIBUTING.md.
===================================================================== */
Course.registerHelp([
  {
    category: "Git problems",
    items: [
      {
        q: "I'm on the wrong branch — how do I move?",
        a: `<p>Check where you are with <code>git status</code> (first line). Move with <code>git switch branch-name</code>.</p>
            <p>If you already made edits, Git usually carries them with you. If it refuses, commit the edits first — or ask a teammate before forcing anything.</p>`
      },
      {
        q: "I accidentally made commits on main instead of a branch",
        a: `<p>Easy fix if you haven't pushed: create a branch <em>right where you are</em> — it takes your commits with it:</p>
            <p><code>git switch -c docs/my-change</code></p>
            <p>Your commits now live on the new branch, and you can push and open an MR as usual. If you already pushed to main, tell your team — don't try to fix pushed history alone.</p>`
      },
      {
        q: "Git says \"merge conflict\" — what now?",
        a: `<p>You and a teammate edited the same lines. Git marks the disputed spot in the file like this:</p>
            <p><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> …your version… <code>=======</code> …their version… <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code></p>
            <p>Open the file in VS Code — it highlights the conflict and offers buttons: <strong>Accept Current / Accept Incoming / Accept Both</strong>. Choose, delete any leftover marker lines, save, then <code>git add</code> the file and <code>git commit</code>.</p>
            <p>Not sure which version is right? That's an editorial question, not a Git one — ask the other author.</p>`
      },
      {
        q: "git push was rejected (\"fetch first\" / \"non-fast-forward\")",
        a: `<p>Someone pushed to the same branch before you. Download their commits first, then push again:</p>
            <p><code>git pull</code> then <code>git push</code></p>`
      },
      {
        q: "\"Permission denied (publickey)\" when cloning or pushing",
        a: `<p>GitLab doesn't recognize your computer. Usually your SSH key is missing or wasn't added:</p>
            <p>1. Does <code>ls ~/.ssh/id_ed25519.pub</code> find a file? If not, create a key (Module 0, card 8).</p>
            <p>2. Is the key added in GitLab under <strong>avatar → Edit profile → SSH Keys</strong>? Paste the <code>.pub</code> file's contents.</p>
            <p>3. Test with <code>ssh -T git@gitlab.com</code> — you want "Welcome to GitLab!".</p>`
      },
      {
        q: "\"fatal: not a git repository\"",
        a: `<p>You ran a Git command outside the project folder. Move into it first:</p>
            <p><code>cd ~/work/product-docs</code> (adjust the path), then retry. In VS Code's integrated terminal this rarely happens — it opens inside the project automatically.</p>`
      },
      {
        q: "I want to throw away my edits to a file",
        a: `<p><code>git restore docs/page.md</code> returns the file to the last committed version.</p>
            <p><strong>Warning:</strong> this permanently deletes your uncommitted edits to that file. Run <code>git diff</code> first to see what you're discarding.</p>`
      },
      {
        q: "I wrote the wrong commit message",
        a: `<p>If you haven't pushed yet: <code>git commit --amend -m "Better message"</code>.</p>
            <p>If you already pushed, leave it — a clumsy message is harmless, and rewriting pushed history causes real problems.</p>`
      },
      {
        q: "Git opened a strange editor in the terminal and I'm stuck",
        a: `<p>That's <em>vim</em>. To escape: press <code>Esc</code>, type <code>:q!</code>, press <code>Enter</code>.</p>
            <p>To make Git use VS Code instead, run once: <code>git config --global core.editor "code --wait"</code></p>`
      },
      {
        q: "My teammate's changes aren't showing up on my computer",
        a: `<p>Git never syncs by itself. Run <code>git pull</code> to download the latest commits for your current branch.</p>`
      }
    ]
  },
  {
    category: "GitLab & merge requests",
    items: [
      {
        q: "Where do I create a merge request?",
        a: `<p>Easiest: right after <code>git push</code>, GitLab prints a link in your terminal — click it (Cmd/Ctrl-click in VS Code).</p>
            <p>Otherwise: in GitLab, go to your project → <strong>Code → Merge requests → New merge request</strong>, pick your branch as source and <code>main</code> as target.</p>`
      },
      {
        q: "What's the difference between a merge request and a pull request?",
        a: `<p>Nothing — same concept, different vendor vocabulary. GitLab says <strong>merge request (MR)</strong>; GitHub and Bitbucket say <strong>pull request (PR)</strong>.</p>`
      },
      {
        q: "A reviewer asked for changes. Do I open a new MR?",
        a: `<p>No! The MR follows your <em>branch</em>. Edit the files, <code>git add</code>, <code>git commit</code>, <code>git push</code> — the new commit appears in the same MR automatically, and the reviewer is notified.</p>`
      },
      {
        q: "My MR says \"pipeline failed\" — am I in trouble?",
        a: `<p>Not at all — the safety net caught something before readers could see it. Click the red ✕ to open the failed job and read the last lines of the log; they name the file and problem (broken link, missing image, nav error).</p>
            <p>Fix it locally, commit, push — the pipeline reruns on its own.</p>`
      },
      {
        q: "The MR can't merge: \"the source branch has conflicts\"",
        a: `<p>main moved ahead while your MR was open, and it touches the same lines. Update your branch:</p>
            <p><code>git switch main</code> → <code>git pull</code> → <code>git switch your-branch</code> → <code>git merge main</code></p>
            <p>Resolve any conflicts (see Git problems above), commit, push. The MR becomes mergeable.</p>`
      },
      {
        q: "What does \"Draft:\" in an MR title do?",
        a: `<p>It marks the MR as work-in-progress: reviewers can look, but the Merge button is disabled. Great for early feedback. Remove the <code>Draft:</code> prefix (button provided) when you're ready.</p>`
      },
      {
        q: "Who should I add as a reviewer?",
        a: `<p>Team convention beats any rule, but typically: a fellow writer (or docs lead) for language and structure, plus a subject-matter expert if the change is technical. When in doubt, ask in your team channel — it's a normal question.</p>`
      }
    ]
  },
  {
    category: "Repositories & files",
    items: [
      {
        q: "Where is the repository on my computer?",
        a: `<p>It's a normal folder, exactly where you ran <code>git clone</code> — e.g. <code>~/work/product-docs</code>. Browse it with Finder / File Explorer like any folder. The hidden <code>.git</code> subfolder inside is the history database: never edit or delete it.</p>`
      },
      {
        q: "Can I rename or move a Markdown file?",
        a: `<p>Yes — rename/move it in VS Code's Explorer, then commit. Git records it as a rename.</p>
            <p><strong>But:</strong> the page's URL changes, which can break links from other pages and from the product's Help buttons. Search the repo for the old filename, update links, and mention the rename in your MR description.</p>`
      },
      {
        q: "What is the .gitignore file?",
        a: `<p>A list of files Git should pretend not to see — build output (<code>site/</code>), editor settings, OS junk like <code>.DS_Store</code>. If a file never shows up in <code>git status</code>, it's probably ignored on purpose.</p>`
      },
      {
        q: "What is \"origin\"?",
        a: `<p>Just Git's default nickname for the server copy you cloned from. <code>git push origin my-branch</code> means "send my-branch to the GitLab server". You almost never need to think about it.</p>`
      },
      {
        q: "Some projects have \"master\" instead of \"main\"",
        a: `<p>Same role, older name. <code>main</code> has been the default since ~2020; older repos may still use <code>master</code>. Check with <code>git branch</code> and use whichever your project has.</p>`
      },
      {
        q: "Is it safe to delete my local folder and clone again?",
        a: `<p>If everything you care about is committed <em>and pushed</em> — yes, that's a legitimate reset button. Check first: <code>git status</code> should say "nothing to commit", and <code>git log origin/your-branch..your-branch</code> should list nothing (no unpushed commits).</p>`
      }
    ]
  },
  {
    category: "Jargon decoder",
    items: [
      { q: "Repository (repo)", a: `<p>A project folder whose entire history Git tracks. Lives on your laptop (local) and on GitLab (remote).</p>` },
      { q: "Commit", a: `<p>A saved snapshot of the project with a message, an author, and a timestamp. The building block of history.</p>` },
      { q: "Branch", a: `<p>An independent line of work — your private draft space. <code>main</code> is the shared, always-publishable branch.</p>` },
      { q: "Merge", a: `<p>Combining one branch's commits into another, typically your branch into <code>main</code> via a merge request.</p>` },
      { q: "Clone / Push / Pull", a: `<p><strong>Clone</strong>: copy a remote repo to your machine (once). <strong>Push</strong>: upload your commits. <strong>Pull</strong>: download teammates' commits.</p>` },
      { q: "Remote / origin", a: `<p>The server copy of the repo (on GitLab). <code>origin</code> is its default nickname.</p>` },
      { q: "Staging area / index", a: `<p>The "envelope" between editing and committing — <code>git add</code> puts changes in; <code>git commit</code> seals it.</p>` },
      { q: "HEAD", a: `<p>Git's name for "where you are right now" — usually the latest commit of your current branch. Seen in conflict markers and messages.</p>` },
      { q: "MR / PR", a: `<p>Merge request (GitLab) / pull request (GitHub): a request to review and merge your branch, with discussion attached.</p>` },
      { q: "CI/CD & pipeline", a: `<p>Automation that runs on every push/merge: checks your Markdown, builds the site, deploys it. A pipeline is one run of those stages.</p>` },
      { q: "Markdown (.md)", a: `<p>Plain-text formatting language: <code>#</code> for headings, <code>**bold**</code>, <code>[links](url)</code>. What you write docs in.</p>` },
      { q: "MkDocs", a: `<p>A static site generator: reads a folder of Markdown + one <code>mkdocs.yml</code> config, outputs a complete docs website.</p>` },
      { q: "YAML (.yml)", a: `<p>A human-readable configuration format used by <code>mkdocs.yml</code> and pipeline files. Indentation-sensitive — spaces only, never tabs.</p>` },
      { q: "Static site", a: `<p>A website made of pre-built HTML files — no database, no server logic. Fast, cheap, and secure; ideal for docs.</p>` },
      { q: "Diff", a: `<p>A line-by-line comparison of two versions: <strong>−</strong> red lines removed, <strong>+</strong> green lines added.</p>` },
      { q: "Linter", a: `<p>An automated style checker. For docs: flags Markdown issues like skipped heading levels or broken link syntax.</p>` },
      { q: "Checkout / switch", a: `<p>Moving between branches. <code>switch</code> is the modern command; <code>checkout</code> is the older equivalent you'll see in blog posts.</p>` },
      { q: "Upstream", a: `<p>The remote branch your local branch is linked to (set once with <code>git push -u</code>). Lets plain <code>git push</code>/<code>pull</code> know where to go.</p>` },
      { q: "Tag / release", a: `<p>A permanent label on one commit, e.g. <code>v2.4.0</code> — used to mark what shipped, and to build versioned docs.</p>` }
    ]
  }
]);
