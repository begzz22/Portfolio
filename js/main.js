const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
const buttonToggler = document.getElementById("theme-toggle-button");
const filters = document.querySelectorAll(".portfolio-filter");
const items = document.querySelectorAll(".portfolio-item");
const carousel = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");
const settingsBtn = document.getElementById("settings-toggle");
const sidebar = document.getElementById("settings-sidebar");
const closeBtn = document.getElementById("close-settings");
const overlay = document.getElementById("settings-overlay");
const fontOptions = document.querySelectorAll(".font-option");
const fonts = {
  tajawal: "'Tajawal', sans-serif",
  cairo: "'Cairo', sans-serif",
  alexandria: "'Alexandria', sans-serif",
};
const colors = [
  {
    name: "Purple Blue",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#ec4899",
  },
  {
    name: "Pink Orange",
    primary: "#ec4899",
    secondary: "#f97316",
    accent: "#f59e0b",
  },
  {
    name: "Green Emerald",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#22c55e",
  },
  {
    name: "Blue Cyan",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#0ea5e9",
  },
  {
    name: "Red Rose",
    primary: "#ef4444",
    secondary: "#f43f5e",
    accent: "#fb7185",
  },
  {
    name: "Amber Orange",
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#fbbf24",
  },
];
const grid = document.getElementById("theme-colors-grid");

// Nav scrollspy
window.addEventListener("scroll", () => {
  let currentSection = "";
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 100) {
      currentSection = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

// dark & light theme
buttonToggler.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});

// nav & tabs
filters[0].classList.add("active");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((btn) => {
      btn.classList.remove("active");
    });

    filter.classList.add("active");

    const value = filter.dataset.filter;

    items.forEach((item) => {
      const category = item.dataset.category;

      if (value === "all" || value === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// carousel
let currentIndex = 0;
function updateCarousel() {
  const cardWidth = cards[0].offsetWidth;

  carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;

  indicators.forEach((indicator, index) => {
    indicator.setAttribute("aria-selected", "false");

    if (index === currentIndex) {
      indicator.setAttribute("aria-selected", "true");
    }
  });

  indicators.forEach((indicator) => {
    indicator.classList.remove("bg-accent", "scale-125");
  });

  if (indicators[currentIndex]) {
    indicators[currentIndex].classList.add("bg-accent", "scale-125");
  }
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex > cards.length - 3) {
    currentIndex = 0;
  }
  updateCarousel();
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = cards.length - 3;
  }

  updateCarousel();
});

updateCarousel();

// sidebar

// open sidebar
settingsBtn.addEventListener("click", () => {
  sidebar.classList.remove("translate-x-full");
  sidebar.classList.add("translate-x-0");

  overlay.classList.remove("opacity-0", "invisible");
  overlay.classList.add("opacity-100", "visible");

  sidebar.setAttribute("aria-hidden", "false");
  settingsBtn.setAttribute("aria-expanded", "true");
});

// close sidebar
function closeSidebar() {
  sidebar.classList.remove("translate-x-0");
  sidebar.classList.add("translate-x-full");

  overlay.classList.remove("opacity-100", "visible");
  overlay.classList.add("opacity-0", "invisible");

  sidebar.setAttribute("aria-hidden", "true");
  settingsBtn.setAttribute("aria-expanded", "false");
}

closeBtn.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

// font changer
fontOptions.forEach((option) => {
  option.addEventListener("click", () => {
    fontOptions.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-checked", "false");
    });
    option.classList.add("active");
    option.setAttribute("aria-checked", "true");

    const selectedFont = option.dataset.font;

    document.body.style.fontFamily = fonts[selectedFont];

    localStorage.setItem("font", selectedFont);
  });
});

const savedFont = localStorage.getItem("font");

if (savedFont) {
  document.body.style.fontFamily = fonts[savedFont];

  fontOptions.forEach((option) => {
    if (option.dataset.font === savedFont) {
      option.classList.add("active");
      option.setAttribute("aria-checked", "true");
    }
  });
}

// colors

const savedTheme = JSON.parse(localStorage.getItem("theme"));

colors.forEach((color) => {
  const btn = document.createElement("button");

  btn.className =
    "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";

  btn.title = color.name;

  btn.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary})`;

  if (
    savedTheme &&
    savedTheme.primary === color.primary &&
    savedTheme.secondary === color.secondary
  ) {
    btn.classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );
  }

  btn.addEventListener("click", () => {
    document.documentElement.style.setProperty(
      "--color-primary",
      color.primary,
    );

    document.documentElement.style.setProperty(
      "--color-secondary",
      color.secondary,
    );

    document.documentElement.style.setProperty("--color-accent", color.accent);

    document.querySelectorAll("#theme-colors-grid button").forEach((button) => {
      button.classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );
    });

    btn.classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );

    localStorage.setItem("theme", JSON.stringify(color));
  });

  grid.appendChild(btn);
});

if (savedTheme) {
  document.documentElement.style.setProperty(
    "--color-primary",
    savedTheme.primary,
  );

  document.documentElement.style.setProperty(
    "--color-secondary",
    savedTheme.secondary,
  );

  document.documentElement.style.setProperty(
    "--color-accent",
    savedTheme.accent,
  );
}

// Reset
const resetBtn = document.getElementById("reset-settings");

resetBtn.addEventListener("click", () => {
  const defaultTheme = colors[0];

  document.documentElement.style.setProperty("--color-primary", "#6366f1");

  document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");

  document.documentElement.style.setProperty("--color-accent", "#ec4899");

  localStorage.setItem("theme", JSON.stringify(defaultTheme));

  document
    .querySelectorAll("#theme-colors-grid button")
    .forEach((button, index) => {
      button.classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );

      if (index === 0) {
        button.classList.add(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "ring-offset-white",
          "dark:ring-offset-slate-900",
        );
      }
    });
});

// Scroll to top button
const scrollTopBtn = document.getElementById("scroll-to-top");
const footer = document.getElementById("footer");

window.addEventListener("scroll", () => {
  const footerPosition = footer.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (footerPosition < windowHeight) {
    scrollTopBtn.classList.remove("opacity-0", "invisible");
    scrollTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollTopBtn.classList.remove("opacity-100", "visible");
    scrollTopBtn.classList.add("opacity-0", "invisible");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
