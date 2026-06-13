const translations = {
  sr: {
    "nav.home":"Početna","nav.articles":"Članci","nav.about":"O nama",
    "nav.contact":"Kontakt","nav.login":"Prijava","nav.register":"Registracija","nav.logout":"Odjavi se",
    "contact.title":"Stupite u kontakt","contact.subtitle":"Tu smo da čujemo vaše priče, sugestije i pitanja.",
    "contact.name":"Ime i prezime","contact.name.ph":"Vaše ime i prezime",
    "contact.email":"Email adresa","contact.email.ph":"vas@email.com",
    "contact.topic":"Tema poruke","contact.topic.default":"Izaberite temu...",
    "contact.topic.1":"Prijavite priču / savest novinara",
    "contact.topic.2":"Ispravka objavljenog teksta",
    "contact.topic.3":"Poslovna saradnja","contact.topic.4":"Ostalo",
    "contact.message":"Vaša poruka","contact.message.ph":"Opišite šta želite da nam kažete...",
    "contact.send":"Pošaljite poruku",
    "contact.success":"Poruka je uspešno poslata! Odgovorićemo uskoro.",
    "contact.error.name":"Ime je obavezno.",
    "contact.error.email":"Unesite ispravnu email adresu.",
    "contact.error.topic":"Izaberite temu poruke.",
    "contact.error.message":"Poruka mora imati najmanje 20 karaktera.",
    "contact.info.address":"Adresa","contact.info.email":"Email",
    "contact.info.phone":"Telefon","contact.info.hours":"Pon–Pet, 9:00–17:00",
    "contact.tip.title":" Imate ekskluzivnu priču?",
    "contact.tip.desc":"Ako ste svedok događaja od javnog interesa, kontaktirajte nas bezbedno. Štitimo naše izvore.",
    "footer.rights":"Sva prava zadržana."
  },
  en: {
    "nav.home":"Home","nav.articles":"Articles","nav.about":"About",
    "nav.contact":"Contact","nav.login":"Sign In","nav.register":"Register","nav.logout":"Sign Out",
    "contact.title":"Get in touch","contact.subtitle":"We're here to hear your stories, suggestions, and questions.",
    "contact.name":"Full Name","contact.name.ph":"Your full name",
    "contact.email":"Email Address","contact.email.ph":"you@email.com",
    "contact.topic":"Message topic","contact.topic.default":"Choose a topic...",
    "contact.topic.1":"Report a story / whistleblower",
    "contact.topic.2":"Correction of published text",
    "contact.topic.3":"Business collaboration","contact.topic.4":"Other",
    "contact.message":"Your message","contact.message.ph":"Describe what you'd like to tell us...",
    "contact.send":"Send message",
    "contact.success":"Message sent successfully! We'll respond soon.",
    "contact.error.name":"Name is required.",
    "contact.error.email":"Enter a valid email address.",
    "contact.error.topic":"Please choose a topic.",
    "contact.error.message":"Message must be at least 20 characters.",
    "contact.info.address":"Address","contact.info.email":"Email",
    "contact.info.phone":"Phone","contact.info.hours":"Mon–Fri, 9:00–17:00",
    "contact.tip.title":" Have an exclusive story?",
    "contact.tip.desc":"If you witnessed an event of public interest, contact us securely. We protect our sources.",
    "footer.rights":"All rights reserved."
  }
};

let currentLang = localStorage.getItem("dd_lang") || "sr";

function applyTranslations(lang) {
  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key]) el.placeholder = t[key];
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

function clearErrors() {
  document.querySelectorAll(".dd-field-error").forEach(el => el.classList.remove("visible"));
  document.querySelectorAll(".dd-input").forEach(el => el.classList.remove("is-invalid"));
}

function showError(fieldId, errorId) {
  const f = document.getElementById(fieldId);
  const e = document.getElementById(errorId);
  if (f) f.classList.add("is-invalid");
  if (e) e.classList.add("visible");
}

function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

function handleContact() {
  clearErrors();
  const ime    = document.getElementById("ime").value.trim();
  const email  = document.getElementById("email").value.trim();
  const tema   = document.getElementById("tema").value;
  const poruka = document.getElementById("poruka").value.trim();

  let valid = true;
  if (!ime)                          { showError("ime",    "imeError");    valid = false; }
  if (!email || !isValidEmail(email)){ showError("email",  "emailError");  valid = false; }
  if (!tema)                         { showError("tema",   "temaError");   valid = false; }
  if (poruka.length < 20)            { showError("poruka", "porukaError"); valid = false; }
  if (!valid) return;

  const btn = document.querySelector(".dd-submit-btn");
  btn.disabled = true;
  btn.querySelector("span").textContent = currentLang === "sr" ? "Slanje..." : "Sending...";

  setTimeout(() => {
    document.getElementById("successMsg").style.display = "flex";
    document.getElementById("ime").value    = "";
    document.getElementById("email").value  = "";
    document.getElementById("tema").value   = "";
    document.getElementById("poruka").value = "";
    document.getElementById("charCount").textContent = "0 / 1000";
    btn.disabled = false;
    btn.querySelector("span").textContent = translations[currentLang]["contact.send"];
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 900);
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations(currentLang);
  initNavbar();
  const textarea  = document.getElementById("poruka");
  const charCount = document.getElementById("charCount");
  textarea.addEventListener("input", () => {
    const len = Math.min(textarea.value.length, 1000);
    if (textarea.value.length > 1000) textarea.value = textarea.value.substring(0, 1000);
    charCount.textContent = `${len} / 1000`;
  });
});