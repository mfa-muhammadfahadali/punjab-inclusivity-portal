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

  // Demo-only admin interactions. Nothing is sent to a server or stored persistently.
  const demoMemberForm = document.getElementById("demoMemberForm");
  const demoAnnouncementForm = document.getElementById("demoAnnouncementForm");
  const draftList = document.getElementById("draftList");
  let demoMemberCount = 4;
  let drafts = [];

  if (demoMemberForm) {
    demoMemberForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(demoMemberForm);
      const name = String(formData.get("name") || "").trim();
      const role = String(formData.get("role") || "").trim();
      const district = String(formData.get("district") || "").trim();
      if (!name || !district) return;
      const row = document.createElement("tr");
      [name, role, district].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const statusCell = document.createElement("td");
      const status = document.createElement("span");
      status.className = "table-status";
      status.textContent = "Demo";
      statusCell.appendChild(status);
      row.appendChild(statusCell);
      document.getElementById("memberRows").appendChild(row);
      demoMemberCount += 1;
      document.getElementById("adminMemberCount").textContent = String(demoMemberCount);
      document.getElementById("memberFeedback").textContent = language === "ur" ? "نمونہ ریکارڈ اس سیشن میں شامل ہو گیا۔" : "Sample record added for this session.";
      demoMemberForm.reset();
    });
  }

  function renderDrafts() {
    draftList.replaceChildren();
    document.getElementById("draftCount").textContent = String(drafts.length);
    if (!drafts.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = language === "ur" ? "ابھی کوئی مسودہ تیار نہیں ہوا۔" : "No drafts created yet.";
      draftList.appendChild(empty);
      return;
    }
    drafts.forEach((draft) => {
      const item = document.createElement("article");
      item.className = "draft-item";
      const title = document.createElement("strong");
      title.textContent = draft.title;
      const body = document.createElement("p");
      body.textContent = draft.body;
      const meta = document.createElement("small");
      meta.textContent = language === "ur" ? "مقامی نمونہ مسودہ، شائع نہیں ہوا" : "Local demo draft, not published";
      item.append(title, body, meta);
      draftList.appendChild(item);
    });
  }

  if (demoAnnouncementForm) {
    demoAnnouncementForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(demoAnnouncementForm);
      const title = String(formData.get("title") || "").trim();
      const body = String(formData.get("body") || "").trim();
      if (!title || !body) return;
      drafts.unshift({ title, body });
      renderDrafts();
      document.getElementById("announcementFeedback").textContent = language === "ur" ? "مسودہ صرف اس سیشن کے لیے تیار ہو گیا۔" : "Draft created for this session only.";
      demoAnnouncementForm.reset();
    });
  }
  renderDrafts();

  const initial = window.location.hash.replace("#", "");
  if (initial && document.getElementById(`view-${initial}`)) showView(initial);
  setLanguage("en");
})();