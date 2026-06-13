const translations = {
  sr: {
    "nav.home":"Početna","nav.articles":"Članci","nav.about":"O nama",
    "nav.contact":"Kontakt","nav.login":"Prijava","nav.register":"Registracija","nav.logout":"Odjavi se",
    "login.quote":"\"Novinarstvo je prva verzija istorije.\"",
    "login.quote.author":"— Philip Graham",
    "login.title":"Dobrodošli nazad","login.subtitle":"Prijavite se na vaš nalog",
    "login.username":"Korisničko ime","login.username.ph":"Vaše korisničko ime",
    "login.password":"Lozinka","login.password.ph":"Vaša lozinka",
    "login.btn":"Prijavite se","login.noAccount":"Nemate nalog?","login.register":"Registrujte se",
    "login.success":"Uspešno ste se prijavili! Preusmeravanje...",
    "login.error.username":"Korisničko ime nije pronađeno.",
    "login.error.password":"Lozinka nije ispravna.",
    "login.error.general":"Greška. Pokušajte ponovo.",
    "login.demo":"Demo: ana_j / 123456 ili marko_p / password"
  },
  en: {
    "nav.home":"Home","nav.articles":"Articles","nav.about":"About",
    "nav.contact":"Contact","nav.login":"Sign In","nav.register":"Register","nav.logout":"Sign Out",
    "login.quote":"\"Journalism is the first draft of history.\"",
    "login.quote.author":"— Philip Graham",
    "login.title":"Welcome back","login.subtitle":"Sign in to your account",
    "login.username":"Username","login.username.ph":"Your username",
    "login.password":"Password","login.password.ph":"Your password",
    "login.btn":"Sign In","login.noAccount":"Don't have an account?","login.register":"Register",
    "login.success":"Successfully signed in! Redirecting...",
    "login.error.username":"Username not found.",
    "login.error.password":"Incorrect password.",
    "login.error.general":"Error. Please try again.",
    "login.demo":"Demo: ana_j / 123456 or marko_p / password"
  }
};

let currentLang = localStorage.getItem("dd_lang") || "sr";

function applyTranslations(lang) {
  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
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

function logout() {
  sessionStorage.removeItem("dd_user");
  window.location.href = "../pocetna/pocetna.html";
}

function initNavbar() {
  const user      = getUser();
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
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("open");
    });
  }
}

async function sha256(message) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(message));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,"0")).join("");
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

async function handleLogin() {
  clearErrors();
  const usernameVal = document.getElementById("username").value.trim();
  const passwordVal = document.getElementById("password").value;

  if (!usernameVal) { showError("username", "usernameError"); return; }
  if (!passwordVal) { showError("password", "passwordError"); return; }

  const btn = document.getElementById("loginBtn");
  btn.disabled = true;
  btn.querySelector("span").textContent = currentLang === "sr" ? "Prijavljivanje..." : "Signing in...";

  try {
    let users = [];
    try {
      const res = await fetch("../users.json");
      if (res.ok) { const d = await res.json(); users = d.users || []; }
    } catch(e) {}

    const registered = JSON.parse(localStorage.getItem("dd_registered") || "[]");
    users = [...users, ...registered];

    if (users.length === 0) {
      document.getElementById("generalError").classList.add("visible");
      btn.disabled = false;
      btn.querySelector("span").textContent = translations[currentLang]["login.btn"];
      return;
    }

    const user = users.find(u => u.username === usernameVal);
    if (!user) {
      showError("username", "usernameError");
      btn.disabled = false;
      btn.querySelector("span").textContent = translations[currentLang]["login.btn"];
      return;
    }

    const hash = await sha256(passwordVal);
    if (hash !== user.passwordHash) {
      showError("password", "passwordError");
      btn.disabled = false;
      btn.querySelector("span").textContent = translations[currentLang]["login.btn"];
      return;
    }

    sessionStorage.setItem("dd_user", JSON.stringify({ ime: user.ime, username: user.username }));
    document.getElementById("successMsg").style.display = "flex";
    btn.disabled = true;
    setTimeout(() => { window.location.href = "../pocetna/pocetna.html"; }, 1500);

  } catch(err) {
    console.error(err);
    document.getElementById("generalError").classList.add("visible");
    btn.disabled = false;
    btn.querySelector("span").textContent = translations[currentLang]["login.btn"];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations(currentLang);
  initNavbar();

  document.getElementById("togglePw").addEventListener("click", () => {
    const pw = document.getElementById("password");
    pw.type = pw.type === "password" ? "text" : "password";
  });
  document.getElementById("password").addEventListener("keydown", e => { if(e.key==="Enter") handleLogin(); });
  document.getElementById("username").addEventListener("keydown", e => { if(e.key==="Enter") handleLogin(); });
});