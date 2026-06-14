(() => {
  "use strict";

  const orb = document.querySelector(".cursorOrb");
  const dot = document.querySelector(".cursorDot");
  let mouseX = 0,
    mouseY = 0;
  let orbX = 0,
    orbY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  function animateOrb() {
    orbX += (mouseX - orbX) * 0.1;
    orbY += (mouseY - orbY) * 0.1;
    orb.style.left = orbX + "px";
    orb.style.top = orbY + "px";
    requestAnimationFrame(animateOrb);
  }
  animateOrb();

  const hoverTargets = document.querySelectorAll(
    "a, button, .pfSkillsCard, .pfProjectCard, input, textarea, .pfChannelLink",
  );
  hoverTargets.forEach((el) => {
    el.addEventListener("mouseenter", () =>
      document.body.classList.add("cursor-hover"),
    );
    el.addEventListener("mouseleave", () =>
      document.body.classList.remove("cursor-hover"),
    );
  });

  const header = document.querySelector("header");
  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("scrolled", window.scrollY > 30);
      updateActiveDot();
      updateNavLinks();
    },
    { passive: true },
  );

  const burger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    mobileMenu.classList.toggle("open");
    document.body.style.overflow = mobileMenu.classList.contains("open")
      ? "hidden"
      : "";
  });
  document.querySelectorAll(".pfMobileNav").forEach((link) => {
    link.addEventListener("click", () => {
      burger.classList.remove("open");
      mobileMenu.classList.remove("open");
      document.body.style.overflow = "";
    });
  });

  const sectionIds = ["hero", "about", "skills", "projects", "contact"];
  const dots = document.querySelectorAll(".pfDotSection .pfSideDot");

  function updateActiveDot() {
    const scrollY = window.scrollY + window.innerHeight / 2;
    let active = 0;
    sectionIds.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) active = i;
    });
    dots.forEach((d, i) => d.classList.toggle("active", i === active));
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      const target = document.getElementById(sectionIds[i]);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  const revealEls = document.querySelectorAll(
    ".revealUp, .revealLeft, .revealRight",
  );
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" },
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const skillFills = document.querySelectorAll(".pfSkillsFill");
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const width = fill.getAttribute("data-width");
          setTimeout(() => {
            fill.style.width = width + "%";
          }, 200);
          skillObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.5 },
  );

  skillFills.forEach((f) => skillObserver.observe(f));

  function animateCounter(el, target, duration = 1800) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start);
      }
    }, 16);
  }

  const statNums = document.querySelectorAll(".pfStatNum[data-count]");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          animateCounter(el, parseInt(el.getAttribute("data-count")));
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.8 },
  );

  statNums.forEach((el) => counterObserver.observe(el));

  const typeEl = document.getElementById("typewriter");
  const phrases = [
    "interfaces that breathe.",
    "experiences that last.",
    "web apps with soul.",
    "clean, elegant code.",
  ];
  let phraseIdx = 0,
    charIdx = 0,
    deleting = false;
  const typeSpeed = 70,
    deleteSpeed = 35,
    pauseAfter = 1800,
    pauseBefore = 600;

  function typeLoop() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      typeEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(typeLoop, pauseAfter);
        return;
      }
      setTimeout(typeLoop, typeSpeed);
    } else {
      typeEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(typeLoop, pauseBefore);
        return;
      }
      setTimeout(typeLoop, deleteSpeed);
    }
  }
  setTimeout(typeLoop, 800);

  document.querySelectorAll(".tiltCard").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(1000px) rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg) translateZ(10px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll(".pfMagBtn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.28;
      const dy = (e.clientY - cy) * 0.28;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  const form = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.innerHTML;
      btn.textContent = "Sending…";
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
        form.reset();
        formSuccess.classList.add("show");
        setTimeout(() => formSuccess.classList.remove("show"), 5000);
      }, 1400);
    });
  }

  function updateNavLinks() {
    const scrollY = window.scrollY + 100;
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      const link = document.querySelector(`.pfNavLink[href="#${id}"]`);
      if (el && link) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        link.style.color =
          scrollY >= top && scrollY < bottom ? "var(--text-primary)" : "";
      }
    });
  }
})();
