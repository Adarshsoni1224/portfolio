/**
 * Interactive REST API Playground & Sandbox
 * Live backend inspector for recruiters & engineers
 */

const API_ENDPOINTS = {
  profile: {
    method: "GET",
    url: "/api/v1/profile",
    description:
      "Fetch complete developer profile, career objective & contact meta",
    requestBody: null,
    mockResponse: {
      status: 200,
      data: {
        name: "Adarsh Soni",
        role: "Python Backend Developer",
        education: {
          degree: "B.Tech in Computer Science & Information Technology",
          institution: "SKITM",
          period: "2026–Present",
        },
        focus: [
          "Scalable REST APIs",
          "Relational Database Design",
          "Authentication Architectures",
          "AI Integration",
        ],
        contact: {
          email: "adarshsoni1224@gmail.com",
          github: "https://github.com/Adarshsoni1224",
          phone: "+91 7771091422",
        },
        status: "Open for Backend & Full-Stack Engineering Roles",
      },
    },
  },
  skills: {
    method: "GET",
    url: "/api/v1/skills",
    description:
      "Retrieve technical skill matrix with categorized competencies",
    requestBody: null,
    mockResponse: {
      status: 200,
      data: {
        languages: ["Python", "SQL", "Bash", "JavaScript", "HTML/CSS"],
        backend: [
          "Flask",
          "Flask-SQLAlchemy",
          "Jinja2",
          "REST APIs",
          "Session Auth",
          "WTForms",
        ],
        databases: [
          "PostgreSQL",
          "MySQL",
          "SQLite",
          "SQLAlchemy ORM",
          "Alembic Migrations",
        ],
        devops_tools: [
          "Git",
          "GitHub",
          "Linux/Ubuntu CLI",
          "Render PaaS",
          "VS Code",
        ],
        engineering_practices: [
          "MVC / Blueprints",
          "Database Normalization",
          "Security Hardening",
          "WSGI Deployment",
        ],
      },
    },
  },
  projects: {
    method: "GET",
    url: "/api/v1/projects?featured=true",
    description:
      "Query featured projects with architecture patterns and tech stacks",
    requestBody: null,
    mockResponse: {
      status: 200,
      count: 4,
      data: [
        {
          id: "microblog",
          title: "Flask Microblog Web Application",
          stack: [
            "Python",
            "Flask",
            "SQLAlchemy",
            "PostgreSQL",
            "Alembic",
            "Render",
          ],
          db_migration: "Alembic / Flask-Migrate",
          highlights:
            "User authentication, profile management, follower network, production PostgreSQL on Render.",
        },
        {
          id: "multi-account-auth",
          title: "Multi-Account & Saved Account Authentication Engine",
          stack: ["Flask", "SQLAlchemy", "Device Tokens", "Session Management"],
          highlights:
            "Device & SavedAccount relational models for multi-user session switching with browser tokens.",
        },
        {
          id: "password-validator",
          title: "Enterprise Strong Password Validation Suite",
          stack: ["Python", "Flask", "WTForms", "Regex"],
          highlights:
            "Defensive password complexity validator requiring 8+ chars, uppercase, lowercase, numbers and symbols.",
        },
        {
          id: "marks-management",
          title: "Internal Academic Marks Management System",
          stack: ["Python", "SQLite", "Relational Schemas"],
          highlights:
            "Student performance calculation and academic database operations.",
        },
      ],
    },
  },
  "password-verify": {
    method: "POST",
    url: "/api/v1/auth/verify-password",
    description: "Test live backend password complexity validator logic",
    requestBody: JSON.stringify(
      {
        password: "Flask@Dev2026!",
        check_entropy: true,
      },
      null,
      2,
    ),
    mockResponse: {
      status: 200,
      data: {
        valid: true,
        strength: "VERY_STRONG",
        score: 95,
        criteria: {
          min_length_8: true,
          has_uppercase: true,
          has_lowercase: true,
          has_digit: true,
          has_special_char: true,
        },
        message: "Password meets all enterprise security standards.",
      },
    },
  },
  health: {
    method: "GET",
    url: "/api/v1/system/status",
    description: "System health check, server uptime & environment telemetry",
    requestBody: null,
    mockResponse: {
      status: 200,
      data: {
        service: "Adarsh Soni Portfolio API",
        version: "2.4.0",
        engine: "Python 3.11 / Flask",
        status: "HEALTHY",
        uptime_pct: "99.99%",
        database: "PostgreSQL Connected (ACID Compliant)",
        deployed_on: "Render PaaS",
        timestamp: new Date().toISOString(),
      },
    },
  },
};

class ApiSandbox {
  constructor() {
    this.currentEndpoint = "profile";
    this.endpointSelector = document.getElementById("api-endpoint-select");
    this.methodBadge = document.getElementById("api-method-badge");
    this.urlDisplay = document.getElementById("api-url-display");
    this.bodyContainer = document.getElementById("api-request-body-container");
    this.bodyInput = document.getElementById("api-request-body");
    this.sendBtn = document.getElementById("api-send-btn");
    this.responseStatus = document.getElementById("api-response-status");
    this.responseTime = document.getElementById("api-response-time");
    this.responseOutput = document.getElementById("api-response-output");
    this.copyCurlBtn = document.getElementById("api-copy-curl");

    if (!this.endpointSelector || !this.sendBtn) return;

    this.init();
  }

