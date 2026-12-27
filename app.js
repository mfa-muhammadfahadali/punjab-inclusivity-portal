(() => {
  const languageToggle = document.getElementById("languageToggle");
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  let language = "en";

  function updateMobileMemberLabels() {
    const labels = language === "ur"
      ? ["ممبر آئی ڈی", "نام", "قسم", "ضلع", "حیثیت", "پروفائل"]
      : ["Member ID", "Name", "Category", "District", "Status", "Profile"];
    memberRows?.querySelectorAll("tr").forEach((row) => {
      row.querySelectorAll("td").forEach((cell, index) => {
        cell.dataset.label = labels[index] || "";
      });
    });
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
    document.querySelectorAll("[data-en][data-ur]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    document.querySelectorAll("[data-placeholder-en][data-placeholder-ur]").forEach((element) => {
      const placeholderKey = language === "ur" ? "placeholderUr" : "placeholderEn";
      element.placeholder = element.dataset[placeholderKey];
    });
    updateMobileMemberLabels();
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
  const roleFilter = document.getElementById("memberRoleFilter");
  const statusFilter = document.getElementById("memberStatusFilter");
  const memberRows = document.getElementById("memberRows");
  const resultCount = document.getElementById("memberResultCount");
  let nextMemberNumber = 5;
  function filterMembers() {
    if (!memberRows) return;
    const query = (search?.value || "").toLowerCase().trim();
    const role = roleFilter?.value || "";
    const status = statusFilter?.value || "";
    let visible = 0;
    memberRows.querySelectorAll("tr").forEach((row) => {
      const matches = row.textContent.toLowerCase().includes(query)
        && (!role || row.dataset.category === role)
        && (!status || row.dataset.status === status);
      row.hidden = !matches;
      if (matches) visible += 1;
    });
    if (resultCount) resultCount.textContent = language === "ur" ? `${visible} نمونہ ریکارڈ` : `${visible} sample records`;
  }
  [search, roleFilter, statusFilter].forEach((control) => control?.addEventListener("input", filterMembers));
  [roleFilter, statusFilter].forEach((control) => control?.addEventListener("change", filterMembers));

  function showMemberProfile(row) {
    const cells = row.querySelectorAll("td");
    const labels = language === "ur" ? ["ممبر آئی ڈی", "نام", "قسم", "ضلع", "حیثیت"] : ["Member ID", "Name", "Category", "District", "Status"];
    const profile = document.getElementById("memberProfile");
    const details = document.getElementById("memberProfileDetails");
    details.replaceChildren();
    labels.forEach((label, index) => {
      const wrap = document.createElement("div");
      const dt = document.createElement("dt"); dt.textContent = label;
      const dd = document.createElement("dd"); dd.textContent = cells[index].textContent.trim();
      wrap.append(dt, dd); details.appendChild(wrap);
    });
    profile.hidden = false;
    profile.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  memberRows?.addEventListener("click", (event) => {
    const button = event.target.closest(".profile-button");
    if (button) showMemberProfile(button.closest("tr"));
  });
  document.getElementById("closeMemberProfile")?.addEventListener("click", () => { document.getElementById("memberProfile").hidden = true; });


  // Export only currently visible fictional demo records.
  document.getElementById("exportMembers")?.addEventListener("click", () => {
    const visibleRows = [...(memberRows?.querySelectorAll("tr") || [])].filter(row => !row.hidden);
    const headings = ["Member ID", "Name", "Category", "District", "Status"];
    const csvCell = value => `"${String(value).replace(/"/g, '""')}"`;
    const lines = [headings, ...visibleRows.map(row => [...row.querySelectorAll("td")].slice(0, 5).map(cell => cell.textContent.trim()))];
    const csv = "\uFEFF" + lines.map(line => line.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csv], {type:"text/csv;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "pip-demo-members.csv";
    document.body.appendChild(link); link.click(); link.remove();
    URL.revokeObjectURL(url);
  });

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
      const statusValue = String(formData.get("status") || "Pending").trim();
      if (!name || !district || !memberRows) return;
      const memberId = `PIP-${String(nextMemberNumber).padStart(4, "0")}`;
      nextMemberNumber += 1;
      const row = document.createElement("tr");
      row.dataset.category = role;
      row.dataset.status = statusValue;
      const mobileLabels = ["Member ID", "Name", "Category", "District", "Status", "Profile"];
      const mobileLabelsUr = ["ممبر آئی ڈی", "نام", "قسم", "ضلع", "حیثیت", "پروفائل"];
      [memberId, name, role, district].forEach((value, index) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        cell.dataset.labelEn = mobileLabels[index];
        cell.dataset.labelUr = mobileLabelsUr[index];
        row.appendChild(cell);
      });
      const statusCell = document.createElement("td");
      const status = document.createElement("span");
      status.className = `table-status ${statusValue.toLowerCase()}`;
      status.textContent = statusValue;
      statusCell.dataset.labelEn = mobileLabels[4];
      statusCell.dataset.labelUr = mobileLabelsUr[4];
      statusCell.appendChild(status); row.appendChild(statusCell);
      const profileCell = document.createElement("td");
      const profileButton = document.createElement("button");
      profileButton.type = "button"; profileButton.className = "text-button profile-button";
      profileButton.textContent = language === "ur" ? "دیکھیں" : "View";
      profileCell.dataset.labelEn = mobileLabels[5];
      profileCell.dataset.labelUr = mobileLabelsUr[5];
      profileCell.appendChild(profileButton); row.appendChild(profileCell);
      memberRows.appendChild(row);
      updateMobileMemberLabels();
      demoMemberCount += 1;
      document.getElementById("adminMemberCount").textContent = String(demoMemberCount);
      document.getElementById("memberFeedback").textContent = language === "ur" ? `نمونہ ریکارڈ ${memberId} شامل ہو گیا۔` : `Sample record ${memberId} added for this session.`;
      demoMemberForm.reset();
      filterMembers();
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
  filterMembers();

  const initial = window.location.hash.replace("#", "");
  if (initial && document.getElementById(`view-${initial}`)) showView(initial);
  setLanguage("en");
})();