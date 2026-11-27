/*=============== HOME SPLIT TEXT ===============*/
const { animate, text, stagger } = anime;

const { chars: chars1 } = text.split(".home__profession-1", { chars: true });
const { chars: chars2 } = text.split(".home__profession-2", { chars: true });

animate(chars1, {
  y: [{ to: ["100%", "0%"] }, { to: "-100%", delay: 4000, ease: "in(3)" }],
  duration: 900,
  ease: "out(3)",
  delay: stagger(80),
  loop: true,
});

animate(chars2, {
  y: [{ to: ["100%", "0%"] }, { to: "-100%", delay: 4000, ease: "in(3)" }],
  duration: 900,
  ease: "out(3)",
  delay: stagger(80),
  loop: true,
});
/*=============== SWIPER PROJECTS ===============*/

/*=============== WORK TABS ===============*/
const tabs = document.querySelectorAll("[data-target]"),
  tabContents = document.querySelectorAll("[data-content]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetSelector = tab.dataset.target,
      targetContent = document.querySelector(targetSelector);

    tabContents.forEach((content) => content.classList.remove("work-active"));
    tabs.forEach((t) => t.classList.remove("work-active"));

    tab.classList.add("work-active");
    targetContent.classList.add("work-active");
  });
});
/*=============== SERVICES ACCORDION ===============*/

/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/

/*=============== COPY EMAIL IN CONTACT ===============*/
const copyBtn = document.getElementById("contact-btn"),
  copyEmail = document.getElementById("contact-email").textContent;

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(copyEmail).then(() => {
    copyBtn.innerHTML = 'Email copied <i class="ri-check-line"';

    setTimeout(() => {
      copyBtn.innerHTML = 'Copy Email <i class="ri-file-copy-line"';
    }, 2000);
  });
});
/*=============== CURRENT YEAR OF THE FOOTER ===============*/
const textYear = document.getElementById("footer-year"),
  currentYear = new Date().getFullYear();

textYear.textContent = currentYear;
/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll("section[id]");

const scrollActive = () => {
  const scrollY = window.scrollY;

  sections.forEach((section) => {
    const id = section.id,
      top = section.offsetTop - 50,
      height = section.offsetHeight,
      link = document.querySelector(".nav__menu a[href*=" + id + "]");

    if (!link) return;

    link.classList.toggle(
      "active-link",
      scrollY > top && scrollY <= top + height,
    );
  });
};

window.addEventListener("scroll", scrollActive);

/*=============== CUSTOM CURSOR ===============*/
const cursor = document.querySelector(".cursor");
const canvas = document.querySelector("#cursor-trail");
const ctx = canvas.getContext("2d");

let mouse = { x: -100, y: -100 };
let cursorPosition = { x: -100, y: -100 };
let lastCursorPosition = { x: -100, y: -100 };

let particles = [];
let animationId;
let particleSpawnTimer = 0;

const isTouchDevice = window.matchMedia("(hover: none)").matches;

if (!isTouchDevice && cursor && canvas && ctx) {
  // Particle color from CSS
  const cursorRGB =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--cursor-rgb")
      .trim() || "175, 153, 235";

  // Canvas resolution
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Mouse movement
  document.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  // Create particle
  function createParticle(x, y, vx, vy) {
    particles.push({
      x,
      y,
      size: Math.random() * 3 + 1,
      opacity: 1,
      life: 1,
      decay: Math.random() * 0.025 + 0.015,
      vx,
      vy,
    });
  }

  // Click particle explosion
  document.addEventListener("click", (e) => {
    for (let i = 0; i < 14; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 1;

      createParticle(
        e.clientX,
        e.clientY,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
      );
    }
  });

  // Cursor animation
  function animateCursor() {
    // Store previous position
    lastCursorPosition.x = cursorPosition.x;
    lastCursorPosition.y = cursorPosition.y;

    // Smooth cursor movement
    cursorPosition.x += (mouse.x - cursorPosition.x) * 0.18;
    cursorPosition.y += (mouse.y - cursorPosition.y) * 0.18;

    cursor.style.left = `${cursorPosition.x}px`;
    cursor.style.top = `${cursorPosition.y}px`;

    // Calculate cursor direction
    const dx = cursorPosition.x - lastCursorPosition.x;
    const dy = cursorPosition.y - lastCursorPosition.y;

    const speed = Math.sqrt(dx * dx + dy * dy);

    // Generate particles behind the cursor
    // Generate funnel-shaped particles behind the cursor
    if (speed > 0.5) {
      particleSpawnTimer += speed;

      const angle = Math.atan2(dy, dx);

      // Direction behind the cursor
      const backX = -Math.cos(angle);
      const backY = -Math.sin(angle);

      // Perpendicular direction (spread)
      const sideX = -backY;
      const sideY = backX;

      while (particleSpawnTimer >= 3) {
        particleSpawnTimer -= 3;

        // Distance from the cursor
        const distance = Math.random() * 65 + 15;

        // Funnel gets narrower farther from the cursor
        const spread = 22 * (1 - distance / 90);

        // Random position inside the funnel
        const sideOffset = (Math.random() - 0.5) * spread * 2;

        const x = cursorPosition.x + backX * distance + sideX * sideOffset;

        const y = cursorPosition.y + backY * distance + sideY * sideOffset;

        createParticle(
          x,
          y,
          backX * Math.random() * 0.5 + (Math.random() - 0.5) * 0.3,
          backY * Math.random() * 0.5 + (Math.random() - 0.5) * 0.3,
        );
      }
    } else {
      particleSpawnTimer = 0;
    }

    // Clear canvas
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Draw particles
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life -= particle.decay;

      if (particle.life <= 0) return;

      const radius = Math.max(0, particle.size * particle.life);

      particle.opacity = Math.max(0, particle.life);

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);

      ctx.fillStyle = `rgba(${cursorRGB}, ${particle.opacity})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor = `rgba(${cursorRGB}, 0.8)`;
      ctx.fill();
    });

    // Remove dead particles
    particles = particles.filter((particle) => particle.life > 0);

    // Limit particles for performance
    if (particles.length > 250) {
      particles.splice(0, particles.length - 250);
    }

    ctx.shadowBlur = 0;

    animationId = requestAnimationFrame(animateCursor);
  }

  animateCursor();

  // Hover effects
  const interactiveElements = document.querySelectorAll(
    "a, button, input, textarea, select, [role='button']",
  );

  interactiveElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursor.classList.add("hover");
    });

    element.addEventListener("mouseleave", () => {
      cursor.classList.remove("hover");
    });
  });

  // Hide cursor when leaving the window
  document.addEventListener("mouseleave", () => {
    cursor.classList.add("hidden");
  });

  document.addEventListener("mouseenter", () => {
    cursor.classList.remove("hidden");
  });

  // Hide custom cursor over links
  const links = document.querySelectorAll("a");

  links.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      cursor.classList.add("hide-cursor");
    });

    item.addEventListener("mouseleave", () => {
      cursor.classList.remove("hide-cursor");
    });
  });
}

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2000,
  delay: 300,
  // reset: true,
});

sr.reveal(".home__image, .work__container");
sr.reveal(".home__data", { delay: 900, origin: "bottom" });
sr.reveal(".home__info", { delay: 1200, origin: "bottom" });
sr.reveal(".home__social, .home__cv", { delay: 1500 });
