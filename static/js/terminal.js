/**
 * Interactive Developer CLI Terminal Emulator
 * For Adarsh Soni's Portfolio
 */

class InteractiveTerminal {
  constructor(containerId, inputId, outputId) {
    this.container = document.getElementById(containerId);
    this.input = document.getElementById(inputId);
    this.output = document.getElementById(outputId);
    this.history = [];
    this.historyIndex = -1;
    this.isMatrixRunning = false;

    if (!this.container || !this.input || !this.output) return;

    this.commands = {
      help: () => this.cmdHelp(),
      commands: () => this.cmdHelp(),
      whoami: () => this.cmdWhoami(),
      bio: () => this.cmdWhoami(),
      skills: () => this.cmdSkills(),
      tech: () => this.cmdSkills(),
      projects: () => this.cmdProjects(),
      experience: () => this.cmdExperience(),
      education: () => this.cmdEducation(),
      contact: () => this.cmdContact(),
      email: () => this.cmdEmail(),
      github: () => this.cmdGithub(),
      "cat resume.txt": () => this.cmdResume(),
      resume: () => this.cmdResume(),
      clear: () => this.cmdClear(),
      cls: () => this.cmdClear(),
      "sudo hire-adarsh": () => this.cmdHire(),
      hire: () => this.cmdHire(),
      "import this": () => this.cmdZen(),
      zen: () => this.cmdZen(),
      matrix: () => this.cmdMatrix(),
      date: () => `<span class="text-zinc-400">${new Date().toString()}</span>`,
      uptime: () =>
        `<span class="text-emerald-400">up 365+ days, load average: 0.05, 0.02, 0.00 (Ready for production)</span>`,
    };

    this.init();
  }

  init() {
    this.input.addEventListener("keydown", (e) => this.handleKeyDown(e));

    // Clicking anywhere in terminal focuses the input
    this.container.addEventListener("click", () => {
      this.input.focus();
    });

    // Initial greeting
    this.printWelcome();
  }

  printWelcome() {
    const welcome = `
<div class="space-y-1 mb-2 text-zinc-300">
  <div class="text-emerald-400 font-bold text-sm">AdarshOS v2.4.0 (x86_64-backend-linux)</div>
  <div class="text-xs text-zinc-400">Type <span class="text-cyan-400 font-semibold">help</span> to explore available commands or <span class="text-emerald-400 font-semibold">sudo hire-adarsh</span> to proceed.</div>
</div>`;
    this.appendOutput(welcome);
  }

