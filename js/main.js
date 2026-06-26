const escapeHtml = (value) =>
  String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const portfolioData = window.PortfolioStore ? window.PortfolioStore.get() : null;

const renderPortfolioContent = () => {
  if (!portfolioData) return;

  const aboutText = document.querySelector(".about-text");
  if (aboutText) {
    aboutText.innerHTML = portfolioData.about.paragraphs
      .filter(Boolean)
      .map((text) => `<p>${escapeHtml(text)}</p>`)
      .join("");
  }

  const statsList = document.querySelector(".stats-list");
  if (statsList) {
    statsList.innerHTML = portfolioData.about.stats
      .map(
        (stat) =>
          `<p data-counter="${escapeHtml(stat.key)}" data-label="${escapeHtml(stat.label)}" data-target="${Number(stat.value) || 0}" data-suffix="${escapeHtml(stat.suffix)}"><strong>${escapeHtml(stat.label)}:</strong> ${Number(stat.value) || 0}${escapeHtml(stat.suffix)}</p>`
      )
      .join("");
  }

  const skillsIntro = document.querySelector(".skills-intro h3");
  if (skillsIntro) {
    skillsIntro.textContent = portfolioData.skillsIntro;
  }

  const skillsGrid = document.querySelector(".skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = portfolioData.skills
      .map((skill) => {
        const icons = (skill.icons || [])
          .filter(Boolean)
          .map((icon) => `<img src="${escapeHtml(icon)}" alt="${escapeHtml(skill.title)} icon">`)
          .join("");

        return `
          <div class="skill-card" data-level="${Number(skill.percent) || 70}">
            <div class="skill-icon">${icons}</div>
            <div>
              <h3 class="skill-title">${escapeHtml(skill.title)}</h3>
              <p class="skill-level">${escapeHtml(skill.level)}</p>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const projectsGrid = document.querySelector(".projects-grid");
  if (projectsGrid) {
    projectsGrid.innerHTML = portfolioData.projects
      .map((project) => {
        const tech = (project.tech || [])
          .filter(Boolean)
          .map((item) => `<span class="tech-tag">${escapeHtml(item)}</span>`)
          .join("");

        return `
          <div class="project-card animate-on-scroll">
            <div class="project-image">
              <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview">
            </div>
            <div class="project-content">
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-description">${escapeHtml(project.description)}</p>
              <div class="project-tech">${tech}</div>
              <div class="project-links">
                <a href="${escapeHtml(project.liveUrl || "#")}" class="project-link">Ko'rish -></a>
                <a href="${escapeHtml(project.githubUrl || "#")}" class="project-link">GitHub</a>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }
};

renderPortfolioContent();

// Scroll indicator
window.addEventListener("scroll", () => {
  const scrollIndicator = document.getElementById("scrollIndicator");
  const scrollPercent =
    (window.scrollY /
      (document.documentElement.scrollHeight - window.innerHeight)) *
    100;
  scrollIndicator.style.width = scrollPercent + "%";
});

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    if (this.getAttribute("href") === "#") {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Animate on scroll
const animateOnScroll = () => {
  const elements = document.querySelectorAll(".animate-on-scroll, .skill-card");
  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("animated");
    }
  });
};

window.addEventListener("scroll", animateOnScroll);
animateOnScroll(); // Run on page load

// Form submission
document
  .querySelector(".contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // Form animation
    const button = this.querySelector(".submit-button");
    const originalText = button.textContent;

    button.textContent = "Yuborilmoqda...";
    button.style.background = "#10b981";

    // Simulate form submission
    setTimeout(() => {
      button.textContent = "Yuborildi!";
      setTimeout(() => {
        button.textContent = originalText;
        button.style.background = "";
        this.reset();
      }, 2000);
    }, 1500);
  });

// Typing effect for hero title
const heroTitle = document.querySelector(".hero-title");
const titleText = heroTitle.textContent.trim();
heroTitle.innerHTML = "";

let i = 0;
const typeWriter = () => {
  if (i < titleText.length) {
    heroTitle.innerHTML += titleText.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  } else {
    // Add blinking cursor
    heroTitle.innerHTML += '<span class="cursor">|</span>';
    // Remove cursor after 3 seconds
    setTimeout(() => {
      const cursor = heroTitle.querySelector(".cursor");
      if (cursor) cursor.remove();
    }, 3000);
  }
};

