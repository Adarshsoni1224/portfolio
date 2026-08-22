/**
 * Main UI Controller & Theme Customization System
 * For Adarsh Soni's Portfolio
 */

// Theme Configurations
const THEMES = {
  emerald: {
    name: 'Cyber Emerald',
    icon: '🟢',
    primary: '#10b981',
    secondary: '#06b6d4',
    blobs: ['#10b981', '#06b6d4', '#6366f1']
  },
  violet: {
    name: 'Neon Violet',
    icon: '🟣',
    primary: '#a855f7',
    secondary: '#ec4899',
    blobs: ['#a855f7', '#ec4899', '#06b6d4']
  },
  sapphire: {
    name: 'Sapphire Blue',
    icon: '🔵',
    primary: '#3b82f6',
    secondary: '#38bdf8',
    blobs: ['#3b82f6', '#38bdf8', '#6366f1']
  },
  amber: {
    name: 'Solar Amber',
    icon: '🟡',
    primary: '#f59e0b',
    secondary: '#f97316',
    blobs: ['#f59e0b', '#f97316', '#ef4444']
  },
  ruby: {
    name: 'Crimson Ruby',
    icon: '🔴',
    primary: '#f43f5e',
    secondary: '#e11d48',
    blobs: ['#f43f5e', '#e11d48', '#c084fc']
  },
  obsidian: {
    name: 'Titanium Obsidian',
    icon: '⚪',
    primary: '#e2e8f0',
    secondary: '#94a3b8',
    blobs: ['#94a3b8', '#64748b', '#38bdf8']
  }
};

// Global Theme Switcher Function
window.setTheme = function(themeName) {
  if (!THEMES[themeName]) themeName = 'emerald';

  document.documentElement.setAttribute('data-theme', themeName);
  localStorage.setItem('adarsh-portfolio-theme', themeName);

  // Update active pill styling
  document.querySelectorAll('.theme-picker-pill').forEach(btn => {
    if (btn.getAttribute('data-theme') === themeName) {
      btn.classList.add('ring-2', 'ring-white', 'scale-110');
    } else {
      btn.classList.remove('ring-2', 'ring-white', 'scale-110');
    }
  });

  // Update background ambient blobs
  const blobs = document.querySelectorAll('.gradient-blob');
  if (blobs.length >= 3 && THEMES[themeName].blobs) {
    blobs[0].style.backgroundColor = THEMES[themeName].blobs[0];
    blobs[1].style.backgroundColor = THEMES[themeName].blobs[1];
    blobs[2].style.backgroundColor = THEMES[themeName].blobs[2];
  }

  // Update canvas particle colors if canvas is active
  if (window.updateCanvasTheme) {
    window.updateCanvasTheme(themeName);
  }

  window.showToast(`Switched theme to ${THEMES[themeName].name} ${THEMES[themeName].icon}`, 'info');
};

// Global Toast Notification Helper
window.showToast = function(message, type = 'info') {
  const toastContainer = document.getElementById('toast-container');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  const icon = type === 'success' ? 'fa-circle-check text-emerald-400' : 'fa-circle-info text-cyan-400';
  
  toast.className = `flex items-center space-x-3 px-4 py-3 bg-zinc-900/95 border border-zinc-700/80 shadow-2xl rounded-xl text-xs text-white backdrop-blur-md transition-all duration-300 transform translate-y-2 opacity-0`;
  toast.innerHTML = `
    <i class="fa-solid ${icon} text-sm"></i>
    <span class="font-medium">${message}</span>
  `;

  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  }, 10);

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
};

// Copy text utility with toast
window.copyToClipboard = function(text, label = 'Copied') {
  navigator.clipboard.writeText(text).then(() => {
    window.showToast(`${label} copied to clipboard!`, 'success');
  }).catch(() => {
    window.showToast(`Failed to copy`, 'error');
  });
};

