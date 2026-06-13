const translations = {
  sr: {
    "nav.home":"Početna","nav.articles":"Članci","nav.about":"O nama",
    "nav.contact":"Kontakt","nav.login":"Prijava","nav.register":"Registracija","nav.logout":"Odjavi se",
    "hero.dateline":"Srbija · Politika · Kultura",
    "hero.title":"Vaša dnevna doza\nistine",
    "hero.subtitle":"Novinarstvo koje pokreće razgovore. Priče koje oblikuju sutrašnjicu.",
    "hero.cta":"Istraži članke","hero.register":"Besplatna registracija",
    "ticker.label":"NAJNOVIJE",
    "ticker.1":"Parlamentarna sednica sutra u 10h \u00a0·\u00a0 ",
    "ticker.2":"Novi rekord na berzi \u00a0·\u00a0 ",
    "ticker.3":"Festival knjige otvara vrata \u00a0·\u00a0 ",
    "ticker.4":"Temperatura u porastu ove sedmice \u00a0·\u00a0 ",
    "featured.title":"Izdvojeno",
    "tag.politics":"Politika","tag.economy":"Ekonomija","tag.culture":"Kultura","tag.tech":"Tehnologija",
    "feat.1.title":"Budućnost medija u digitalnom dobu",
    "feat.1.desc":"Kako tehnologija menja način na koji konzumiramo vesti i šta to znači za demokratiju.",
    "feat.1.author":"Ana Marković",
    "feat.2.title":"Srbija i EU: Novi pregovori",
    "feat.2.desc":"Analiza poslednjih razgovora o evropskim integracijama.",
    "feat.3.title":"Beogradsko pozorište slavi 100 godina",
    "feat.3.desc":"Retrospektiva veka umetnosti i kulturnog nasleđa.",
    "feat.4.title":"Veštačka inteligencija u obrazovanju",
    "feat.4.desc":"Da li je AI promena ili pretnja školskom sistemu?",
    "paywall.title":"Želite više priča?",
    "paywall.desc":"Pristupite svim člancima besplatno — potreban je samo nalog.",
    "paywall.register":"Registruj se","paywall.login":"Prijavi se",
    "cats.title":"Rubrike",
    "footer.tagline":"Novinarstvo koje pokreće.",
    "footer.links":"Linkovi","footer.account":"Nalog","footer.rights":"Sva prava zadržana."
  },
  en: {
    "nav.home":"Home","nav.articles":"Articles","nav.about":"About",
    "nav.contact":"Contact","nav.login":"Sign In","nav.register":"Register","nav.logout":"Sign Out",
    "hero.dateline":"Serbia · Politics · Culture",
    "hero.title":"Your daily dose\nof truth",
    "hero.subtitle":"Journalism that sparks conversations. Stories that shape tomorrow.",
    "hero.cta":"Explore Articles","hero.register":"Free Registration",
    "ticker.label":"BREAKING",
    "ticker.1":"Parliamentary session tomorrow at 10am \u00a0·\u00a0 ",
    "ticker.2":"New record on the stock exchange \u00a0·\u00a0 ",
    "ticker.3":"Book festival opens its doors \u00a0·\u00a0 ",
    "ticker.4":"Temperatures rising this week \u00a0·\u00a0 ",
    "featured.title":"Featured",
    "tag.politics":"Politics","tag.economy":"Economy","tag.culture":"Culture","tag.tech":"Technology",
    "feat.1.title":"The Future of Media in the Digital Age",
    "feat.1.desc":"How technology is changing the way we consume news and what it means for democracy.",
    "feat.1.author":"Ana Markovic",
    "feat.2.title":"Serbia and EU: New Negotiations",
    "feat.2.desc":"Analysis of the latest talks on European integration.",
    "feat.3.title":"Belgrade Theatre Celebrates 100 Years",
    "feat.3.desc":"A retrospective of a century of art and cultural heritage.",
    "feat.4.title":"Artificial Intelligence in Education",
    "feat.4.desc":"Is AI a change or a threat to the school system?",
    "paywall.title":"Want more stories?",
    "paywall.desc":"Access all articles for free — you just need an account.",
    "paywall.register":"Register","paywall.login":"Sign In",
    "cats.title":"Topics",
    "footer.tagline":"Journalism that moves.",
    "footer.links":"Links","footer.account":"Account","footer.rights":"All rights reserved."
  }
};

let currentLang = localStorage.getItem("dd_lang") || "sr";

function applyTranslations(lang) {
  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!t[key]) return;
    if (key === "hero.title") {
      const parts = t[key].split("\n");
      el.innerHTML = parts[0] + "<br/><em>" + parts[1] + "</em>";
    } else {
      el.textContent = t[key];
    }
  });
  document.documentElement.lang = lang;
  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = lang === "sr" ? "EN" : "SR";
}

function toggleLang() {
  currentLang = currentLang === "sr" ? "en" : "sr";
  localStorage.setItem("dd_lang", currentLang);
  applyTranslations(currentLang);
}

function getUser() {
  return JSON.parse(sessionStorage.getItem("dd_user") || "null");
}

function checkAuth() {
  const user = getUser();
  const guestBtns     = document.getElementById("guestBtns");
  const userChip      = document.getElementById("userChip");
  const paywallBanner = document.getElementById("paywallBanner");
  const heroRegBtn    = document.getElementById("heroRegisterBtn");

  if (user) {
    if (guestBtns)  guestBtns.style.display  = "none";
    if (userChip)   userChip.style.display    = "flex";
    if (paywallBanner) paywallBanner.style.display = "none";
    if (heroRegBtn) heroRegBtn.style.display  = "none";
    document.getElementById("avatarInitial").textContent = user.ime.charAt(0).toUpperCase();
    document.getElementById("userName").textContent = user.ime;
  } else {
    if (guestBtns)  guestBtns.style.display  = "flex";
    if (userChip)   userChip.style.display    = "none";
    if (paywallBanner) paywallBanner.style.display = "block";
    if (heroRegBtn) heroRegBtn.style.display  = "inline-block";
  }
}

function logout() {
  sessionStorage.removeItem("dd_user");
  window.location.href = "../pocetna/pocetna.html";
}

function goToArticles(e) {
  if (e) e.stopPropagation();
  const user = getUser();
  if (user) {
    window.location.href = "../clanci/clanci.html";
  } else {
    window.location.href = "../login/login.html";
  }
}

function initDropdown() {
  const chip = document.getElementById("userChip");
  const wrap = document.getElementById("avatarWrap");
  if (!wrap) return;
  wrap.addEventListener("click", (e) => {
    e.stopPropagation();
    chip.classList.toggle("open");
  });
  document.addEventListener("click", () => chip.classList.remove("open"));
}

function initHamburger() {
  const btn   = document.getElementById("hamburger");
  const links = document.getElementById("navLinks");
  if (!btn) return;
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    links.classList.toggle("open");
  });
}

window.addEventListener("scroll", () => {
  const nav = document.getElementById("mainNav");
  if (nav) nav.style.boxShadow = window.scrollY > 20
    ? "0 2px 16px rgba(0,0,0,0.09)"
    : "0 1px 0 var(--border)";
});

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations(currentLang);
  checkAuth();
  initDropdown();
  initHamburger();
});