// Start typing effect after page load
setTimeout(typeWriter, 1000);

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");
  const heroContent = document.querySelector(".hero-content");

  if (hero && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
    hero.style.opacity = 1 - scrolled / window.innerHeight;
  }
});

// Counter animation for about section
const animateCounters = () => {
  const counters = Array.from(document.querySelectorAll("[data-counter]")).map((element) => ({
    element,
    label: element.dataset.label || "",
    target: Number(element.dataset.target) || 0,
    suffix: element.dataset.suffix || "",
  }));

  counters.forEach((counter, index) => {
    let count = 0;
    const increment = counter.target / 50;

    const timer = setInterval(() => {
      count += increment;
      if (count >= counter.target) {
        count = counter.target;
        clearInterval(timer);
      }

      counter.element.innerHTML = `<strong>${counter.label}:</strong> ${Math.floor(count)}${counter.suffix}`;
    }, 50);
  });
};

// Trigger counter animation when about section is visible
const aboutSection = document.querySelector(".about");
const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setTimeout(animateCounters, 500);
      aboutObserver.unobserve(entry.target);
    }
  });
});

if (aboutSection) {
  aboutObserver.observe(aboutSection);
}

// Add dynamic background particles
const createParticle = () => {
  const particle = document.createElement("div");
  particle.style.position = "absolute";
  particle.style.width = "4px";
  particle.style.height = "4px";
  particle.style.background = "rgba(37, 99, 235, 0.3)";
  particle.style.borderRadius = "50%";
  particle.style.pointerEvents = "none";
  particle.style.left = Math.random() * window.innerWidth + "px";
  particle.style.top = window.innerHeight + "px";
  particle.style.transition = "all 10s linear";

  document.body.appendChild(particle);

  setTimeout(() => {
    particle.style.top = "-10px";
    particle.style.opacity = "0";
  }, 100);

  setTimeout(() => {
    particle.remove();
  }, 10000);
};

// Create particles periodically
setInterval(createParticle, 3000);

// Add cursor trail effect
const cursorTrail = [];
const maxTrailLength = 10;

document.addEventListener("mousemove", (e) => {
  cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });

  if (cursorTrail.length > maxTrailLength) {
    cursorTrail.shift();
  }

  // Remove old trail elements
  document.querySelectorAll(".cursor-trail").forEach((el) => {
    if (Date.now() - el.dataset.time > 1000) {
      el.remove();
    }
  });

  // Create new trail element
  if (cursorTrail.length > 1) {
    const trail = document.createElement("div");
    trail.className = "cursor-trail";
    trail.dataset.time = Date.now();
    trail.style.position = "fixed";
    trail.style.left = e.clientX + "px";
    trail.style.top = e.clientY + "px";
    trail.style.width = "8px";
    trail.style.height = "8px";
    trail.style.background = "rgba(37, 99, 235, 0.5)";
    trail.style.borderRadius = "50%";
    trail.style.pointerEvents = "none";
    trail.style.zIndex = "9999";
    trail.style.transform = "translate(-50%, -50%)";
    trail.style.transition = "all 0.5s ease-out";

    document.body.appendChild(trail);

    setTimeout(() => {
      trail.style.opacity = "0";
      trail.style.transform = "translate(-50%, -50%) scale(0)";
    }, 50);
  }
});

// Add CSS for cursor animation
const cursorStyle = document.createElement("style");
cursorStyle.textContent = `
            .cursor {
                animation: blink 1s infinite;
                color: var(--cyan);
            }
            
            @keyframes blink {
                0%, 50% { opacity: 1; }
                51%, 100% { opacity: 0; }
            }
            
            .cursor-trail {
                animation: fadeOut 0.5s ease-out forwards;
            }
            
            @keyframes fadeOut {
                to {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0);
                }
            }
        `;
document.head.appendChild(cursorStyle);

// Add intersection observer for better performance
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animated");
    }
  });
}, observerOptions);

document.querySelectorAll(".animate-on-scroll").forEach((el) => {
  observer.observe(el);
});

