// 1. Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// 2. Cursor Highlight Glow + Custom Glowing Ring
const cursorGlow = document.getElementById('cursor-glow');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = -500, mouseY = -500;
let ringX = -500, ringY = -500;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  if (cursorGlow) {
    cursorGlow.style.background = `radial-gradient(550px circle at ${mouseX}px ${mouseY}px, rgba(249, 115, 22, 0.14), transparent 75%)`;
  }
});

// Smooth trailing motion for the cursor highlight ring
function animateCursorRing() {
  ringX += (mouseX - ringX) * 0.22;
  ringY += (mouseY - ringY) * 0.22;
  if (cursorRing) {
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
  }
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

// Expand cursor highlight ring when hovering over interactive elements
const hoverTargets = document.querySelectorAll('a, button, .interactive-card');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (!cursorRing) return;
    cursorRing.classList.add('w-16', 'h-16', 'bg-orange-500/20', 'border-orange-400');
    cursorRing.classList.remove('w-9', 'h-9', 'bg-orange-500/10');
  });
  el.addEventListener('mouseleave', () => {
    if (!cursorRing) return;
    cursorRing.classList.remove('w-16', 'h-16', 'bg-orange-500/20', 'border-orange-400');
    cursorRing.classList.add('w-9', 'h-9', 'bg-orange-500/10');
  });
});

// 3. Moving Particle Network Background
const canvas = document.getElementById('bg-particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.6;
    this.vy = (Math.random() - 0.5) * 0.6;
    this.size = Math.random() * 2 + 1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(249, 115, 22, 0.35)';
    ctx.fill();
  }
}

for (let i = 0; i < 45; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();

    // Connect nearby particles with subtle lines
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(249, 115, 22, ${0.12 * (1 - dist / 130)})`;
        ctx.lineWidth = 1;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }

    // Connect particles near the cursor
    const mdx = particles[i].x - mouseX;
    const mdy = particles[i].y - mouseY;
    const mdist = Math.hypot(mdx, mdy);
    if (mdist < 160) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(249, 115, 22, ${0.35 * (1 - mdist / 160)})`;
      ctx.lineWidth = 1.2;
      ctx.moveTo(particles[i].x, particles[i].y);
      ctx.lineTo(mouseX, mouseY);
      ctx.stroke();
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// 4. Project Quick-Preview Pop-up Modal
const modal = document.getElementById('project-modal');
const modalBox = document.getElementById('modal-box');
const modalTitle = document.getElementById('modal-title');
const modalTag = document.getElementById('modal-tag');
const modalDesc = document.getElementById('modal-desc');

function openModal(title, tag, desc) {
  modalTitle.textContent = title;
  modalTag.textContent = tag;
  modalDesc.textContent = desc;
  
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  
  setTimeout(() => {
    modalBox.classList.remove('scale-95', 'opacity-0');
    modalBox.classList.add('scale-100', 'opacity-100');
  }, 10);
}

function closeModal() {
  modalBox.classList.remove('scale-100', 'opacity-100');
  modalBox.classList.add('scale-95', 'opacity-0');
  
  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 200);
}

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});