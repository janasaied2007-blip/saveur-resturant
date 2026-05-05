


(function () {
  
  const $ = (sel) => document.querySelector(sel);
  const body = document.body;

  
  const THEME_KEY = "saveur_theme";   
  const LAYOUT_KEY = "saveur_layout";

 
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
    layoutBtn.textContent = "Change Layout";
    layoutBtn.setAttribute("aria-label", "Toggle layout");
    controls.appendChild(layoutBtn);

    navContainer.appendChild(controls);

    
    const hasLayouts =
      document.getElementById("classic-layout") &&
      document.getElementById("modern-layout");
    if (!hasLayouts) layoutBtn.style.display = "none";

    
    themeBtn.addEventListener("click", toggleTheme);
    layoutBtn.addEventListener("click", toggleLayout);
  }


  function applyTheme(theme) {
    if (theme === "dark") {
      body.classList.add("dark-mode");
      body.classList.remove("light-mode");
    } else {
      body.classList.remove("dark-mode");
      body.classList.add("light-mode");
    }

    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.textContent = theme === "dark" ? " Light" : " Dark";

    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    const current = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  }


  function applyLayout(layout) {
    const classic = document.getElementById("classic-layout");
    const modern = document.getElementById("modern-layout");
    if (!classic || !modern) return;

    if (layout === "modern") {
      classic.style.display = "none";
      modern.style.display = "block";
    } else {
      classic.style.display = "block";
      modern.style.display = "none";
    }

    const btn = document.getElementById("layout-toggle-btn");
    if (btn)
      btn.textContent =
        layout === "modern" ? "Classic Layout" : "Modern Layout";

    localStorage.setItem(LAYOUT_KEY, layout);
  }

  function toggleLayout() {
    const current = localStorage.getItem(LAYOUT_KEY) || "classic";
    applyLayout(current === "modern" ? "classic" : "modern");
  }

 
  function init() {
    injectButtons();

    const savedTheme = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(savedTheme);

   
    const savedLayout = localStorage.getItem(LAYOUT_KEY) || "classic";
    applyLayout(savedLayout);
  }

 
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();