const translations = {
  sr: {
    "nav.home":"Početna","nav.articles":"Članci","nav.about":"O nama",
    "nav.contact":"Kontakt","nav.login":"Prijava","nav.register":"Registracija","nav.logout":"Odjavi se",
    "reg.panel.title":"Pridružite se\nzajednici čitaoca",
    "reg.benefit.1":"✓ Neograničen pristup svim člancima",
    "reg.benefit.2":"✓ Personalizovani feed vesti",
    "reg.benefit.3":"✓ Bez reklama","reg.benefit.4":"✓ 100% besplatno",
    "reg.title":"Kreirajte nalog","reg.subtitle":"Popunite formu i počnite da čitate",
    "reg.ime":"Ime","reg.ime.ph":"Vaše ime",
    "reg.prezime":"Prezime","reg.prezime.ph":"Vaše prezime",
    "reg.email":"Email adresa","reg.email.ph":"vas@email.com",
    "reg.username":"Korisničko ime","reg.username.ph":"korisnicko_ime",
    "reg.password":"Lozinka","reg.password.ph":"Min. 6 karaktera",
    "reg.passwordConf":"Potvrdite lozinku","reg.passwordConf.ph":"Ponovite lozinku",
    "reg.btn":"Registrujte se","reg.hasAccount":"Već imate nalog?","reg.login":"Prijavite se",
    "reg.success":"Nalog je kreiran! Preusmeravanje na prijavu...",
    "reg.error.ime":"Ime je obavezno.",
    "reg.error.prezime":"Prezime je obavezno.",
    "reg.error.email":"Unesite ispravnu email adresu.",
    "reg.error.username":"Korisničko ime već postoji ili je prekratko (min. 3).",
    "reg.error.password":"Lozinka mora imati najmanje 6 karaktera.",
    "reg.error.passwordConf":"Lozinke se ne poklapaju.",
    "strength.weak":"Slaba lozinka","strength.medium":"Srednja lozinka","strength.strong":"Jaka lozinka"
  },
  en: {
    "nav.home":"Home","nav.articles":"Articles","nav.about":"About",
    "nav.contact":"Contact","nav.login":"Sign In","nav.register":"Register","nav.logout":"Sign Out",
    "reg.panel.title":"Join our\nreaders community",
    "reg.benefit.1":"✓ Unlimited access to all articles",
    "reg.benefit.2":"✓ Personalized news feed",
    "reg.benefit.3":"✓ Ad-free","reg.benefit.4":"✓ 100% free",
    "reg.title":"Create an account","reg.subtitle":"Fill in the form and start reading",
    "reg.ime":"First Name","reg.ime.ph":"Your first name",
    "reg.prezime":"Last Name","reg.prezime.ph":"Your last name",
    "reg.email":"Email Address","reg.email.ph":"you@email.com",
    "reg.username":"Username","reg.username.ph":"your_username",
    "reg.password":"Password","reg.password.ph":"Min. 6 characters",
    "reg.passwordConf":"Confirm Password","reg.passwordConf.ph":"Repeat password",
    "reg.btn":"Register","reg.hasAccount":"Already have an account?","reg.login":"Sign In",
    "reg.success":"Account created! Redirecting to sign in...",
    "reg.error.ime":"First name is required.",
    "reg.error.prezime":"Last name is required.",
    "reg.error.email":"Enter a valid email address.",
    "reg.error.username":"Username already taken or too short (min. 3).",
    "reg.error.password":"Password must be at least 6 characters.",
    "reg.error.passwordConf":"Passwords do not match.",
    "strength.weak":"Weak password","strength.medium":"Medium password","strength.strong":"Strong password"
  }
};

let currentLang = localStorage.getItem("dd_lang") || "sr";

function applyTranslations(lang) {
  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!t[key]) return;
    if (key === "reg.panel.title") {
      const parts = t[key].split("\n");
      el.innerHTML = parts[0] + "<br/>" + parts[1];
    } else { el.textContent = t[key]; }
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

function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

function updateStrength(password) {
  const fill  = document.getElementById("strengthFill");
  const label = document.getElementById("strengthLabel");
  const t = translations[currentLang];
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (!password.length) { fill.style.width="0%"; label.textContent=""; return; }
  if (score <= 2) { fill.style.width="33%"; fill.style.background="#C8102E"; label.textContent=t["strength.weak"]; label.style.color="#C8102E"; }
  else if (score <= 3) { fill.style.width="66%"; fill.style.background="#E8A020"; label.textContent=t["strength.medium"]; label.style.color="#E8A020"; }
  else { fill.style.width="100%"; fill.style.background="#1A6B3C"; label.textContent=t["strength.strong"]; label.style.color="#1A6B3C"; }
}

function getAllRegistered() {
  return JSON.parse(localStorage.getItem("dd_registered") || "[]");
}

function isUsernameTaken(username) {
  const registered = getAllRegistered();
  const demoUsernames = ["ana_j", "marko_p"];
  return demoUsernames.includes(username) || registered.some(u => u.username === username);
}

async function handleRegister() {
  clearErrors();
  const ime        = document.getElementById("ime").value.trim();
  const prezime    = document.getElementById("prezime").value.trim();
  const email      = document.getElementById("email").value.trim();
  const username   = document.getElementById("username").value.trim();
  const password   = document.getElementById("password").value;
  const passwordConf = document.getElementById("passwordConf").value;

  let valid = true;
  if (!ime)                           { showError("ime",         "imeError");         valid = false; }
  if (!prezime)                       { showError("prezime",     "prezimeError");      valid = false; }
  if (!email || !isValidEmail(email)) { showError("email",       "emailError");        valid = false; }
  if (!username || username.length < 3 || isUsernameTaken(username)) {
                                        showError("username",    "usernameError");     valid = false; }
  if (!password || password.length < 6){ showError("password",   "passwordError");     valid = false; }
  if (password !== passwordConf)      { showError("passwordConf","passwordConfError"); valid = false; }
  if (!valid) return;

  const btn = document.querySelector(".dd-submit-btn");
  btn.disabled = true;
  btn.querySelector("span").textContent = currentLang === "sr" ? "Kreiranje naloga..." : "Creating account...";

  const hash = await sha256(password);
  const newUser = { ime, prezime, email, username, passwordHash: hash };

  const existing = getAllRegistered();
  existing.push(newUser);
  localStorage.setItem("dd_registered", JSON.stringify(existing));

  document.getElementById("successMsg").style.display = "flex";

  setTimeout(() => { window.location.href = "../login/login.html"; }, 2000);
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations(currentLang);
  initNavbar();

  const pw = document.getElementById("password");
  pw.addEventListener("input", () => updateStrength(pw.value));
  document.getElementById("togglePw").addEventListener("click", () => {
    pw.type = pw.type === "password" ? "text" : "password";
  });
});