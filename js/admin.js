const $ = (selector) => document.querySelector(selector);
const splitList = (value) =>
  String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
const adminAsset = (path) => {
  const value = String(path || "");
  if (/^(https?:|data:|\/)/.test(value)) return value;
  return `../${value.replace(/^\.\//, "")}`;
};
const escapeHtml = (value) =>
  String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

let data = PortfolioStore.get();

const loginScreen = $("#loginScreen");
const dashboard = $("#dashboard");
const loginForm = $("#loginForm");
const loginMessage = $("#loginMessage");
const panelTitle = $("#panelTitle");

const showDashboard = () => {
  loginScreen.classList.add("hidden");
  dashboard.classList.remove("hidden");
  renderAll();
};

const showLogin = () => {
  dashboard.classList.add("hidden");
  loginScreen.classList.remove("hidden");
};

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const ok = PortfolioStore.login($("#username").value.trim(), $("#password").value.trim());

  if (!ok) {
    loginMessage.textContent = "User yoki password noto'g'ri.";
    return;
  }

  loginMessage.textContent = "";
  showDashboard();
});

$("#logoutBtn").addEventListener("click", () => {
  PortfolioStore.logout();
  showLogin();
});

document.querySelectorAll(".tab-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
    button.classList.add("active");

    const tab = button.dataset.tab;
    $(`#${tab}Panel`).classList.add("active");
    panelTitle.textContent = button.textContent;
  });
});

const persist = () => {
  PortfolioStore.save(data);
};

const renderStatsEditor = () => {
  $("#statsEditor").innerHTML = data.about.stats
    .map(
      (stat, index) => `
        <div class="stat-box">
          <label>Label <input type="text" data-stat="${index}" data-field="label" value="${escapeHtml(stat.label)}" /></label>
          <label>Qiymat <input type="number" data-stat="${index}" data-field="value" value="${Number(stat.value) || 0}" /></label>
          <label>Suffix <input type="text" data-stat="${index}" data-field="suffix" value="${escapeHtml(stat.suffix)}" /></label>
        </div>
      `
    )
    .join("");
};

const renderAbout = () => {
  $("#aboutParagraphs").value = data.about.paragraphs.join("\n");
  renderStatsEditor();
};

$("#aboutForm").addEventListener("submit", (event) => {
  event.preventDefault();

  data.about.paragraphs = $("#aboutParagraphs").value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  document.querySelectorAll("[data-stat]").forEach((input) => {
    const stat = data.about.stats[Number(input.dataset.stat)];
    const field = input.dataset.field;
    stat[field] = field === "value" ? Number(input.value) || 0 : input.value.trim();
  });

  persist();
  renderAbout();
});

const resetSkillForm = () => {
  $("#skillIndex").value = "";
  $("#skillForm").reset();
};

const renderSkills = () => {
  $("#skillsList").innerHTML = data.skills
    .map(
      (skill, index) => `
        <article class="item-card">
          <div class="tag-row">${(skill.icons || []).map((icon) => `<img src="${adminAsset(icon)}" alt="">`).join("")}</div>
          <h3>${escapeHtml(skill.title)}</h3>
          <p class="item-meta">${escapeHtml(skill.level)} - ${Number(skill.percent) || 0}%</p>
          <p class="item-meta">${escapeHtml((skill.icons || []).join(", ") || "Icon yo'q")}</p>
          <div class="item-actions">
            <button type="button" data-edit-skill="${index}">Tahrirlash</button>
            <button type="button" class="danger" data-delete-skill="${index}">O'chirish</button>
          </div>
        </article>
      `
    )
    .join("");
};

$("#skillForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const skill = {
    title: $("#skillTitle").value.trim(),
    level: $("#skillLevel").value.trim(),
    percent: Number($("#skillPercent").value) || 0,
    icons: splitList($("#skillIcons").value),
  };
  const index = $("#skillIndex").value;

  if (index === "") {
    data.skills.push(skill);
  } else {
    data.skills[Number(index)] = skill;
  }

  persist();
  resetSkillForm();
  renderSkills();
});

