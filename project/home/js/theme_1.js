

(function () {
  const $ = (sel) => document.querySelector(sel);
  const body = document.body;

  const THEME_KEY  = "saveur_theme";   
  const LAYOUT_KEY = "saveur_layout";  

 
  function detectPage() {
    if (body.dataset.page) return body.dataset.page;
    const path = location.pathname.toLowerCase();
    if (path.includes("index") || path.endsWith("/"))          return "home";
    if (path.includes("htmlpage") || path.includes("page2"))   return "page2";
    if (path.includes("chef") || path.includes("page3"))       return "page3";
    if (path.includes("menu"))                                  return "menu";
    if (path.includes("form"))                                  return "form";
    return "generic";
  }


  const LAYOUT_LABELS = {
    home:    { classic: " Classic",   modern: " Immersive" },
    menu:    { classic: " Grid",      modern: " List"      },
    page2:   { classic: " Stacked",   modern: " Split"     },
    page3:   { classic: " Classic",   modern: " Modern"    },
    form:    { classic: " Card",      modern: " Full Width"},
    generic: { classic: " Classic",   modern: " Modern"    },
  };


  function injectButtons() {
    const navContainer = $(".nav-container");
    if (!navContainer) return;

    const controls = document.createElement("div");
    controls.className = "nav-controls";

   
    const themeBtn = document.createElement("button");
    themeBtn.id = "theme-toggle-btn";
    themeBtn.className = "nav-pill-btn";
    themeBtn.setAttribute("aria-label", "Toggle dark/light mode");
    controls.appendChild(themeBtn);

    
    const layoutBtn = document.createElement("button");
    layoutBtn.id = "layout-toggle-btn";
    layoutBtn.className = "nav-pill-btn";
    layoutBtn.setAttribute("aria-label", "Toggle layout");
    controls.appendChild(layoutBtn);

    navContainer.appendChild(controls);

    themeBtn.addEventListener("click", toggleTheme);
    layoutBtn.addEventListener("click", toggleLayout);
  }


  function applyTheme(theme) {
    body.classList.toggle("dark-mode",  theme === "dark");
    body.classList.toggle("light-mode", theme === "light");

    const btn = $("#theme-toggle-btn");
    if (btn) btn.textContent = theme === "dark" ? " Light" : " Dark";

    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    applyTheme(localStorage.getItem(THEME_KEY) === "dark" ? "light" : "dark");
  }


  function applyLayout(layout) {
    const page   = detectPage();
    const labels = LAYOUT_LABELS[page] || LAYOUT_LABELS.generic;

 
    body.classList.remove("layout-classic", "layout-modern");
    body.classList.add("layout-" + layout);


    const classic = document.getElementById("classic-layout");
    const modern  = document.getElementById("modern-layout");
    if (classic && modern) {
      classic.style.display = layout === "modern" ? "none"  : "block";
      modern.style.display  = layout === "modern" ? "block" : "none";
    }

    
    const btn = $("#layout-toggle-btn");
    if (btn) {
      btn.textContent = layout === "modern"
        ? labels.classic   
        : labels.modern;   
    }

    localStorage.setItem(LAYOUT_KEY, layout);
  }

  function toggleLayout() {
    applyLayout(localStorage.getItem(LAYOUT_KEY) === "modern" ? "classic" : "modern");
  }


  function initScroll() {
    const nav = $("nav");
    if (!nav) return;
    const handler = () => nav.classList.toggle("scrolled", window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
  }


  function init() {
    injectButtons();
    applyTheme(localStorage.getItem(THEME_KEY)   || "light");
    applyLayout(localStorage.getItem(LAYOUT_KEY) || "classic");
    initScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

