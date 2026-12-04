/* =====================================================================
   MODULE 0: Set Up Your Toolkit: VS Code & Git
   ---------------------------------------------------------------------
   This file is self-contained: the module's cards AND its end-of-module
   assessment live here. Edit cards below; see CONTRIBUTING.md for the
   card format and the reusable HTML building blocks (term, browser,
   vsc, compare, flow, diff, quiz...).
===================================================================== */
Course.register({
    id: "setup",
    badge: "Module 0 · Setup",
    title: "Set Up Your Toolkit: VS Code & Git",
    description:
      "Step-by-step installation for macOS and Windows: VS Code, Git, your identity, and connecting securely to GitLab. One-time setup, done right.",
    minutes: 30,
    cards: [
      {
        title: "What we're installing (and why)",
        html:`

          <p class="lead">Two tools replace your old writing environment. You install them <strong>once</strong> — this module walks through every step.</p>
          <table>
            <tr><th>Tool</th><th>Replaces</th><th>What it does</th></tr>
            <tr><td><strong>VS Code</strong><br><small>(Visual Studio Code)</small></td><td>Microsoft Word</td><td>A free text editor where you'll write Markdown. Light, fast, and made for plain text.</td></tr>
            <tr><td><strong>Git</strong></td><td>Track Changes +<br>"Save As v2"</td><td>The version control program. It runs in the background; you talk to it through short commands.</td></tr>
          </table>
          <div class="tip">Both are free, both run on macOS and Windows. Follow only the cards for <em>your</em> operating system — the others are safe to skip.</div>`
      },
      {
        title: "Install VS Code — macOS",
        html:`

          <p>Four steps, about two minutes:</p>
          <ol>
            <li>In your web browser, go to <strong>code.visualstudio.com</strong>.</li>
            <li>Click the big blue <strong>Download for macOS</strong> button.</li>
            <li>Open your <strong>Downloads</strong> folder and double-click the downloaded <code>.zip</code> file. A file called <strong>Visual Studio Code.app</strong> appears.</li>
            <li>Drag <strong>Visual Studio Code.app</strong> into your <strong>Applications</strong> folder.</li>
          </ol>
          <p>To open it: press <code>Cmd + Space</code>, type "code", press <code>Return</code>.</p>
          <div class="note">First launch shows "downloaded from the Internet" — click <strong>Open</strong>. That's macOS being cautious, not an error.</div>`
      },
      {
        title: "Install VS Code — Windows",
        html:`

          <p>Also four steps:</p>
          <ol>
            <li>Go to <strong>code.visualstudio.com</strong> and click <strong>Download for Windows</strong>.</li>
            <li>Run the downloaded installer (<code>VSCodeUserSetup-…exe</code>).</li>
            <li>Click <strong>Next</strong> through the wizard — the defaults are fine.</li>
            <li>On the "Additional Tasks" screen, tick <strong>"Add to PATH"</strong> (usually pre-ticked) and, optionally, <strong>"Open with Code"</strong> for right-click convenience.</li>
          </ol>
          <p>When the wizard finishes, VS Code opens automatically. You'll also find it in the Start menu.</p>
          <div class="tip">"Add to PATH" lets you later type <code>code .</code> in a terminal to open the current folder — a trick you'll use often.</div>`
      },
      {
        title: "Install Git — macOS",
        html:`

          <p>Git may already be there. Open the <strong>Terminal</strong> app (press <code>Cmd + Space</code>, type "terminal") and check:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git --version</span>
<span class="out">git version 2.44.0</span></pre>
          </div>
          <p>See a version number? <strong>You're done — skip ahead.</strong></p>
          <p>If instead macOS pops up a dialog saying command line developer tools are required, click <strong>Install</strong> and wait a few minutes. Then run <code>git --version</code> again.</p>`
      },
      {
        title: "Install Git — Windows",
        html:`

          <ol>
            <li>Go to <strong>git-scm.com</strong> and click <strong>Download for Windows</strong>.</li>
            <li>Run the installer. It asks <em>many</em> questions — <strong>accepting every default is perfectly fine</strong>. Keep clicking <strong>Next</strong>.</li>
            <li>One default worth noticing: the default editor. If offered, choose <strong>"Use Visual Studio Code as Git's default editor"</strong>.</li>
          </ol>
          <p>Afterwards, verify it worked. Open VS Code, then open its built-in terminal with <code>Ctrl + \`</code> (the key above Tab) and type:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal — VS Code</span></div>
            <pre class="term-body"><span class="p">></span> <span class="cmd">git --version</span>
<span class="out">git version 2.44.0.windows.1</span></pre>
          </div>`
      },
      {
        title: "Tell Git who you are",
        html:`

          <p>Every snapshot you save is signed with a name and email — that's how "who changed what" works. Set yours once (both operating systems, same commands):</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git config --global user.name "Priya Sharma"</span>
<span class="p">$</span> <span class="cmd">git config --global user.email "priya.sharma@acme.com"</span></pre>
          </div>
          <ul>
            <li>Use your <strong>work email</strong> — the same one as your GitLab account.</li>
            <li><code>--global</code> means "for everything on this computer" — you never repeat this.</li>
          </ul>
          <p>Check what you saved at any time:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">git config --global --list</span>
<span class="out">user.name=Priya Sharma
user.email=priya.sharma@acme.com</span></pre>
          </div>`
      },
      {
        title: "Two helpful one-time settings",
        html:`

          <p>Optional, but they smooth out your first weeks:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="out"># New repositories start on a branch called "main"</span>
<span class="p">$</span> <span class="cmd">git config --global init.defaultBranch main</span>

<span class="out"># When Git needs a text editor, open VS Code (not a scary terminal editor)</span>
<span class="p">$</span> <span class="cmd">git config --global core.editor "code --wait"</span></pre>
          </div>
          <div class="tip">That second one matters: without it, Git sometimes drops you into an editor called <em>vim</em>, which has confused beginners for 30 years. (If it ever happens: type <code>:q</code> then press Enter to escape.)</div>`
      },
      {
        title: "Connect securely to GitLab — make an SSH key",
        html:`

          <p>GitLab needs to know it's really you when you push. The standard way is an <strong>SSH key</strong> — a digital ID card your computer shows automatically, so you never type a password.</p>
          <p>Generate one (press <code>Enter</code> at every question to accept defaults):</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">ssh-keygen -t ed25519 -C "priya.sharma@acme.com"</span>
<span class="out">Generating public/private ed25519 key pair.
Enter file in which to save the key (/Users/priya/.ssh/id_ed25519): <span class="hl">⏎</span>
Enter passphrase (empty for no passphrase): <span class="hl">⏎</span>
Your identification has been saved in /Users/priya/.ssh/id_ed25519</span></pre>
          </div>
          <p>This creates <strong>two</strong> files: a <em>private</em> key (stays secret on your computer, forever) and a <em>public</em> key (safe to share — we'll give it to GitLab next).</p>`
      },
      {
        title: "Add the key to GitLab",
        html:`

          <p>Copy your <strong>public</strong> key to the clipboard:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="out"># macOS</span>
<span class="p">$</span> <span class="cmd">pbcopy < ~/.ssh/id_ed25519.pub</span>

<span class="out"># Windows (Git Bash)</span>
<span class="p">$</span> <span class="cmd">clip < ~/.ssh/id_ed25519.pub</span></pre>
          </div>
          <p>Then in GitLab: click your <strong>avatar → Edit profile → SSH Keys → Add new key</strong>, and paste:</p>
          <div class="browser">
            <div class="browser-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="url">gitlab.com/-/user_settings/ssh_keys</span></div>
            <div class="browser-body">
              <p class="ui-title">Add an SSH key</p>
              <div class="ui-row"><strong>Key:</strong>&nbsp;<span class="chip">ssh-ed25519 AAAAC3Nz…5QGmXs priya.sharma@acme.com</span></div>
              <div class="ui-row"><strong>Title:</strong>&nbsp;Priya's MacBook</div>
              <div class="ui-row"><span class="ui-btn">Add key</span></div>
            </div>
          </div>
          <div class="note">The file ends in <code>.pub</code> — that's the public one. Never share the file <em>without</em> <code>.pub</code>.</div>`
      },
      {
        title: "Test the connection",
        html:`

          <p>One command confirms everything is wired up:</p>
          <div class="term">
            <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">Terminal</span></div>
            <pre class="term-body"><span class="p">$</span> <span class="cmd">ssh -T git@gitlab.com</span>
<span class="out">The authenticity of host 'gitlab.com' can't be established.
Are you sure you want to continue connecting (yes/no)? <span class="hl">yes</span></span>
<span class="out">Welcome to GitLab, <span class="hl">@priya</span>!</span></pre>
          </div>
          <ul>
            <li>The "authenticity" question appears <strong>only the first time</strong> — type <code>yes</code>.</li>
            <li>"<strong>Welcome to GitLab, @you!</strong>" means you're fully set up.</li>
          </ul>
          <div class="note">Got <code>Permission denied (publickey)</code> instead? The key wasn't added to GitLab correctly — redo the previous card, and see the <a href="#/help">Troubleshooting area</a>.</div>`
      },
      {
        title: "Quick check",
        quiz: {
          question: "Which file do you paste into GitLab's SSH Keys page?",
          options: [
            "id_ed25519 — the private key",
            "id_ed25519.pub — the public key",
            "Both files, to be safe"
          ],
          answer: 1,
          explain: "Only the .pub (public) key ever leaves your computer. The private key stays secret on your machine."
        }
      },
      {
        title: "Setup complete — your checklist",
        html:`

          <p class="lead">You only ever do this module once. Confirm each line:</p>
          <ul>
            <li>VS Code opens from Launchpad / Start menu</li>
            <li><code>git --version</code> prints a version number</li>
            <li><code>git config --global --list</code> shows your name and work email</li>
            <li><code>ssh -T git@gitlab.com</code> says <em>Welcome to GitLab!</em></li>
          </ul>
          <p>Next: a guided tour of VS Code, focused on the parts a writer actually uses. →</p>`
      }
    ],

  /* ---- End-of-module assessment (scored quiz + assignment) ---- */
  assessment: {
    questions: [
      { q: "Which command confirms Git is installed correctly?",
        options: ["git --version", "git install --check", "verify git"],
        answer: 0, explain: "git --version prints the installed version — if you see a number, Git is ready." },
      { q: "What does git config --global user.email do?",
        options: ["Creates a GitLab account with that email", "Sets the identity that signs every commit you make on this computer", "Sends a verification email"],
        answer: 1, explain: "Name and email are stamped onto each commit so the team knows who changed what." },
      { q: "Which file do you paste into GitLab's SSH Keys page?",
        options: ["id_ed25519 (the private key)", "id_ed25519.pub (the public key)", "Both files"],
        answer: 1, explain: "Only the .pub public key is shared. The private key never leaves your machine." },
      { q: "What does the message “Welcome to GitLab, @you!” confirm?",
        options: ["Your GitLab password was reset", "Your SSH key authentication works — you can clone and push", "A merge request was approved"],
        answer: 1, explain: "ssh -T git@gitlab.com tests the secure connection; that greeting means setup succeeded." },
      { q: "Why set git config --global core.editor \"code --wait\"?",
        options: ["It makes Git commands run faster", "So Git opens VS Code instead of the terminal editor vim when it needs text from you", "It is required before you can commit"],
        answer: 1, explain: "Without it, Git may drop you into vim — a classic beginner trap. This setting keeps you in familiar territory." }
    ],
    assignment: {
      title: "Assignment: prove your toolkit works",
      sub: "Do these on your real machine, then tick them off. This checklist is saved in your browser.",
      tasks: [
        "Open VS Code from Launchpad / the Start menu",
        "Run git --version in a terminal and see a version number",
        "Run git config --global --list and confirm your name + work email",
        "Generate an SSH key and add the .pub file to GitLab",
        "Run ssh -T git@gitlab.com and get the “Welcome to GitLab” greeting"
      ]
    }
  }
});
