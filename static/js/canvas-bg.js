/**
 * Interactive Background Canvas: Cyber Grid & Particle Network
 * Dynamic theme aware color transitions
 */
(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  const THEME_PARTICLE_COLORS = {
    emerald: ['rgba(16, 185, 129, 0.5)', 'rgba(6, 182, 212, 0.4)', 'rgba(99, 102, 241, 0.35)'],
    violet: ['rgba(168, 85, 247, 0.5)', 'rgba(236, 72, 153, 0.4)', 'rgba(6, 182, 212, 0.35)'],
    sapphire: ['rgba(59, 130, 246, 0.5)', 'rgba(56, 189, 248, 0.4)', 'rgba(99, 102, 241, 0.35)'],
    amber: ['rgba(245, 158, 11, 0.5)', 'rgba(249, 115, 22, 0.4)', 'rgba(239, 68, 68, 0.35)'],
    ruby: ['rgba(244, 63, 94, 0.5)', 'rgba(225, 29, 72, 0.4)', 'rgba(192, 132, 252, 0.35)'],
    obsidian: ['rgba(226, 232, 240, 0.4)', 'rgba(148, 163, 184, 0.35)', 'rgba(56, 189, 248, 0.3)']
  };

  let currentTheme = localStorage.getItem('adarsh-portfolio-theme') || 'emerald';

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initParticles();
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.6;
      this.speedY = (Math.random() - 0.5) * 0.6;
      this.updateColor();
    }

    updateColor() {
      const colors = THEME_PARTICLE_COLORS[currentTheme] || THEME_PARTICLE_COLORS.emerald;
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > width) this.speedX *= -1;
      if (this.y < 0 || this.y > height) this.speedY *= -1;

      // Mouse repulsion/interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor((width * height) / 16000), 75);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  window.updateCanvasTheme = function(themeName) {
    currentTheme = themeName;
    particles.forEach(p => p.updateColor());
  };

  function connectParticles() {
    const maxDist = 120;
    const colors = THEME_PARTICLE_COLORS[currentTheme] || THEME_PARTICLE_COLORS.emerald;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const opacity = (1 - dist / maxDist) * 0.18;
          ctx.strokeStyle = colors[0].replace(/[\d\.]+\)$/g, `${opacity})`);
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].y, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    connectParticles();

    requestAnimationFrame(animate);
  }

  resize();
  animate();
})();