// Add loading screen
const loadingScreen = document.createElement("div");
loadingScreen.id = "loading";
loadingScreen.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                        background: linear-gradient(135deg, var(--primary-blue), var(--cyan)); 
                        display: flex; align-items: center; justify-content: center; 
                        z-index: 10000; color: white; font-size: 2rem; font-weight: 600;">
                <div style="text-align: center;">
                    <div style="width: 50px; height: 50px; border: 3px solid rgba(255,255,255,0.3); 
                                border-top: 3px solid white; border-radius: 50%; 
                                animation: spin 1s linear infinite; margin: 0 auto 1rem;"></div>
                    <div>Yuklanmoqda...</div>
                </div>
            </div>
        `;

const spinStyle = document.createElement("style");
spinStyle.textContent = `
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
document.head.appendChild(spinStyle);
document.body.appendChild(loadingScreen);

// Remove loading screen after page loads
window.addEventListener("load", () => {
  setTimeout(() => {
    loadingScreen.style.opacity = "0";
    setTimeout(() => {
      loadingScreen.remove();
    }, 500);
  }, 1000);
});

console.log("Portfolio loaded successfully!");

// Dark Mode funksiyasi
const themeToggle = document.getElementById("themeToggle");
const themeLabels = document.querySelectorAll(".theme-label");
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

// Mavjud tema ni tekshirish
const currentTheme =
  localStorage.getItem("theme") ||
  (prefersDarkScheme.matches ? "dark" : "light");

// Tema ni o'rnatish
if (currentTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.setAttribute("aria-pressed", "true");
  themeLabels[0].style.opacity = "0.5";
  themeLabels[1].style.opacity = "1";
} else {
  document.documentElement.setAttribute("data-theme", "light");
  themeToggle.setAttribute("aria-pressed", "false");
  themeLabels[0].style.opacity = "1";
  themeLabels[1].style.opacity = "0.5";
}

// Tema ni almashtirish
themeToggle.addEventListener("click", () => {
  let theme = document.documentElement.getAttribute("data-theme");
  themeToggle.classList.remove("is-switching");
  void themeToggle.offsetWidth;
  themeToggle.classList.add("is-switching");

  if (theme === "light") {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    themeToggle.setAttribute("aria-pressed", "true");
    themeLabels[0].style.opacity = "0.5";
    themeLabels[1].style.opacity = "1";

    // Dark mode ga o'tganda animatsiya
    document.body.classList.add("theme-changing");
    setTimeout(() => {
      document.body.classList.remove("theme-changing");
    }, 1000);
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    themeToggle.setAttribute("aria-pressed", "false");
    themeLabels[0].style.opacity = "1";
    themeLabels[1].style.opacity = "0.5";

    // Light mode ga o'tganda animatsiya
    document.body.classList.add("theme-changing");
    setTimeout(() => {
      document.body.classList.remove("theme-changing");
    }, 1000);
  }

  setTimeout(() => {
    themeToggle.classList.remove("is-switching");
  }, 450);
});

// Mobile menyu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.querySelector(".nav-links");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenuBtn.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Navbar linklariga bosganda mobil menyuni yopish
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuBtn.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// Scroll animatsiyalarini yanada takomillashtirish
const enhancedAnimateOnScroll = () => {
  const elements = document.querySelectorAll(".animate-on-scroll, .skill-card");
  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("animated");

      // Progress barlarni to'ldirish
      if (element.classList.contains("skill-card")) {
        const progressBar = element.querySelector(".skill-progress-bar");
        if (progressBar) {
          const width = `${element.dataset.level || 70}%`;

          setTimeout(() => {
            progressBar.style.width = width;
          }, 300);
        }
      }
    }
  });
};

// Progress barlar uchun HTML strukturani o'zgartirish
document.querySelectorAll(".skill-card").forEach((card) => {
  const progressHtml = `
                <div class="skill-progress">
                    <div class="skill-progress-bar"></div>
                </div>
            `;
  card.insertAdjacentHTML("beforeend", progressHtml);
});

// Yangilangan scroll animatsiyasi
window.addEventListener("scroll", enhancedAnimateOnScroll);
enhancedAnimateOnScroll();

