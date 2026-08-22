# Adarsh Soni — Top-Class Developer Portfolio

> **B.Tech CS & IT Student | Python Backend Developer**  
> _India_ | [Email](mailto:adarshsoni1224@gmail.com) | [GitHub (Adarshsoni1224)](https://github.com/Adarshsoni1224) | +91 7771091422

A modern, high-performance, dark-themed developer portfolio engineered specifically to showcase Python, Flask, SQLAlchemy, PostgreSQL, and REST API engineering capabilities.

---

## 🌟 Key Features

1. **Cyber-Modern Aesthetic**:
   - High-contrast dark theme with Python-emerald and cyan neon accents.
   - Glassmorphic translucent cards, glow effects, and responsive layout across mobile, tablet, and desktop.
   - Interactive Canvas background with ambient particle connections.

2. **Interactive Developer CLI Terminal**:
   - Full command-line interface with history (`Up`/`Down`), tab completion, and commands (`help`, `whoami`, `skills`, `projects`, `cat resume.txt`, `curl api/profile`, `matrix`, `sudo hire-adarsh`).

3. **Live Interactive REST API Sandbox**:
   - Postman/Swagger-style interactive playground allowing recruiters to test endpoints (`/api/v1/profile`, `/api/v1/skills`, `/api/v1/projects`, `/api/v1/auth/verify-password`, `/api/v1/system/status`) with syntax-highlighted JSON, status codes, latency timer, and copyable cURL commands.

4. **Live Password Entropy Validator Widget**:
   - Interactive UI demonstration of the WTForms password validator built in Adarsh's security project (checks 8+ chars, uppercase, lowercase, numbers, and special characters).

5. **Project Architecture Deep-Dives**:
   - Interactive modal breakdowns detailing application factories, relational SQLAlchemy models (followers self-referential graph), Alembic migration workflows, and device token auth.

6. **Command Palette (`⌘K` / `Ctrl+K`)**:
   - Fast fuzzy navigation to jump across sections and actions using keyboard shortcuts.

---

## 📁 Project Structure

```
portfolio/
├── index.html              # Main responsive single-page web app
├── app.py                  # Python Flask server with real REST APIs & .env loader
├── requirements.txt        # Python dependencies (Flask, Gunicorn)
├── .env                    # Local environment variables (PORT, SECRET_KEY, etc.)
├── .env.example            # Template for environment configuration
├── .gitignore              # Git ignore file (.venv, __pycache__, .env)
├── static/
│   ├── css/
│   │   └── custom.css      # Dynamic theme engine, glassmorphism, animations
│   ├── js/
│   │   ├── canvas-bg.js    # Theme-aware canvas particle network
│   │   ├── terminal.js     # CLI terminal emulator with theme command
│   │   ├── api-sandbox.js  # REST API playground & JSON highlighter
│   │   └── main.js         # Navigation, modals, command palette, validation
│   ├── images/
│   │   └── profile.jpg     # High-resolution developer profile portrait
│   └── data/
│       └── resume.json     # Structured resume data & metadata
└── README.md               # Project documentation & deployment guide
```

---

## 🚀 Quick Start (Local Run)

### Option 1: Run with Python Flask (Full Backend Mode with Real APIs)

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Run Flask server
python app.py
```

Open your browser at `http://localhost:5000`.

---

### Option 2: Run as Static Web App (Zero Setup)

You can open `index.html` directly in any web browser or use Python's built-in HTTP server:

```bash
python3 -m http.server 8000
```

Open your browser at `http://localhost:8000`.

---

## 🌐 Cloud Deployment

### Deploy to Render (Web Service)

1. Push this repository to GitHub (`github.com/Adarshsoni1224/portfolio`).
2. Go to [Render.com](https://render.com) and click **New Web Service**.
3. Connect your repository.
4. Set:
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
5. Click **Deploy**!

### Deploy to GitHub Pages (Static Mode)

1. In your GitHub repository, go to **Settings > Pages**.
2. Select branch `main` and root folder `/`.
3. Click **Save**. Your site will be live instantly!