$("#cancelSkillBtn").addEventListener("click", resetSkillForm);

const resetProjectForm = () => {
  $("#projectIndex").value = "";
  $("#projectForm").reset();
};

const renderProjects = () => {
  $("#projectsList").innerHTML = data.projects
    .map(
      (project, index) => `
        <article class="item-card">
          <img class="project-thumb" src="${adminAsset(project.image)}" alt="">
          <span class="eyebrow">${escapeHtml(project.category)}</span>
          <h3>${escapeHtml(project.title)}</h3>
          <p class="item-meta">${escapeHtml(project.description)}</p>
          <div class="tag-row">${(project.tech || []).map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
          <div class="item-actions">
            <button type="button" data-edit-project="${index}">Tahrirlash</button>
            <button type="button" class="danger" data-delete-project="${index}">O'chirish</button>
          </div>
        </article>
      `
    )
    .join("");
};

$("#projectForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const project = {
    title: $("#projectTitle").value.trim(),
    category: $("#projectCategory").value.trim(),
    image: $("#projectImage").value.trim(),
    description: $("#projectDescription").value.trim(),
    tech: splitList($("#projectTech").value),
    liveUrl: $("#projectLive").value.trim(),
    githubUrl: $("#projectGithub").value.trim() || "#",
  };
  const index = $("#projectIndex").value;

  if (index === "") {
    data.projects.push(project);
  } else {
    data.projects[Number(index)] = project;
  }

  persist();
  resetProjectForm();
  renderProjects();
});

$("#cancelProjectBtn").addEventListener("click", resetProjectForm);

document.addEventListener("click", (event) => {
  const skillEdit = event.target.closest("[data-edit-skill]");
  const skillDelete = event.target.closest("[data-delete-skill]");
  const projectEdit = event.target.closest("[data-edit-project]");
  const projectDelete = event.target.closest("[data-delete-project]");

  if (skillEdit) {
    const index = Number(skillEdit.dataset.editSkill);
    const skill = data.skills[index];
    $("#skillIndex").value = index;
    $("#skillTitle").value = skill.title;
    $("#skillLevel").value = skill.level;
    $("#skillPercent").value = skill.percent;
    $("#skillIcons").value = (skill.icons || []).join(", ");
  }

  if (skillDelete && confirm("Skill o'chirilsinmi?")) {
    data.skills.splice(Number(skillDelete.dataset.deleteSkill), 1);
    persist();
    renderSkills();
  }

  if (projectEdit) {
    const index = Number(projectEdit.dataset.editProject);
    const project = data.projects[index];
    $("#projectIndex").value = index;
    $("#projectTitle").value = project.title;
    $("#projectCategory").value = project.category;
    $("#projectImage").value = project.image;
    $("#projectDescription").value = project.description;
    $("#projectTech").value = (project.tech || []).join(", ");
    $("#projectLive").value = project.liveUrl;
    $("#projectGithub").value = project.githubUrl;
  }

  if (projectDelete && confirm("Loyiha o'chirilsinmi?")) {
    data.projects.splice(Number(projectDelete.dataset.deleteProject), 1);
    persist();
    renderProjects();
  }
});

$("#settingsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  data.resumePath = $("#resumePath").value.trim();
  data.skillsIntro = $("#skillsIntro").value.trim();
  persist();
});

$("#resetBtn").addEventListener("click", () => {
  if (!confirm("Barcha admin o'zgarishlari default holatga qaytsinmi?")) return;
  data = PortfolioStore.reset();
  renderAll();
});

function renderSettings() {
  $("#resumePath").value = data.resumePath;
  $("#skillsIntro").value = data.skillsIntro;
}

function renderAll() {
  renderAbout();
  renderSkills();
  renderProjects();
  renderSettings();
}

if (PortfolioStore.isAuthed()) {
  showDashboard();
} else {
  showLogin();
}
