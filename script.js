(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const current = new URL(window.location.href);
  const path = current.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link").forEach((a) => {
    const href = a.getAttribute("href") || "";
    const target = href.split("/").pop();
    const isHome =
      (path === "" || path === "index.html") &&
      (target === "index.html" || target === "." || target === "./index.html");
    const active = isHome || (target && target === path);
    a.classList.toggle("is-active", Boolean(active));
  });
})();
