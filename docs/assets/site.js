// SplitRox site: mobile menu.
(function () {
  const nav = document.querySelector("[data-nav]");
  const button = document.querySelector("[data-menu]");
  function set(open) {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open);
  }
  button.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
})();
