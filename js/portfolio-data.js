(function () {
  const STORAGE_KEY = "jafar_portfolio_data";
  const AUTH_KEY = "jafar_admin_auth";

  const defaultData = {
    about: {
      paragraphs: [
        "Salom! Men Ja'far Jabborov Frontend Developer sifatida 1+ yil tajribaga egaman. Zamonaviy JavaScript kutubxonalari va frameworklar bilan ishlashni yaxshi bilaman.",
        "Mening maqsadim - har bir loyiha uchun eng yaxshi foydalanuvchi foydalanishi mumkin bo'lgan talablarni yaratish va zamonaviy dizayn prinsiplarini qo'llash.",
        "Responsiv dizayn, animatsiyalar va performance optimizatsiya - mening asosiy yo'nalishlarim.",
      ],
      stats: [
        { key: "experience", label: "Tajriba", value: 1, suffix: "+ yil" },
        { key: "projects", label: "Loyihalar", value: 5, suffix: "+ muvaffaqiyatli" },
        { key: "clients", label: "Mijozlar", value: 5, suffix: "+ xursand" },
        { key: "tech", label: "Texnologiyalar", value: 10, suffix: "+ zamonaviy" },
      ],
    },
    skillsIntro:
      "Frontend interfeyslarni tez, toza va responsiv qurish uchun ishlatadigan asosiy vositalarim.",
    resumePath: "./images/Professional Modern CV Resume.pdf",
    skills: [
      { title: "HTML 5", level: "Expert daraja", percent: 95, icons: ["./images/icons/html.webp"] },
      { title: "CSS / SCSS", level: "Expert daraja", percent: 95, icons: ["./images/icons/css.png", "./images/icons/sass.webp"] },
      { title: "Responsive Design", level: "Expert daraja", percent: 95, icons: ["./images/icons/responsiv.webp"] },
      { title: "Tailwind / Bootstrap", level: "Expert daraja", percent: 95, icons: ["./images/icons/tailwind.jpeg", "./images/icons/bootstrap.png"] },
      { title: "JavaScript / TypeScript", level: "Ilg'or daraja", percent: 85, icons: ["./images/icons/javascript.png", "./images/icons/typescript.webp"] },
      { title: "Build Tools", level: "Webpack, Vite", percent: 80, icons: ["./images/icons/tools.webp"] },
      { title: "React.js", level: "Expert daraja", percent: 95, icons: ["./images/icons/reactjs.png"] },
      { title: "Redux Toolkit", level: "Ilg'or daraja", percent: 85, icons: ["./images/icons/redux.png"] },
      { title: "Zustand", level: "Pro daraja", percent: 88, icons: ["./images/icons/zustand.png"] },
      { title: "Material UI", level: "Pro daraja", percent: 88, icons: ["./images/icons/material_ui.svg"] },
      { title: "Ant Design", level: "Pro daraja", percent: 88, icons: ["./images/icons/ant-design.svg"] },
    ],
    projects: [
      {
        title: "Talim Platform",
        category: "Education",
        description: "Zamonaviy onlayn talim platformasi React va Node.js yordamida yaratilgan",
        image: "./images/images/app-1.jpg",
        tech: ["React", "Redux", "Tailwind"],
        liveUrl: "https://online-platforma.vercel.app/",
        githubUrl: "https://github.com/jafarsenior/online-platforma",
      },
      {
        title: "NORNLIGHT Platform",
        category: "E-commerce",
        description: "Zamonaviy onlayn chiroqlar do'koni platformasi React va Node.js yordamida yaratilgan",
        image: "./images/images/norn.webp",
        tech: ["React.js", "Redux Toolkit", "SCSS"],
        liveUrl: "https://norn-light0605.vercel.app/",
        githubUrl: "https://github.com/jafarsenior/online-platforma",
      },
      {
        title: "AliExpress",
        category: "Marketplace",
        description: "Zamonaviy marketplace interfeysi React yordamida yaratilgan",
        image: "./images/images/AliExpress.webp",
        tech: ["React.js", "DummyJSON", "SCSS"],
        liveUrl: "https://ali-expres.vercel.app/",
        githubUrl: "https://github.com/jafarsenior/online-platforma",
      },
      {
        title: "Sanoat Portal",
        category: "Industry",
        description: "Zamonaviy onlayn sanoat platformasi React va Node.js yordamida yaratilgan",
        image: "./images/images/sanoat.webp",
        tech: ["React.js", "Redux", "Tailwind", "Node.js"],
        liveUrl: "https://sanoat-project.vercel.app/",
        githubUrl: "https://github.com/jafarsenior/online-platforma",
      },
      {
        title: "Iphone",
        category: "Product",
        description: "Zamonaviy onlayn telefon platformasi React yordamida yaratilgan",
        image: "./images/images/app-2.jpg",
        tech: ["React.js", "Redux", "CSS"],
        liveUrl: "https://iphone-sigma.vercel.app/",
        githubUrl: "https://github.com/jafarsenior/online-platforma",
      },
      {
        title: "Mebel",
        category: "Furniture",
        description: "Zamonaviy onlayn mebel platformasi React yordamida yaratilgan",
        image: "./images/images/mebel.webp",
        tech: ["React.js", "Redux", "SCSS"],
        liveUrl: "https://mebel-ashen.vercel.app/",
        githubUrl: "https://github.com/jafarsenior/online-platforma",
      },
      {
        title: "TO-DO-LIST",
        category: "Productivity",
        description: "Vazifalarni boshqarish uchun zamonaviy React platforma yaratilgan",
        image: "./images/images/todo.webp",
        tech: ["React.js", "Redux", "Bootstrap"],
        liveUrl: "https://react-toolkit-theta.vercel.app/",
        githubUrl: "#",
      },
      {
        title: "Library",
        category: "Library",
        description: "Zamonaviy onlayn Library platforma HTML, CSS va JavaScript yordamida yaratilgan",
        image: "./images/images/books-1.jpg",
        tech: ["HTML", "CSS", "JavaScript"],
        liveUrl: "https://library-lime-tau.vercel.app/",
        githubUrl: "https://github.com/jafarsenior/Library",
      },
    ],
  };

  const clone = (value) => JSON.parse(JSON.stringify(value));

  const read = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return stored ? { ...clone(defaultData), ...stored } : clone(defaultData);
    } catch (error) {
      return clone(defaultData);
    }
  };

  const write = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  window.PortfolioStore = {
    authKey: AUTH_KEY,
    defaults: clone(defaultData),
    get: read,
    save: write,
    reset() {
      localStorage.removeItem(STORAGE_KEY);
      return read();
    },
    isAuthed() {
      return localStorage.getItem(AUTH_KEY) === "true";
    },
    login(username, password) {
      const ok = username === "Jafar" && password === "Jafar0605";
      if (ok) {
        localStorage.setItem(AUTH_KEY, "true");
      }
      return ok;
    },
    logout() {
      localStorage.removeItem(AUTH_KEY);
    },
  };
})();
