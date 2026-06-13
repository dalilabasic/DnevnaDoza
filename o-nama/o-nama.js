const translations = {
  sr: {
    "nav.home":"Početna","nav.articles":"Članci","nav.about":"O nama",
    "nav.contact":"Kontakt","nav.login":"Prijava","nav.register":"Registracija","nav.logout":"Odjavi se",
    "about.eyebrow":"Naša priča",
    "about.hero.title":"Novinarstvo koje\npokreće promene",
    "about.hero.lead":"Dnevna Doza je medijska kuća posvećena istinitom, odgovornom i dubinskom novinarstvu koje služi javnom interesu.",
    "about.mission.label":"Naša misija","about.mission.title":"Istina pre svega",
    "about.mission.p1":"Verujemo da informisani građani čine osnovu zdravog društva. Svaka priča prolazi kroz rigorozni urednički proces — proveravamo činjenice, čujemo sve strane i dajemo prostor kontekstu koji nedostaje.",
    "about.mission.p2":"Nezavisnost od korporativnih i političkih interesa nije samo naš princip — to je naš poslovni model. Finansiramo se isključivo pretplatom i donacijama čitalaca.",
    "about.badge.year":"Godišnje","about.badge.articles":"objavljenih priča",
    "stat.readers":"Mesečnih čitalaca","stat.journalists":"Novinara u timu",
    "stat.awards":"Novinarska priznanja","stat.founded":"Godina osnivanja",
    "about.team.title":"Redakcija",
    "team.role.1":"Glavna urednica","team.bio.1":"15 godina iskustva u istraživačkom novinarstvu. Dobitnica nagrade za slobodu štampe 2022.",
    "team.role.2":"Urednik ekonomske rubrike","team.bio.2":"Bivši analitičar Narodne banke Srbije, prati ekonomska dešavanja u regionu.",
    "team.role.3":"Novinar za kulturu i društvo","team.bio.3":"Specijalizovana za kulturnu politiku i pitanja manjinskih prava u Srbiji.",
    "about.values.title":"Naše vrednosti",
    "value.1.title":"Istina","value.1.desc":"Nikada ne objavljujemo bez proverenih činjenica i više izvora.",
    "value.2.title":"Nezavisnost","value.2.desc":"Bez vlasnika koji diktira uredničku politiku.",
    "value.3.title":"Odgovornost","value.3.desc":"Ispravljamo greške brzo i transparentno.",
    "value.4.title":"Zajednica","value.4.desc":"Naši čitaoci su partneri, ne samo potrošači sadržaja.",
    "footer.rights":"Sva prava zadržana."
  },
  en: {
    "nav.home":"Home","nav.articles":"Articles","nav.about":"About",
    "nav.contact":"Contact","nav.login":"Sign In","nav.register":"Register","nav.logout":"Sign Out",
    "about.eyebrow":"Our story",
    "about.hero.title":"Journalism that\ndrives change",
    "about.hero.lead":"Dnevna Doza is a media house dedicated to truthful, responsible, and in-depth journalism that serves the public interest.",
    "about.mission.label":"Our mission","about.mission.title":"Truth above all",
    "about.mission.p1":"We believe that informed citizens form the foundation of a healthy society. Every story goes through a rigorous editorial process — we verify facts, hear all sides, and provide the context that is missing.",
    "about.mission.p2":"Independence from corporate and political interests is not just our principle — it is our business model. We are funded exclusively by subscriptions and reader donations.",
    "about.badge.year":"Annually","about.badge.articles":"published stories",
    "stat.readers":"Monthly readers","stat.journalists":"Journalists on team",
    "stat.awards":"Press awards","stat.founded":"Year founded",
    "about.team.title":"Editorial Team",
    "team.role.1":"Editor-in-Chief","team.bio.1":"15 years of investigative journalism experience. Press freedom award winner 2022.",
    "team.role.2":"Economics Editor","team.bio.2":"Former analyst at the National Bank of Serbia, now covering regional economic developments.",
    "team.role.3":"Culture & Society Reporter","team.bio.3":"Specializes in cultural policy and minority rights issues in Serbia.",
    "about.values.title":"Our Values",
    "value.1.title":"Truth","value.1.desc":"We never publish without verified facts and multiple sources.",
    "value.2.title":"Independence","value.2.desc":"No owner dictating editorial policy.",
    "value.3.title":"Accountability","value.3.desc":"We correct mistakes quickly and transparently.",
    "value.4.title":"Community","value.4.desc":"Our readers are partners, not just content consumers.",
    "footer.rights":"All rights reserved."
  }
};

let currentLang = localStorage.getItem("dd_lang") || "sr";

function applyTranslations(lang) {
  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!t[key]) return;
    if (key === "about.hero.title") {
      const parts = t[key].split("\n");
      el.innerHTML = parts[0] + "<br/><em>" + parts[1] + "</em>";
    } else { el.textContent = t[key]; }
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

function getUser() { return JSON.parse(sessionStorage.getItem("dd_user") || "null"); }
function logout() { sessionStorage.removeItem("dd_user"); window.location.href = "../pocetna/pocetna.html"; }

function initNavbar() {
  const user = getUser();
  const guestBtns = document.getElementById("guestBtns");
  const userChip  = document.getElementById("userChip");
  if (user) {
    if (guestBtns) guestBtns.style.display = "none";
    if (userChip)  userChip.style.display  = "flex";
    const av = document.getElementById("avatarInitial");
    const un = document.getElementById("userName");
    if (av) av.textContent = user.ime.charAt(0).toUpperCase();
    if (un) un.textContent = user.ime;
  } else {
    if (guestBtns) guestBtns.style.display = "flex";
    if (userChip)  userChip.style.display  = "none";
  }
  const chip = document.getElementById("userChip");
  const wrap = document.getElementById("avatarWrap");
  if (wrap && chip) {
    wrap.addEventListener("click", e => { e.stopPropagation(); chip.classList.toggle("open"); });
    document.addEventListener("click", () => chip.classList.remove("open"));
  }
  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.getElementById("navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => { hamburger.classList.toggle("active"); navLinks.classList.toggle("open"); });
  }
}

function animateStats() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll(".dd-stat-num").forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(14px)";
    el.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
    observer.observe(el);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations(currentLang);
  initNavbar();
  animateStats();
});