  init() {
    this.endpointSelector.addEventListener("change", (e) => {
      this.selectEndpoint(e.target.value);
    });

    this.sendBtn.addEventListener("click", () => {
      this.executeRequest();
    });

    if (this.copyCurlBtn) {
      this.copyCurlBtn.addEventListener("click", () => {
        this.copyCurl();
      });
    }

    // Load initial
    this.selectEndpoint("profile");
    this.executeRequest();
  }

  selectEndpoint(key) {
    this.currentEndpoint = key;
    const ep = API_ENDPOINTS[key];
    if (!ep) return;

    this.methodBadge.textContent = ep.method;
    this.methodBadge.className =
      ep.method === "GET"
        ? "px-2.5 py-1 text-xs font-mono font-bold rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
        : "px-2.5 py-1 text-xs font-mono font-bold rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30";

    this.urlDisplay.textContent = ep.url;

    if (ep.requestBody) {
      this.bodyContainer.classList.remove("hidden");
      this.bodyInput.value = ep.requestBody;
    } else {
      this.bodyContainer.classList.add("hidden");
    }
  }

  async executeRequest() {
    const ep = API_ENDPOINTS[this.currentEndpoint];
    if (!ep) return;

    this.sendBtn.disabled = true;
    this.sendBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-1.5"></i> Sending...`;
    this.responseOutput.innerHTML = `<span class="text-zinc-500 italic">Executing request to ${ep.url}...</span>`;

    const startTime = performance.now();

    // Check if running on real Flask server or static fallback
    let responseData = null;
    let statusCode = 200;

    try {
      if (window.location.protocol.startsWith("http")) {
        let options = { method: ep.method };
        if (ep.method === "POST") {
          options.headers = { "Content-Type": "application/json" };
          options.body = this.bodyInput.value || ep.requestBody;
        }
        const resp = await fetch(ep.url, options);
        if (resp.ok) {
          responseData = await resp.json();
          statusCode = resp.status;
        } else {
          throw new Error(`HTTP ${resp.status}`);
        }
      } else {
        // Static mock fallback
        await new Promise((r) => setTimeout(r, 120));
        responseData = ep.mockResponse.data;
        statusCode = ep.mockResponse.status;
      }
    } catch (err) {
      // Mock fallback for static or offline mode
      await new Promise((r) => setTimeout(r, 140));
      if (this.currentEndpoint === "password-verify") {
        try {
          const parsed = JSON.parse(this.bodyInput.value);
          const pw = parsed.password || "";
          const hasUpper = /[A-Z]/.test(pw);
          const hasLower = /[a-z]/.test(pw);
          const hasDigit = /[0-9]/.test(pw);
          const hasSpecial = /[^A-Za-z0-9]/.test(pw);
          const hasLen = pw.length >= 8;
          const valid =
            hasUpper && hasLower && hasDigit && hasSpecial && hasLen;

          responseData = {
            valid: valid,
            strength: valid
              ? pw.length > 12
                ? "VERY_STRONG"
                : "STRONG"
              : "WEAK",
            criteria: {
              min_length_8: hasLen,
              has_uppercase: hasUpper,
              has_lowercase: hasLower,
              has_digit: hasDigit,
              has_special_char: hasSpecial,
            },
            message: valid
              ? "Password complies with all security policies."
              : "Password does not meet required entropy thresholds.",
          };
          statusCode = valid ? 200 : 400;
        } catch (e) {
          responseData = ep.mockResponse.data;
          statusCode = ep.mockResponse.status;
        }
      } else {
        responseData = ep.mockResponse.data;
        statusCode = ep.mockResponse.status;
      }
    }

    const elapsed = Math.round(performance.now() - startTime);

    // Update status badge
    this.responseStatus.textContent = `${statusCode} ${statusCode === 200 ? "OK" : "BAD REQUEST"}`;
    this.responseStatus.className =
      statusCode === 200
        ? "text-xs font-mono font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
        : "text-xs font-mono font-semibold px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30";

    this.responseTime.textContent = `${elapsed} ms`;
    this.responseOutput.innerHTML = this.syntaxHighlight(
      JSON.stringify(responseData, null, 2),
    );

    this.sendBtn.disabled = false;
    this.sendBtn.innerHTML = `<i class="fa-solid fa-play mr-1.5"></i> Send Request`;
  }

  syntaxHighlight(json) {
    json = json
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return json.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      function (match) {
        let cls = "text-amber-300"; // number
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            cls = "text-cyan-400 font-semibold"; // key
          } else {
            cls = "text-emerald-300"; // string value
          }
        } else if (/true|false/.test(match)) {
          cls = "text-violet-400 font-bold"; // boolean
        } else if (/null/.test(match)) {
          cls = "text-rose-400"; // null
        }
        return '<span class="' + cls + '">' + match + "</span>";
      },
    );
  }

  copyCurl() {
    const ep = API_ENDPOINTS[this.currentEndpoint];
    if (!ep) return;
    const origin = window.location.origin.startsWith("http")
      ? window.location.origin
      : "https://adarsh-portfolio.onrender.com";
    let cmd = `curl -X ${ep.method} "${origin}${ep.url}"`;
    if (ep.method === "POST") {
      const payload = this.bodyInput
        ? this.bodyInput.value.replace(/\n/g, "")
        : ep.requestBody;
      cmd += ` -H "Content-Type: application/json" -d '${payload}'`;
    }

    navigator.clipboard.writeText(cmd).then(() => {
      if (window.showToast)
        window.showToast("Copied cURL command to clipboard!", "success");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.adarshApiSandbox = new ApiSandbox();
});
