(() => {
  const languageToggle = document.getElementById("languageToggle");
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  let language = "en";

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
    document.querySelectorAll("[data-en][data-ur]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    document.querySelectorAll("[data-placeholder-en][data-placeholder-ur]").forEach((element) => {
      element.placeholder = element.dataset[`placeholder${language.toUpperCase()}`];
    });
    languageToggle.textContent = language === "en" ? "اردو" : "English";
    languageToggle.setAttribute("aria-label", language === "en" ? "Switch to Urdu" : "Switch to English");
  }

  function showView(name) {
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    const target = document.getElementById(`view-${name}`);
    if (target) {
      target.classList.add("active");
      const heading = target.querySelector("h1");
      if (heading) heading.focus?.();
      document.querySelectorAll(".nav-link").forEach((link) => {
        const active = link.dataset.view === name;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      sidebar.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      window.location.hash = name;
    }
  }

  document.querySelectorAll("[data-view], [data-view-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const name = link.dataset.view || link.dataset.viewLink;
      if (!name) return;
      event.preventDefault();
      showView(name);
    });
  });

  languageToggle.addEventListener("click", () => setLanguage(language === "en" ? "ur" : "en"));
  menuToggle.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  const search = document.getElementById("memberSearch");
  if (search) {
    search.addEventListener("input", () => {
      const query = search.value.toLowerCase().trim();
      document.querySelectorAll("#memberRows tr").forEach((row) => {
        row.hidden = !row.textContent.toLowerCase().includes(query);
      });
    });
  }

  const initial = window.location.hash.replace("#", "");
  if (initial && document.getElementById(`view-${initial}`)) showView(initial);
  setLanguage("en");
})();