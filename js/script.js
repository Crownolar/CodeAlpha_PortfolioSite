(() => {
  "use strict";

  const skills = [
    {
      name: "JavaScript",
      icon: "fa-brands fa-js",
      desc: "Modern JavaScript, DOM APIs, asynchronous patterns, and frontend application logic.",
    },
    {
      name: "React",
      icon: "fa-brands fa-react",
      desc: "Component-based interfaces, hooks, state, routing, and reusable UI architecture.",
    },
    {
      name: "Next.js",
      icon: "fa-solid fa-layer-group",
      desc: "Practical experience adapting to Next.js applications and frontend workflows.",
    },
    {
      name: "Tailwind CSS",
      icon: "fa-solid fa-wind",
      desc: "Responsive styling, utility-driven layouts, and consistent interface systems.",
    },
    {
      name: "RESTful APIs",
      icon: "fa-solid fa-plug",
      desc: "Integrating frontend applications with backend services and data workflows.",
    },
    {
      name: "Git & GitHub",
      icon: "fa-brands fa-github",
      desc: "Version control, repository workflows, collaboration, and project delivery.",
    },
    {
      name: "HTML5 & CSS3",
      icon: "fa-brands fa-html5",
      desc: "Semantic markup, responsive layouts, accessibility-minded structure, and CSS.",
    },
    {
      name: "Deployment",
      icon: "fa-solid fa-cloud-arrow-up",
      desc: "Production frontend deployment and hosting with Vercel and Surge.",
    },
  ];

  const projects = [
    {
      title: "LEADCAP",
      role: "Lead Frontend Engineer · SIWES",
      desc: "A scalable public-health surveillance platform designed to monitor, analyze, and manage lead contamination and heavy-metal exposure across regions. I worked on role-specific interfaces, sample classification logic, data-intensive workflows, pagination, and frontend performance for a system supporting 10,000+ records.",
      image: "./assets/Leadcap-profile.png",
      tags: ["01 · Flagship", "Public Health"],
      tech: ["React", "JavaScript", "Tailwind CSS", "REST APIs", "Vercel"],
      github: "https://github.com/Crownolar/LeadCap",
      live: "https://www.leadcap.ng/",
      featured: true,
      archkode: false,
    },
    {
      title: "SMAPDEV",
      role: "Independent Frontend Developer",
      desc: "A research-network platform built independently in collaboration with researchers. The platform presents research areas, outcomes, researchers, collaborations, mentorship, gallery content, and contact information. I handled the frontend implementation, stakeholder communication, and deployment, delivering the initial platform in approximately two weeks.",
      image: "./assets/smapdev.png",
      tags: ["02 · Flagship", "Research"],
      tech: ["React", "JavaScript", "Tailwind CSS", "Vite", "Vercel"],
      github: "https://github.com/Crownolar/SmapDev",
      live: "https://smap-dev.vercel.app/",
      featured: false,
      archkode: false,
    },
    {
      title: "ARCHKODE Portfolio",
      role: "Independent Developer",
      desc: "My personal portfolio site, built with vanilla HTML, CSS, and JavaScript. It uses data-driven rendering, custom cursor interactions, tilt cards, animated reveals, responsive layouts, and an EmailJS contact workflow.",
      image: "./assets/archkodePf.png",
      tags: ["Portfolio", "Vanilla JS"],
      tech: ["HTML5", "CSS3", "JavaScript", "EmailJS"],
      github: "https://github.com/Crownolar/ARCHKODE_PortfolioSite",
      live: "https://archkode-port.vercel.app/",
      featured: false,
      archkode: true,
    },
    {
      title: "Noor",
      role: "Frontend Project",
      desc: "An interactive browser-based audio experience with playback controls, persisted state, recently played items, volume controls, and responsive navigation.",
      image: "./assets/Noor.png",
      tags: ["Audio", "Web App"],
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Crownolar/CodeAlpha_MusicPlayer",
      live: "https://archkode-noor.vercel.app/",
      featured: false,
      archkode: true,
    },
    {
      title: "Cornerstone",
      role: "Frontend Project",
      desc: "A responsive interactive image gallery with filtering, lightbox viewing, keyboard navigation, touch interactions, and animated UI behaviour.",
      image: "./assets/Cornerstone.png",
      tags: ["Gallery", "Web App"],
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Crownolar/CodeAlpha_ImageGallery",
      live: "https://archkode-cornerstone.vercel.app/",
      featured: false,
      archkode: true,
    },
    {
      title: "FRED",
      role: "Frontend Engineer · Volunteer",
      desc: "Contributed to a marketplace platform intended to help local-market sellers receive orders and conduct transactions more seamlessly. Worked on seller-profile functionality, listing uploads, preview-image rendering, and seller-dashboard features in a Next.js codebase.",
      image: "./assets/fred.png",
      tags: ["Marketplace", "Volunteer"],
      tech: ["Next.js", "React", "JavaScript"],
      github: "https://github.com/myAIpathwayDev/fred_frontend",
      live: "https://www.findatfred.com/marketplace",
      featured: false,
      archkode: false,
    },
    {
      title: "CoreNet",
      role: "Frontend Engineer · Group Project",
      desc: "A group project from my 2023 learning period focused on team task management. The original deployment is no longer reliably available, but the project represents an earlier stage of my frontend development journey.",
      image: "./assets/Corenet.png",
      tags: ["Legacy", "Group Project"],
      tech: ["React", "CSS"],
      github: "https://github.com/Crownolar/CoreNet-Application",
      live: "",
      featured: false,
      archkode: true,
    },
    {
      title: "Smart Task Manager",
      role: "Frontend Project",
      desc: "A clean task management application focused on productivity, simplicity, and user-friendly interaction.",
      image: "./assets/Taskflow.png",
      tags: ["Productivity", "JavaScript"],
      tech: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/Crownolar/Smart-Task-Manager",
      live: "https://smart-taskmanager.surge.sh",
      featured: false,
      archkode: false,
    },
    {
      title: "Weathora",
      role: "Frontend Project",
      desc: "A responsive weather application using real-time API data to present location-based forecasts and weather insights.",
      image: "./assets/wapp.png",
      tags: ["API", "Weather"],
      tech: ["JavaScript", "OpenWeather API", "HTML", "CSS"],
      github: "https://github.com/Crownolar/WeatherApp",
      live: "https://weathora.surge.sh",
      featured: false,
      archkode: true,
    },
    {
      title: "Expense Tracker",
      role: "Frontend Project",
      desc: "A responsive application for tracking income and expenses with real-time balance updates and persistent local storage.",
      image: "./assets/Etracker.png",
      tags: ["Finance", "UI"],
      tech: ["React", "Tailwind CSS"],
      github: "https://github.com/Crownolar/Expense-Tracker",
      live: "https://expense-trail.surge.sh",
      featured: false,
      archkode: false,
    },
  ];

  const renderSkills = () => {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    grid.innerHTML = skills
      .map(
        (skill, i) => `
      <div class="pfSkillsCard revealUp" style="--d: ${(i * 0.08).toFixed(2)}s">
        <div class="pfSkillsIcon"><i class="${skill.icon}"></i></div>
        <h3>${skill.name}</h3>
        <p>${skill.desc}</p>
      </div>`,
      )
      .join("");
  };

  const buildProjectVisual = (project) => {
    if (project.image) {
      return `<img src="${project.image}" alt="${project.title}" loading="lazy" />`;
    }
    return `
      <div class="pfProjectImgInner" style="background:${project.gradient}">
        <i class="${project.iconClass} pfProjectIcon"></i>
      </div>`;
  };

  const renderProjects = () => {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    grid.innerHTML = projects
      .map(
        (project, i) => `
      <div class="pfProjectCard ${i === 0 ? "featured" : ""} revealUp tiltCard" style="--d: ${(i * 0.05).toFixed(2)}s">
        <div class="pfProjectImg">
          ${buildProjectVisual(project)}
          <div class="pfProjectOverlay">
            ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener" class="pfProjectLink pfMagBtn"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ""}
            ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener" class="pfProjectLink pfProjectLinkGhost pfMagBtn"><i class="fa-brands fa-github"></i> GitHub</a>` : ""}
          </div>
        </div>
        <div class="pfProjectInfo">
          <div class="pfProjectMeta">
            ${project.tags.map((t) => `<span class="pfProjectTag">${t}</span>`).join("")}
          </div>
          <h3 class="pfProjectTitle">${project.title}</h3>
          <p class="pfProjectRole">${project.role}</p>
          <p class="pfProjectDesc">${project.desc}</p>
          <div class="pfProjectStack">
            ${project.tech.map((t) => `<span>${t}</span>`).join("")}
          </div>
          ${project.archkode ? `<span class="pfArchkodeStamp">An ARCHKODE Project</span>` : ""}
        </div>
      </div>`,
      )
      .join("");
  };

  renderSkills();
  renderProjects();

  const orb = document.querySelector(".cursorOrb");
  const dot = document.querySelector(".cursorDot");
  let mouseX = 0,
    mouseY = 0,
    orbX = 0,
    orbY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  (function animateOrb() {
    orbX += (mouseX - orbX) * 0.1;
    orbY += (mouseY - orbY) * 0.1;
    orb.style.left = orbX + "px";
    orb.style.top = orbY + "px";
    requestAnimationFrame(animateOrb);
  })();

  document.addEventListener("mouseover", (e) => {
    if (
      e.target.closest(
        "a, button, .pfSkillsCard, .pfProjectCard, input, textarea",
      )
    ) {
      document.body.classList.add("cursor-hover");
    }
  });
  document.addEventListener("mouseout", (e) => {
    if (
      e.target.closest(
        "a, button, .pfSkillsCard, .pfProjectCard, input, textarea",
      )
    ) {
      document.body.classList.remove("cursor-hover");
    }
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

  const updateActiveDot = () => {
    const mid = window.scrollY + window.innerHeight / 2;
    let active = 0;
    sectionIds.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= mid) active = i;
    });
    dots.forEach((d, i) => d.classList.toggle("active", i === active));
  };

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      document
        .getElementById(sectionIds[i])
        ?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);

          entry.target
            .querySelectorAll(".pfSkillsFill")
            .forEach(observeSkillBar);
          if (entry.target.classList.contains("tiltCard"))
            addTilt(entry.target);
          if (entry.target.classList.contains("pfMagBtn")) addMag(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  const observeReveal = () => {
    document
      .querySelectorAll(".revealUp, .revealLeft, .revealRight")
      .forEach((el) => {
        revealObserver.observe(el);
      });
  };
  observeReveal();

  const skillBarObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          setTimeout(() => {
            fill.style.width = fill.dataset.width + "%";
          }, 200);
          skillBarObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.5 },
  );

  const observeSkillBar = (fill) => {
    skillBarObserver.observe(fill);
  };

  const animateCounter = (el, target, duration = 1800) => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else el.textContent = Math.floor(start);
    }, 16);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target, parseInt(entry.target.dataset.count));
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.8 },
  );

  document
    .querySelectorAll(".pfStatNum[data-count]")
    .forEach((el) => counterObserver.observe(el));

  const typeEl = document.getElementById("typewriter");
  const phrases = [
    "modern web applications.",
    "clean, responsive interfaces.",
    "user-focused digital products.",
    "real-world impact.",
  ];
  let phraseIdx = 0,
    charIdx = 0,
    deleting = false;

  const typeLoop = () => {
    const current = phrases[phraseIdx];
    typeEl.textContent = deleting
      ? current.slice(0, charIdx - 1)
      : current.slice(0, charIdx + 1);

    deleting ? charIdx-- : charIdx++;

    if (!deleting && charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    if (deleting && charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typeLoop, 600);
      return;
    }
    setTimeout(typeLoop, deleting ? 35 : 70);
  };
  setTimeout(typeLoop, 800);

  const addTilt = (card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      card.style.transform = `perspective(1000px) rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg) translateZ(10px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  };

  const addMag = (btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  };

  document.querySelectorAll(".pfMagBtn").forEach(addMag);

  const EJS = {
    publicKey: "yKCyCD_Q9lrCXxSkn",
    serviceId: "service_tacocnd",
    templateId: "template_ka4mcm7",
  };

  emailjs.init({ publicKey: EJS.publicKey });

  const form = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const formError = document.getElementById("formError");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      const origHTML = btn.innerHTML;

      btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin" style="margin-right:.5rem"></i> Sending…`;
      btn.disabled = true;
      if (formError) formError.classList.remove("show");

      const templateParams = {
        from_name: document.getElementById("fname").value.trim(),
        from_email: document.getElementById("femail").value.trim(),
        subject: document.getElementById("fsubject").value.trim(),
        message: document.getElementById("fmessage").value.trim(),
      };

      emailjs
        .send(EJS.serviceId, EJS.templateId, templateParams)
        .then(() => {
          btn.innerHTML = origHTML;
          btn.disabled = false;
          form.reset();
          formSuccess.classList.add("show");
          setTimeout(() => formSuccess.classList.remove("show"), 6000);
        })
        .catch((err) => {
          console.error("EmailJS error:", err);
          btn.innerHTML = origHTML;
          btn.disabled = false;
          if (formError) formError.classList.add("show");
          setTimeout(() => formError.classList.remove("show"), 6000);
        });
    });
  }

  const updateNavLinks = () => {
    const scrollY = window.scrollY + 100;
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      const link = document.querySelector(`.pfNavLink[href="#${id}"]`);
      if (el && link) {
        const inView =
          scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight;
        link.style.color = inView ? "var(--text-primary)" : "";
      }
    });
  };
})();
