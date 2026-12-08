(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 浅色 / 深色主题切换
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("rfa-theme");
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  }

  const syncIcon = () => {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.textContent = isDark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  };
  syncIcon();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("rfa-theme", next);
      syncIcon();
    });
  }

  // 可视化结果菜单切换
  document.querySelectorAll("[data-vis-menu]").forEach((menu) => {
    const buttons = menu.querySelectorAll("[data-vis-target]");
    const containerId = menu.getAttribute("data-vis-menu");
    const container = containerId ? document.getElementById(containerId) : null;
    if (!container) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-vis-target");
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        container.querySelectorAll(".vis-panel").forEach((panel) => {
          panel.classList.toggle("is-active", panel.id === targetId);
        });
      });
    });
  });

  // 一键复制 BibTeX
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const selector = btn.getAttribute("data-copy");
      const target = selector ? document.querySelector(selector) : null;
      if (!target) return;

      const text = target.textContent || "";
      const original = btn.textContent;
      const done = () => {
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      };

      try {
        await navigator.clipboard.writeText(text);
        done();
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      }
    });
  });
})();