// Loyiha kartalarini kuchliroq UI elementlari bilan boyitish
document.querySelectorAll(".project-card").forEach((card) => {
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const projectImage = card.querySelector(".project-image");
  const projectContent = card.querySelector(".project-content");
  const projectTitle = card.querySelector(".project-title");
  const projectLinks = card.querySelectorAll(".project-link");
  const index = projectCards.indexOf(card) + 1;
  const category = portfolioData?.projects?.[index - 1]?.category || "Web App";

  if (projectImage && !projectImage.querySelector(".project-number")) {
    projectImage.insertAdjacentHTML("beforeend", `<span class="project-number">${String(index).padStart(2, "0")}</span>`);
  }

  if (projectContent && projectTitle && !projectContent.querySelector(".project-category")) {
    projectTitle.insertAdjacentHTML("beforebegin", `<span class="project-category">${escapeHtml(category)}</span>`);
  }

  projectLinks.forEach((link, linkIndex) => {
    if (link.getAttribute("href") !== "#") {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
    }
    link.textContent = linkIndex === 0 ? "Ko'rish ->" : "GitHub";
    if (linkIndex === 1) {
      link.classList.add("secondary");
    }
  });
});

// Tema o'zgarishida ajoyib effekt
const themeChangeStyle = document.createElement("style");
themeChangeStyle.textContent = `
            .theme-changing {
                animation: themeFade 0.35s ease;
            }
            
            @keyframes themeFade {
                0% { filter: saturate(1); }
                50% { filter: saturate(1.08); }
                100% { filter: saturate(1); }
            }
            
            body {
                transition: background-color 0.35s ease, color 0.35s ease;
            }
        `;
document.head.appendChild(themeChangeStyle);

// Floating elementlarni ko'paytirish
function createFloatingElements() {
  const heroSection = document.querySelector(".hero");
  for (let i = 0; i < 8; i++) {
    const element = document.createElement("div");
    element.classList.add("floating-element");

    // Tasodifiy o'lcham va joylashuv
    const size = Math.random() * 60 + 40;
    const top = Math.random() * 80 + 10;
    const left = Math.random() * 80 + 10;
    const animationDelay = Math.random() * 8;

    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    element.style.top = `${top}%`;
    element.style.left = `${left}%`;
    element.style.animationDelay = `-${animationDelay}s`;
    element.style.opacity = Math.random() * 0.4 + 0.1;

    heroSection.appendChild(element);
  }
}

createFloatingElements();

// Kontekst menyusini o'chirish (o'ng tugma bosilganda)
document.addEventListener("contextmenu", (e) => {
  e.preventDefault();

  // Maxsus xabar ko'rsatish
  const message = document.createElement("div");
  message.textContent =
    "Portfolio kodini ko'rish uchun GitHubga tashrif buyuring!";
  message.style.position = "fixed";
  message.style.top = e.clientY + "px";
  message.style.left = e.clientX + "px";
  message.style.background = "var(--primary-blue)";
  message.style.color = "white";
  message.style.padding = "10px 15px";
  message.style.borderRadius = "5px";
  message.style.zIndex = "10000";
  message.style.fontSize = "14px";
  message.style.transform = "translateX(-50%)";
  message.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";

  document.body.appendChild(message);

  setTimeout(() => {
    message.style.opacity = "0";
    message.style.transition = "opacity 0.5s ease";
    setTimeout(() => {
      document.body.removeChild(message);
    }, 500);
  }, 2000);
});

console.log("Dark mode va yangi animatsiyalar muvaffaqiyatli qo'shildi!");







function handleFabClick() {
    // resume.pdf ni ochish
    window.open(portfolioData?.resumePath || "./images/JafarJabborovResume.pdf", "_blank"); 
    // "_blank" => yangi oynada ochadi
}

// FAB elementini topamiz va event qo‘shamiz
const fab = document.querySelector('.fab');
fab.addEventListener('click', function(e) {
    e.preventDefault();
    handleFabClick();

    // Click animatsiyasi
    this.style.transform = 'scale(0.9)';
    setTimeout(() => {
        this.style.transform = '';
    }, 150);
});

// Scroll holati (agar kerak bo‘lsa qoldirishingiz mumkin)
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const fab = document.querySelector('.fab');
    
    if (scrollTop > lastScrollTop) {
        fab.style.transform = 'translateY(0) scale(1)';
    } else {
        fab.style.transform = 'translateY(0) scale(1)';
    }
    lastScrollTop = scrollTop;
});