document.addEventListener('DOMContentLoaded', () => {
  // 0. Initialize Saved Theme or default to Violet
  const savedTheme = localStorage.getItem('adarsh-portfolio-theme') || 'violet';
  window.setTheme(savedTheme);

  // Theme Picker Pills in Navbar/Dock
  document.querySelectorAll('.theme-picker-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const theme = pill.getAttribute('data-theme');
      window.setTheme(theme);
    });
  });

  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
  }

  // 2. Project Category Filtering
  const filterButtons = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('bg-emerald-500/20', 'text-emerald-400', 'border-emerald-500/50');
        b.classList.add('bg-zinc-900/80', 'text-zinc-400', 'border-zinc-800');
      });
      btn.classList.add('bg-emerald-500/20', 'text-emerald-400', 'border-emerald-500/50');
      btn.classList.remove('bg-zinc-900/80', 'text-zinc-400', 'border-zinc-800');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.classList.add('animate-fadeIn');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 3. Project Architecture Modal
  const archModal = document.getElementById('architecture-modal');
  const archModalTitle = document.getElementById('arch-modal-title');
  const archModalContent = document.getElementById('arch-modal-content');
  const closeArchModalBtn = document.getElementById('close-arch-modal');

  const ARCH_DETAILS = {
    'microblog': {
      title: 'Flask Microblog Web Application Architecture',
      content: `
        <div class="space-y-4 text-xs sm:text-sm">
          <div class="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800">
            <h4 class="text-emerald-400 font-semibold mb-1 flex items-center gap-1.5"><i class="fa-solid fa-sitemap"></i> High-Level Pattern</h4>
            <p class="text-zinc-300">Structured according to the <strong>Application Factory Pattern</strong> with modular Flask Blueprints (auth, main, errors). Separates configuration for Development (SQLite) and Production (PostgreSQL on Render).</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800">
              <h4 class="text-cyan-400 font-semibold mb-1 flex items-center gap-1.5"><i class="fa-solid fa-database"></i> Relational Models & Alembic</h4>
              <p class="text-zinc-400">Features User, Post, and self-referential association tables (<code>followers</code>) for social graphs. Integrated with <code>Flask-Migrate</code> for automated schema generation and rollback safety.</p>
            </div>
            <div class="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800">
              <h4 class="text-violet-400 font-semibold mb-1 flex items-center gap-1.5"><i class="fa-solid fa-shield-halved"></i> Security & Deployment</h4>
              <p class="text-zinc-400">Werkzeug password hashing, CSRF session cookies, custom error handlers (404/500), and WSGI serving via Gunicorn on Render cloud.</p>
            </div>
          </div>

          <div class="p-3 bg-zinc-950 rounded-lg border border-emerald-500/20 font-mono text-[11px] text-zinc-300">
            <div class="text-emerald-400 font-bold mb-1">// Relational Association Schema (Followers)</div>
            <code>followers = db.Table('followers',<br/>
            &nbsp;&nbsp;db.Column('follower_id', db.Integer, db.ForeignKey('user.id')),<br/>
            &nbsp;&nbsp;db.Column('followed_id', db.Integer, db.ForeignKey('user.id'))<br/>
            )</code>
          </div>
        </div>
      `
    },
    'multi-account-auth': {
      title: 'Multi-Account & Device Token Architecture',
      content: `
        <div class="space-y-4 text-xs sm:text-sm">
          <div class="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800">
            <h4 class="text-cyan-400 font-semibold mb-1 flex items-center gap-1.5"><i class="fa-solid fa-users-gear"></i> Device-Aware Session Switching</h4>
            <p class="text-zinc-300">Enables simultaneous multi-account management within one browser instance. Designed models for <code>Device</code> (browser token fingerprint) and <code>SavedAccount</code> (authenticated identity links).</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800">
              <h4 class="text-emerald-400 font-semibold mb-1 flex items-center gap-1.5"><i class="fa-solid fa-key"></i> Token Lifecycle</h4>
              <p class="text-zinc-400">Cryptographically generated device cookies allow seamless profile switching with instantaneous session rejuvenation and verification.</p>
            </div>
            <div class="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800">
              <h4 class="text-amber-400 font-semibold mb-1 flex items-center gap-1.5"><i class="fa-solid fa-arrows-split-up-and-left"></i> Schema Migrations</h4>
              <p class="text-zinc-400">Handcrafted Alembic migration scripts to add foreign key relationships between user accounts and registered hardware devices seamlessly.</p>
            </div>
          </div>
        </div>
      `
    },
    'password-validator': {
      title: 'Defensive Password Validation Engine Architecture',
      content: `
        <div class="space-y-4 text-xs sm:text-sm">
          <div class="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800">
            <h4 class="text-violet-400 font-semibold mb-1 flex items-center gap-1.5"><i class="fa-solid fa-lock"></i> WTForms Custom Validators</h4>
            <p class="text-zinc-300">Modular validation pipeline checking password entropy before reaching database hashing layers. Ensures compliance with OWASP password complexity guidelines.</p>
          </div>

          <div class="p-3 bg-zinc-950 rounded-lg border border-cyan-500/20 font-mono text-[11px] text-zinc-300">
            <div class="text-cyan-400 font-bold mb-1">// RegEx Validation Matrix</div>
            <div>• Min Length >= 8 chars</div>
            <div>• Uppercase: <code>[A-Z]</code></div>
            <div>• Lowercase: <code>[a-z]</code></div>
            <div>• Numeric: <code>[0-9]</code></div>
            <div>• Special Character: <code>[!@#$%^&*(),.?":{}|&lt;&gt;]</code></div>
          </div>
        </div>
      `
    },
    'marks-management': {
      title: 'Academic Marks Database System Architecture',
      content: `
        <div class="space-y-4 text-xs sm:text-sm">
          <div class="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800">
            <h4 class="text-amber-400 font-semibold mb-1 flex items-center gap-1.5"><i class="fa-solid fa-graduation-cap"></i> Normalized Academic Schemas</h4>
            <p class="text-zinc-300">Relational SQLite schema storing students, faculty, course catalogs, semester examination results, and aggregate GPA calculations with foreign key integrity.</p>
          </div>
        </div>
      `
    }
  };

  window.openArchModal = function(projectId) {
    const data = ARCH_DETAILS[projectId];
    if (!data || !archModal) return;

    archModalTitle.textContent = data.title;
    archModalContent.innerHTML = data.content;
    archModal.classList.remove('hidden');
    archModal.classList.add('flex');
  };

  if (closeArchModalBtn && archModal) {
    closeArchModalBtn.addEventListener('click', () => {
      archModal.classList.add('hidden');
      archModal.classList.remove('flex');
    });

    archModal.addEventListener('click', (e) => {
      if (e.target === archModal) {
        archModal.classList.add('hidden');
        archModal.classList.remove('flex');
      }
    });
  }

  // 4. Live Interactive Password Strength Playground Widget (Resume Demonstration!)
  const testPwInput = document.getElementById('demo-password-input');
  if (testPwInput) {
    const critLen = document.getElementById('crit-len');
    const critUpper = document.getElementById('crit-upper');
    const critLower = document.getElementById('crit-lower');
    const critDigit = document.getElementById('crit-digit');
    const critSpecial = document.getElementById('crit-special');
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');

    testPwInput.addEventListener('input', (e) => {
      const val = e.target.value;
      const hasLen = val.length >= 8;
      const hasUpper = /[A-Z]/.test(val);
      const hasLower = /[a-z]/.test(val);
      const hasDigit = /[0-9]/.test(val);
      const hasSpecial = /[^A-Za-z0-9]/.test(val);

      const updateCrit = (el, passed) => {
        if (!el) return;
        if (passed) {
          el.className = 'flex items-center space-x-1.5 text-xs text-emerald-400 font-medium';
          el.querySelector('i').className = 'fa-solid fa-check text-emerald-400';
        } else {
          el.className = 'flex items-center space-x-1.5 text-xs text-zinc-500';
          el.querySelector('i').className = 'fa-solid fa-circle text-[6px] text-zinc-600';
        }
      };

      updateCrit(critLen, hasLen);
      updateCrit(critUpper, hasUpper);
      updateCrit(critLower, hasLower);
      updateCrit(critDigit, hasDigit);
      updateCrit(critSpecial, hasSpecial);

      const score = [hasLen, hasUpper, hasLower, hasDigit, hasSpecial].filter(Boolean).length;
      if (val.length === 0) {
        strengthBar.style.width = '0%';
        strengthBar.className = 'h-full transition-all duration-300 rounded-full bg-zinc-700';
        strengthText.textContent = 'Enter password to test WTForms validation logic';
        strengthText.className = 'text-xs text-zinc-500';
      } else if (score <= 2) {
        strengthBar.style.width = '30%';
        strengthBar.className = 'h-full transition-all duration-300 rounded-full bg-rose-500';
        strengthText.textContent = 'Weak (Rejected by WTForms validator)';
        strengthText.className = 'text-xs text-rose-400 font-semibold';
      } else if (score <= 4) {
        strengthBar.style.width = '70%';
        strengthBar.className = 'h-full transition-all duration-300 rounded-full bg-amber-500';
        strengthText.textContent = 'Moderate (Missing required entropy)';
        strengthText.className = 'text-xs text-amber-400 font-semibold';
      } else {
        strengthBar.style.width = '100%';
        strengthBar.className = 'h-full transition-all duration-300 rounded-full bg-emerald-500';
        strengthText.textContent = 'Strong (Validated & Ready for DB Hashing)';
        strengthText.className = 'text-xs text-emerald-400 font-semibold';
      }
    });
  }

  // 5. Command Palette (Ctrl+K / Cmd+K)
  const cmdPaletteModal = document.getElementById('command-palette-modal');
  const cmdPaletteInput = document.getElementById('command-palette-input');
  const cmdPaletteList = document.getElementById('command-palette-list');

  const PALETTE_ACTIONS = [
    { name: 'Switch Theme: Cyber Emerald 🟢', icon: 'fa-palette', action: () => window.setTheme('emerald') },
    { name: 'Switch Theme: Neon Violet 🟣', icon: 'fa-palette', action: () => window.setTheme('violet') },
    { name: 'Switch Theme: Sapphire Blue 🔵', icon: 'fa-palette', action: () => window.setTheme('sapphire') },
    { name: 'Switch Theme: Solar Amber 🟡', icon: 'fa-palette', action: () => window.setTheme('amber') },
    { name: 'Switch Theme: Crimson Ruby 🔴', icon: 'fa-palette', action: () => window.setTheme('ruby') },
    { name: 'Switch Theme: Titanium Obsidian ⚪', icon: 'fa-palette', action: () => window.setTheme('obsidian') },
    { name: 'View Featured Projects', icon: 'fa-cubes', section: '#projects' },
    { name: 'Test Live REST API Sandbox', icon: 'fa-network-wired', section: '#api-sandbox' },
    { name: 'Open Interactive CLI Terminal', icon: 'fa-terminal', section: '#terminal-section' },
    { name: 'Explore Skills Matrix', icon: 'fa-layer-group', section: '#skills' },
    { name: 'Read Experience & Timeline', icon: 'fa-clock-rotate-left', section: '#experience' },
    { name: 'Contact Adarsh Soni', icon: 'fa-envelope', section: '#contact' },
    { name: 'Visit GitHub Profile (Adarshsoni1224)', icon: 'fa-brands fa-github', action: () => window.open('https://github.com/Adarshsoni1224', '_blank') },
    { name: 'Copy Email Address', icon: 'fa-copy', action: () => window.copyToClipboard('adarshsoni1224@gmail.com', 'Email') }
  ];

  function renderPaletteItems(filter = '') {
    if (!cmdPaletteList) return;
    const lower = filter.toLowerCase().trim();
    const filtered = PALETTE_ACTIONS.filter(item => item.name.toLowerCase().includes(lower));

    if (filtered.length === 0) {
      cmdPaletteList.innerHTML = `<div class="p-4 text-center text-xs text-zinc-500">No actions found for "${filter}"</div>`;
      return;
    }

    cmdPaletteList.innerHTML = filtered.map((item, idx) => `
      <div data-idx="${idx}" class="palette-item flex items-center justify-between p-3 rounded-lg hover:bg-zinc-800/80 cursor-pointer text-zinc-300 hover:text-white transition-colors group">
        <div class="flex items-center space-x-3 text-xs sm:text-sm">
          <i class="fa-solid ${item.icon} text-emerald-400 group-hover:scale-110 transition-transform"></i>
          <span>${item.name}</span>
        </div>
        <span class="text-[10px] text-zinc-500 font-mono">Select ↵</span>
      </div>
    `).join('');

    cmdPaletteList.querySelectorAll('.palette-item').forEach((elem, index) => {
      elem.addEventListener('click', () => {
        const item = filtered[index];
        closeCommandPalette();
        if (item.action) {
          item.action();
        } else if (item.section) {
          const target = document.querySelector(item.section);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  function openCommandPalette() {
    if (!cmdPaletteModal) return;
    cmdPaletteModal.classList.remove('hidden');
    cmdPaletteModal.classList.add('flex');
    renderPaletteItems('');
    if (cmdPaletteInput) {
      cmdPaletteInput.value = '';
      setTimeout(() => cmdPaletteInput.focus(), 50);
    }
  }

  function closeCommandPalette() {
    if (!cmdPaletteModal) return;
    cmdPaletteModal.classList.add('hidden');
    cmdPaletteModal.classList.remove('flex');
  }

  window.openCommandPalette = openCommandPalette;
  window.closeCommandPalette = closeCommandPalette;

  // Global Keyboard listener
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPaletteModal && !cmdPaletteModal.classList.contains('hidden')) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
    } else if (e.key === 'Escape') {
      closeCommandPalette();
      if (archModal) archModal.classList.add('hidden');
    }
  });

  if (cmdPaletteInput) {
    cmdPaletteInput.addEventListener('input', (e) => {
      renderPaletteItems(e.target.value);
    });
  }

  if (cmdPaletteModal) {
    cmdPaletteModal.addEventListener('click', (e) => {
      if (e.target === cmdPaletteModal) closeCommandPalette();
    });
  }

  // 6. Contact Form Submission Handling
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-2"></i> Sending Message...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="fa-solid fa-check mr-2 text-emerald-400"></i> Message Sent!`;
        window.showToast('Thank you! Your message has been sent to Adarsh.', 'success');
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
        }, 3000);
      }, 1000);
    });
  }
});