  handleKeyDown(e) {
    if (e.key === "Enter") {
      const raw = this.input.value.trim();
      if (raw) {
        this.history.push(raw);
        this.historyIndex = this.history.length;
        this.executeCommand(raw);
      } else {
        this.appendOutput(
          `<div class="flex items-center space-x-2 text-zinc-500"><span class="text-emerald-400">guest@adarsh:~$</span> <span></span></div>`,
        );
      }
      this.input.value = "";
      this.scrollToBottom();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.input.value = this.history[this.historyIndex];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (this.historyIndex < this.history.length - 1) {
        this.historyIndex++;
        this.input.value = this.history[this.historyIndex];
      } else {
        this.historyIndex = this.history.length;
        this.input.value = "";
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      this.handleTabComplete();
    }
  }

  handleTabComplete() {
    const current = this.input.value.trim().toLowerCase();
    if (!current) return;
    const available = Object.keys(this.commands);
    const match = available.find((c) => c.startsWith(current));
    if (match) {
      this.input.value = match;
    }
  }

  executeCommand(cmdStr) {
    const promptLine = `<div class="flex items-center space-x-2 text-xs mb-1">
      <span class="text-emerald-400 font-bold">guest@adarsh-soni:~$</span>
      <span class="text-white font-mono">${this.escapeHtml(cmdStr)}</span>
    </div>`;
    this.appendOutput(promptLine);

    const clean = cmdStr.toLowerCase().trim();

    // Check specific handlers
    if (clean.startsWith("theme")) {
      const parts = clean.split(" ");
      const targetTheme = parts[1];
      if (
        targetTheme &&
        ["emerald", "violet", "sapphire", "amber", "ruby", "obsidian"].includes(
          targetTheme,
        )
      ) {
        if (window.setTheme) window.setTheme(targetTheme);
        this.appendOutput(
          `<div class="text-xs mb-2 text-emerald-400">✨ Active color theme switched to <b>${this.escapeHtml(targetTheme)}</b>!</div>`,
        );
      } else {
        this.appendOutput(
          `<div class="text-xs mb-2 text-zinc-300">Available themes: <span class="text-emerald-400">emerald</span>, <span class="text-purple-400">violet</span>, <span class="text-blue-400">sapphire</span>, <span class="text-amber-400">amber</span>, <span class="text-rose-400">ruby</span>, <span class="text-slate-300">obsidian</span>.<br/>Usage: <code class="text-cyan-400 font-bold">theme &lt;name&gt;</code> (e.g. <code>theme violet</code>)</div>`,
        );
      }
      return;
    }

    if (clean.startsWith("curl ")) {
      this.handleCurl(clean.replace("curl ", "").trim());
      return;
    }

    if (clean.startsWith("cat ") && clean !== "cat resume.txt") {
      this.appendOutput(
        `<div class="text-rose-400 text-xs">cat: ${this.escapeHtml(clean.replace("cat ", ""))}: No such file or directory. Try 'cat resume.txt'.</div>`,
      );
      return;
    }

    if (this.commands[clean]) {
      const res = this.commands[clean]();
      if (res)
        this.appendOutput(
          `<div class="text-xs mb-3 text-zinc-300">${res}</div>`,
        );
    } else {
      this.appendOutput(
        `<div class="text-rose-400 text-xs mb-2">command not found: ${this.escapeHtml(cmdStr)}. Type <span class="text-cyan-400 underline cursor-pointer" onclick="document.getElementById('terminal-input').value='help';">help</span> to view commands.</div>`,
      );
    }
  }

  handleCurl(url) {
    if (url.includes("profile")) {
      this.appendOutput(
        `<pre class="text-xs text-emerald-300 font-mono bg-zinc-900/90 p-2.5 rounded border border-emerald-500/20">${JSON.stringify(
          {
            name: "Adarsh Soni",
            role: "Python Backend Developer",
            status: "Open for hire",
            location: "India",
            stack: ["Python", "Flask", "SQLAlchemy", "PostgreSQL", "Linux"],
          },
          null,
          2,
        )}</pre>`,
      );
    } else if (url.includes("skills")) {
      this.appendOutput(
        `<pre class="text-xs text-cyan-300 font-mono bg-zinc-900/90 p-2.5 rounded border border-cyan-500/20">${JSON.stringify(
          {
            languages: ["Python", "SQL", "Bash"],
            frameworks: ["Flask", "Flask-SQLAlchemy", "Jinja2", "WTForms"],
            databases: ["PostgreSQL", "MySQL", "SQLite", "Alembic"],
            tools: ["Git", "GitHub", "Linux/Ubuntu", "Render"],
          },
          null,
          2,
        )}</pre>`,
      );
    } else if (url.includes("contact")) {
      this.appendOutput(
        `<pre class="text-xs text-violet-300 font-mono bg-zinc-900/90 p-2.5 rounded border border-violet-500/20">${JSON.stringify(
          {
            email: "adarshsoni1224@gmail.com",
            phone: "+91 7771091422",
            github: "https://github.com/Adarshsoni1224",
          },
          null,
          2,
        )}</pre>`,
      );
    } else {
      this.appendOutput(
        `<div class="text-yellow-400 text-xs">curl: (6) Could not resolve host: ${this.escapeHtml(url)}. Try: curl api/profile or curl api/skills</div>`,
      );
    }
  }

  cmdHelp() {
    return `
<div class="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-xs">
  <div><span class="text-cyan-400 font-bold">whoami</span> - Developer bio & current objective</div>
  <div><span class="text-cyan-400 font-bold">skills</span> - Breakdown of backend & database stack</div>
  <div><span class="text-cyan-400 font-bold">projects</span> - List of deployed and architected apps</div>
  <div><span class="text-cyan-400 font-bold">experience</span> - Development timeline & background</div>
  <div><span class="text-cyan-400 font-bold">education</span> - Academic background at SKITM</div>
  <div><span class="text-cyan-400 font-bold">cat resume.txt</span> - Print Adarsh's full ASCII resume</div>
  <div><span class="text-cyan-400 font-bold">curl api/profile</span> - Test real JSON API endpoints</div>
  <div><span class="text-cyan-400 font-bold">contact</span> - Email, Phone, and GitHub details</div>
  <div><span class="text-cyan-400 font-bold">matrix</span> - Toggle matrix cyber screen effect</div>
  <div><span class="text-emerald-400 font-bold">sudo hire-adarsh</span> - Fast-track hire action</div>
  <div><span class="text-zinc-400 font-bold">clear</span> - Clear the terminal output buffer</div>
</div>`;
  }

  cmdWhoami() {
    return `
<div class="space-y-1">
  <div class="text-white font-semibold">Adarsh Soni — Python Backend Developer</div>
  <div class="text-zinc-300 leading-relaxed">B.Tech Computer Science & IT student with deep hands-on expertise in Python, Flask, relational database schema design, and cloud deployments. Passionate about building high-throughput APIs, secure authentication systems, and exploring AI-driven backend workflows.</div>
  <div class="text-emerald-400 text-xs">📍 India | 💼 Seeking Backend & Full-Stack Opportunities</div>
</div>`;
  }

  cmdSkills() {
    return `
<div class="space-y-2">
  <div><span class="text-emerald-400 font-bold">[Languages]</span> Python, SQL, Bash / Shell, HTML5/CSS/JS</div>
  <div><span class="text-cyan-400 font-bold">[Backend & Web]</span> Flask, Flask-SQLAlchemy, Jinja2, REST APIs, Session & Cookie Auth, WTForms Validation</div>
  <div><span class="text-indigo-400 font-bold">[Databases & ORM]</span> PostgreSQL, MySQL, SQLite, SQLAlchemy ORM, Alembic Migrations</div>
  <div><span class="text-violet-400 font-bold">[DevOps & Tools]</span> Git, GitHub, Linux/Ubuntu CLI, VS Code, Render PaaS, Virtualenv</div>
</div>`;
  }

  cmdProjects() {
    return `
<div class="space-y-2">
  <div class="border-l-2 border-emerald-500 pl-2">
    <div class="text-emerald-400 font-bold">1. Flask Microblog Web Application</div>
    <div class="text-zinc-400 text-xs">Python, Flask, SQLAlchemy, PostgreSQL, Alembic, Render</div>
    <div class="text-zinc-300">Social microblogging application with user profiles, follower models, Alembic schema migrations, and cloud PostgreSQL database.</div>
  </div>
  <div class="border-l-2 border-cyan-500 pl-2">
    <div class="text-cyan-400 font-bold">2. Multi-Account & Saved Account Authentication Engine</div>
    <div class="text-zinc-400 text-xs">Flask, SQLAlchemy, Device Tokens, Session Switching</div>
    <div class="text-zinc-300">Device-aware multi-user session switcher enabling instant profile switching with cryptographic browser tokens.</div>
  </div>
  <div class="border-l-2 border-violet-500 pl-2">
    <div class="text-violet-400 font-bold">3. Enterprise Strong Password Validation Suite</div>
    <div class="text-zinc-400 text-xs">Python, Flask, WTForms, RegEx, Defensive Security</div>
    <div class="text-zinc-300">Real-time password entropy analyzer enforcing multi-layer character complexity rules.</div>
  </div>
  <div class="border-l-2 border-amber-500 pl-2">
    <div class="text-amber-400 font-bold">4. Internal Academic Marks Management System</div>
    <div class="text-zinc-400 text-xs">Python, SQLite, SQL Relational Schemas</div>
    <div class="text-zinc-300">Database utility for grade calculation, transcript generation, and institutional records management.</div>
  </div>
</div>`;
  }

  cmdExperience() {
    return `
<div class="space-y-1.5">
  <div class="text-emerald-400 font-bold">Practical Python / Flask Backend Engineering (~1 Year)</div>
  <div class="text-zinc-300 text-xs">• Developed structured Flask applications following application factory & blueprint patterns.</div>
  <div class="text-zinc-300 text-xs">• Designed relational database schemas, managed automated Alembic migrations, and integrated PostgreSQL.</div>
  <div class="text-zinc-300 text-xs">• Debugged complex routing, authentication state, virtual environments, and production WSGI deployments.</div>
</div>`;
  }

  cmdEducation() {
    return `
<div class="space-y-1">
  <div class="text-cyan-400 font-bold">B.Tech — Computer Science & Information Technology</div>
  <div class="text-zinc-300">Shivajirao Kadam Institute of Technology & Management (SKITM) | 2026 – Present</div>
  <div class="text-zinc-400 text-xs">Coursework: Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks.</div>
</div>`;
  }

  cmdContact() {
    return `
<div class="space-y-1 text-xs">
  <div>📧 Email: <a href="mailto:adarshsoni1224@gmail.com" class="text-cyan-400 underline">adarshsoni1224@gmail.com</a></div>
  <div>📞 Phone: <span class="text-zinc-200">+91 7771091422</span></div>
  <div>🐙 GitHub: <a href="https://github.com/Adarshsoni1224" target="_blank" class="text-emerald-400 underline">github.com/Adarshsoni1224</a></div>
</div>`;
  }

  cmdEmail() {
    window.location.href = "mailto:adarshsoni1224@gmail.com";
    return `<span class="text-cyan-400">Opening default email client for adarshsoni1224@gmail.com...</span>`;
  }

  cmdGithub() {
    window.open("https://github.com/Adarshsoni1224", "_blank");
    return `<span class="text-emerald-400">Opening https://github.com/Adarshsoni1224 in a new tab...</span>`;
  }

  cmdResume() {
    return `
<pre class="text-[11px] leading-tight text-zinc-300 font-mono bg-zinc-950 p-3 rounded border border-zinc-800">
================================================================================
                                ADARSH SONI
           B.Tech CS & IT Student | Python Backend Developer
   India | adarshsoni1224@gmail.com | +91 7771091422 | github.com/Adarshsoni1224
================================================================================

[PROFESSIONAL SUMMARY]
B.Tech Computer Science & IT student with hands-on experience in Python, Flask,
SQL, Git/GitHub and Linux. Built and debugged Flask applications involving
authentication, database models, migrations, account management and PostgreSQL
deployment. Seeking Backend / Full-Stack opportunities with an interest in AI.

[TECHNICAL SKILLS]
• Languages:  Python, SQL, Bash
• Backend:    Flask, Flask-SQLAlchemy, Jinja2, REST APIs, Auth, Form Validation
• Databases:  PostgreSQL, MySQL, SQLite, SQLAlchemy, Alembic, Flask-Migrate
• Tools:      Git, GitHub, Linux/Ubuntu, VS Code, Render

[KEY PROJECTS]
1. Flask Microblog Web Application (Flask, SQLAlchemy, PostgreSQL, Alembic)
2. Multi-Account / Saved Account Authentication (Device Tokens, Session Switcher)
3. Strong Password Validation Suite (WTForms, RegEx, Defensive Rules)
4. Internal Marks Management System (Python, SQLite)

[EDUCATION]
B.Tech — Computer Science & IT | SKITM | 2026–Present
================================================================================
</pre>`;
  }

  cmdHire() {
    return `
<div class="p-3 bg-emerald-950/60 border border-emerald-500/50 rounded text-emerald-300 space-y-2 animate-pulse">
  <div class="font-bold text-sm">🎉 PERMISSION GRANTED: HIRING PROTOCOL ACTIVATED</div>
  <div class="text-xs">Candidate profile matches high backend proficiency, clean code discipline, and passion for scalable engineering.</div>
  <div class="pt-1">
    <a href="mailto:adarshsoni1224@gmail.com?subject=Job%20Opportunity%20for%20Adarsh%20Soni" class="inline-block px-3 py-1 bg-emerald-500 text-zinc-950 font-bold text-xs rounded hover:bg-emerald-400 transition-colors">
      Send Interview Invitation (adarshsoni1224@gmail.com)
    </a>
  </div>
</div>`;
  }

  cmdZen() {
    return `
<div class="italic text-emerald-300 text-xs space-y-1">
  <div>"Beautiful is better than ugly. Explicit is better than implicit."</div>
  <div>"Simple is better than complex. Complex is better than complicated."</div>
  <div>"Readability counts."</div>
  <div class="text-zinc-500 text-[10px]">— The Zen of Python, by Tim Peters</div>
</div>`;
  }

  cmdMatrix() {
    const canvas = document.getElementById("bg-canvas");
    if (canvas) {
      canvas.classList.toggle("matrix-glow");
    }
    return `<span class="text-emerald-400">⚡ Matrix cyber mode toggled.</span>`;
  }

  cmdClear() {
    this.output.innerHTML = "";
    return null;
  }

  appendOutput(htmlContent) {
    if (!htmlContent) return;
    const div = document.createElement("div");
    div.innerHTML = htmlContent;
    this.output.appendChild(div);
  }

  scrollToBottom() {
    this.container.scrollTop = this.container.scrollHeight;
  }

  escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.adarshTerminal = new InteractiveTerminal(
    "terminal-container",
    "terminal-input",
    "terminal-output",
  );
});
