(() => {
  const nav = document.querySelector("#navLinks");
  function sync() {
    document
      .querySelectorAll('a[href="#credentials"],a[href="credentials/"]')
      .forEach((link) => {
        link.href = "credentials/";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute(
          "aria-label",
          link.textContent.trim().replace(/\s+/g, " ") + " (opens in a new tab)",
        );
      });
  }
  sync();
  if (nav)
    new MutationObserver(sync).observe(nav, { childList: true, subtree: true });
})();
