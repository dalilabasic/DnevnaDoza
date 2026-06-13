const API_URL = "https://vebdizajn-4.onrender.com/api/vebdizajn/clanci";

const ARTICLE_IMAGES = [
  "https://images.unsplash.com/photo-1547586696-ea22b4d4235d?w=700&q=80",
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=700&q=80",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80",
  "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=700&q=80"
];

const extendedContent = {
  sr: [
    `<p>HTML (HyperText Markup Language) je temelj svakog web sajta. Bez HTML-a, ne bi bilo moguće prikazati ni jedan sadržaj na internetu kako ga danas poznajemo. Ova tehnologija nastala je 1991. godine kada je Tim Berners-Lee kreirao prvi web browser.</p>
    <p>Svaka HTML stranica se sastoji od elemenata koji su opisani tagovima. Tagovi poput &lt;h1&gt;, &lt;p&gt; i &lt;div&gt; definišu strukturu dokumenta i daju semantičko značenje sadržaju koji se prikazuje.</p>
    <p>Semantički HTML je posebno važan jer pretraživačima i čitačima za pristupačnost omogućava da bolje razumeju sadržaj stranice. Korišćenje elemenata poput &lt;article&gt;, &lt;section&gt;, &lt;nav&gt; i &lt;footer&gt; čini web pristupačnijim za sve korisnike.</p>
    <p>Moderna verzija HTML5 donosi mnoštvo novih mogućnosti — video i audio elemente, canvas za crtanje, lokalno skladištenje podataka i mnoge druge funkcionalnosti koje nekada nisu bile moguće bez dodatnih pluginova.</p>`,
    `<p>CSS (Cascading Style Sheets) je jezik koji daje vizuelni identitet web stranicama. Dok HTML definiše strukturu, CSS određuje kako će ta struktura izgledati — od boja i fontova do rasporeda elemenata i animacija.</p>
    <p>Moderni CSS je neverovatno moćan. Flexbox i Grid layouti omogućavaju kreiranje kompleksnih dizajnova sa minimalnim kodom. CSS Custom Properties (promenljive) olakšavaju održavanje konzistentnog dizajn sistema kroz ceo projekat.</p>
    <p>Animacije i tranzicije u CSS-u donose život u statičke web stranice. Sa @keyframes možemo definisati složene animacione sekvence, dok transition property omogućava glatke prelaze između stanja elemenata.</p>
    <p>Responsivni dizajn, postignut kroz media queries, osigurava da web stranice izgledaju odlično na svim uređajima — od malih mobilnih telefona do velikih desktop monitora.</p>`,
    `<p>JavaScript je jedini programski jezik koji nativno radi u web browserima, čineći ga nezaobilaznim alatom za svaki web developer. Zahvaljujući njemu, web stranice nisu samo statični dokumenti, već interaktivne aplikacije.</p>
    <p>Moderni JavaScript (ES6+) donosi elegantne sintaksne poboljšanja: arrow funkcije, destrukturiranje, template literals, async/await za asinhrono programiranje. Ova poboljšanja čine kod čitljivijim i lakšim za održavanje.</p>
    <p>DOM manipulacija je srce JavaScript interaktivnosti. Kroz JavaScript možemo dinamički menjati sadržaj stranice, reagovati na korisničke akcije, validirati forme i komunicirati sa serverima kroz fetch API.</p>
    <p>Node.js je proširio JavaScript izvan browsera, omogućavajući korišćenje ovog jezika i na server strani. Danas, full-stack developer može koristiti isti jezik za frontend i backend.</p>`,
    `<p>Express.js je minimalistički web framework za Node.js koji je revolucionisao server-side JavaScript razvoj. Njegova jednostavnost i fleksibilnost čine ga jednim od najpopularnijih framework-a u Node.js ekosistemu.</p>
    <p>Rutiranje u Express-u je elegantno i intuitivno. Definišemo endpoint-e koristeći metode poput app.get(), app.post(), app.put() i app.delete(), koje odgovaraju HTTP metodama.</p>
    <p>Middleware je jedan od najmoćnijih koncepata u Express-u. To su funkcije koje imaju pristup request i response objektima i mogu modifikovati request/response ciklus ili prosleđivati kontrolu sledećem middleware-u.</p>
    <p>REST API dizajn sa Express-om je standardna praksa u modernom web razvoju. Express nam omogućava da kreiramo čiste, resursom-orijentisane API endpoint-e koji se lako koriste iz frontend aplikacija.</p>`
  ],
  en: [
    `<p>HTML (HyperText Markup Language) is the foundation of every website. Without HTML, it would be impossible to display any content on the internet as we know it today. This technology was born in 1991 when Tim Berners-Lee created the first web browser.</p>
    <p>Every HTML page consists of elements described by tags. Tags like &lt;h1&gt;, &lt;p&gt;, and &lt;div&gt; define the document structure and give semantic meaning to the content being displayed.</p>
    <p>Semantic HTML is especially important because it allows search engines and accessibility readers to better understand page content. Using elements like &lt;article&gt;, &lt;section&gt;, &lt;nav&gt;, and &lt;footer&gt; makes the web more accessible to all users.</p>
    <p>Modern HTML5 brings a wealth of new capabilities — video and audio elements, canvas for drawing, local data storage, and many other features that previously weren't possible without plugins.</p>`,
    `<p>CSS (Cascading Style Sheets) is the language that gives visual identity to web pages. While HTML defines the structure, CSS determines how that structure looks — from colors and fonts to element layouts and animations.</p>
    <p>Modern CSS is incredibly powerful. Flexbox and Grid layouts allow creating complex designs with minimal code. CSS Custom Properties (variables) make it easier to maintain a consistent design system throughout a project.</p>
    <p>Animations and transitions in CSS bring life to static web pages. With @keyframes we can define complex animation sequences, while the transition property enables smooth transitions between element states.</p>
    <p>Responsive design, achieved through media queries, ensures that web pages look great on all devices — from small mobile phones to large desktop monitors.</p>`,
    `<p>JavaScript is the only programming language that runs natively in web browsers, making it an indispensable tool for every web developer. Thanks to it, web pages are not just static documents, but interactive applications.</p>
    <p>Modern JavaScript (ES6+) brings elegant syntax improvements: arrow functions, destructuring, template literals, async/await for asynchronous programming. These improvements make code more readable and easier to maintain.</p>
    <p>DOM manipulation is the heart of JavaScript interactivity. Through JavaScript we can dynamically change page content, react to user actions, validate forms, and communicate with servers through the fetch API.</p>
    <p>Node.js extended JavaScript beyond the browser, allowing this language to be used on the server side as well. Today, a full-stack developer can use the same language for frontend and backend.</p>`,
    `<p>Express.js is a minimalist web framework for Node.js that revolutionized server-side JavaScript development. Its simplicity and flexibility make it one of the most popular frameworks in the Node.js ecosystem.</p>
    <p>Routing in Express is elegant and intuitive. We define endpoints using methods like app.get(), app.post(), app.put(), and app.delete(), which correspond to HTTP methods.</p>
    <p>Middleware is one of the most powerful concepts in Express. These are functions that have access to the request and response objects, and can modify the request/response cycle or pass control to the next middleware.</p>
    <p>REST API design with Express is standard practice in modern web development. Express allows us to create clean, resource-oriented API endpoints that are easy to use from frontend applications.</p>`
  ]
};

const TAGS_SR = ["Web razvoj","Dizajn","Programiranje","Backend"];
const TAGS_EN = ["Web Dev","Design","Programming","Backend"];

const translations = {
  sr: {
    "nav.home":"Početna","nav.articles":"Članci","nav.about":"O nama","nav.contact":"Kontakt",
    "nav.login":"Prijava","nav.register":"Registracija","nav.logout":"Odjavi se",
    "articles.title":"Svi članci","articles.subtitle":"Pročitajte naše najnovije novinarske priče",
    "articles.loading":"Učitavanje članaka...","articles.error":"Greška pri učitavanju. Pokušajte ponovo.",
    "sidebar.popular":"Popularno","sidebar.newsletter":"Newsletter",
    "sidebar.newsletter.desc":"Primajte najnovije vesti direktno u vaš inbox.",
    "sidebar.email.ph":"Vaša email adresa","sidebar.subscribe":"Pretplatite se",
    "side.1":"HTML osnove za početnike","side.2":"Kako izgraditi moderan web sajt",
    "side.3":"JavaScript u praksi","side.4":"CSS Grid vs Flexbox",
    "modal.author":"Redakcija Dnevne Doze","modal.readtime":"min čitanja",
    "read.more":"Pročitajte više","footer.rights":"Sva prava zadržana."
  },
  en: {
    "nav.home":"Home","nav.articles":"Articles","nav.about":"About","nav.contact":"Contact",
    "nav.login":"Sign In","nav.register":"Register","nav.logout":"Sign Out",
    "articles.title":"All Articles","articles.subtitle":"Read our latest journalistic stories",
    "articles.loading":"Loading articles...","articles.error":"Error loading. Please try again.",
    "sidebar.popular":"Popular","sidebar.newsletter":"Newsletter",
    "sidebar.newsletter.desc":"Receive the latest news directly in your inbox.",
    "sidebar.email.ph":"Your email address","sidebar.subscribe":"Subscribe",
    "side.1":"HTML basics for beginners","side.2":"How to build a modern website",
    "side.3":"JavaScript in practice","side.4":"CSS Grid vs Flexbox",
    "modal.author":"Dnevna Doza Editorial","modal.readtime":"min read",
    "read.more":"Read more","footer.rights":"All rights reserved."
  }
};

let currentLang = localStorage.getItem("dd_lang") || "sr";
let allArticles = [];

function t(key) { return translations[currentLang][key] || key; }

function applyTranslations(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });
  document.documentElement.lang = lang;
  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = lang === "sr" ? "EN" : "SR";
}

function toggleLang() {
  currentLang = currentLang === "sr" ? "en" : "sr";
  localStorage.setItem("dd_lang", currentLang);
  applyTranslations(currentLang);
  if (allArticles.length > 0) renderArticles(allArticles);
}

function getUser() { return JSON.parse(sessionStorage.getItem("dd_user") || "null"); }
function logout() { sessionStorage.removeItem("dd_user"); window.location.href = "../pocetna/pocetna.html"; }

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
    hamburger.addEventListener("click", () => { hamburger.classList.toggle("active"); navLinks.classList.toggle("open"); });
  }
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return currentLang === "sr"
    ? d.toLocaleDateString("sr-RS", { day:"numeric", month:"long", year:"numeric" })
    : d.toLocaleDateString("en-US", { day:"numeric", month:"long", year:"numeric" });
}

function renderArticles(articles) {
  const container = document.getElementById("articlesList");
  const tags = currentLang === "sr" ? TAGS_SR : TAGS_EN;
  container.innerHTML = articles.map((article, i) => `
    <article class="dd-article-item" onclick="openModal(${i})">
      <div class="dd-article-num">${String(i+1).padStart(2,"0")}</div>
      <div class="dd-article-content">
        <span class="dd-article-tag">${tags[i % tags.length]}</span>
        <h2 class="dd-article-title">${article.naslov}</h2>
        <p class="dd-article-desc">${article.opis}</p>
        <div class="dd-article-meta">
          <span>${formatDate(article.datum)}</span>
          <span>·</span><span>${t("modal.author")}</span>
          <span>·</span><span>4 ${t("modal.readtime")}</span>
        </div>
        <span class="dd-read-more">${t("read.more")}</span>
      </div>
      <img class="dd-article-img" src="${ARTICLE_IMAGES[i % ARTICLE_IMAGES.length]}" alt="${article.naslov}" />
    </article>
  `).join("");
}

function openModal(index) {
  if (!getUser()) {
    showAuthWall();
    return;
  }

  const article = allArticles[index];
  const tags    = currentLang === "sr" ? TAGS_SR : TAGS_EN;
  const content = extendedContent[currentLang][index] || extendedContent[currentLang][0];
  const img     = ARTICLE_IMAGES[index % ARTICLE_IMAGES.length];

  document.getElementById("modalBody").innerHTML = `
    <span class="dd-modal-tag">${tags[index % tags.length]}</span>
    <h2 class="dd-modal-title">${article.naslov}</h2>
    <div class="dd-modal-meta">
      <span>${t("modal.author")}</span><span>·</span>
      <span>${formatDate(article.datum)}</span><span>·</span>
      <span>4 ${t("modal.readtime")}</span>
    </div>
    <img class="dd-modal-img" src="${img}" alt="${article.naslov}" />
    <div class="dd-modal-text">${content}</div>
  `;
  document.getElementById("articleModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function showAuthWall() {
  const isSr = currentLang === "sr";
  document.getElementById("modalBody").innerHTML = `
    <div class="dd-authwall">
      <div class="dd-authwall-icon"><i class="fa-solid fa-lock"></i></div>
      <h2 class="dd-authwall-title">
        ${isSr ? "Ovaj sadržaj je dostupan samo prijavljenim korisnicima" : "This content is only available to signed-in users"}
      </h2>
      <p class="dd-authwall-desc">
        ${isSr
          ? "Registrujte se besplatno ili se prijavite da biste pročitali ceo članak."
          : "Register for free or sign in to read the full article."}
      </p>
      <div class="dd-authwall-btns">
        <a href="../registracija/registracija.html" class="dd-authwall-btn-primary">
          ${isSr ? "Registruj se besplatno" : "Register for free"}
        </a>
        <a href="../login/login.html" class="dd-authwall-btn-outline">
          ${isSr ? "Prijavi se" : "Sign In"}
        </a>
      </div>
    </div>
  `;
  document.getElementById("articleModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("articleModal").classList.remove("active");
  document.body.style.overflow = "";
}

function handleNewsletter() {
  const input = document.getElementById("newsletterEmail");
  const btn   = document.getElementById("newsletterBtn");
  const msg   = document.getElementById("newsletterMsg");
  const email = input ? input.value.trim() : "";
  const isSr  = currentLang === "sr";

  if (msg) { msg.className = "dd-newsletter-msg"; msg.textContent = ""; }

  if (!email || !email.includes("@")) {
    if (msg) {
      msg.textContent = isSr ? "⚠  Unesite email adresu." : "⚠  Enter an email address.";
      msg.classList.add("dd-newsletter-msg--error");
    }
    return;
  }

  if (btn) btn.disabled = true;
  setTimeout(() => {
    if (input) input.value = "";
    if (btn)   btn.disabled = false;
    if (msg) {
      msg.textContent = isSr
        ? "✓  Uspešno ste se pretplatili! Hvala."
        : "✓  Successfully subscribed! Thank you.";
      msg.classList.add("dd-newsletter-msg--success");
    }
  }, 700);
}

async function fetchArticles() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("API error");
    allArticles = await res.json();
    document.getElementById("loadingState").style.display = "none";
    renderArticles(allArticles);
  } catch(err) {
    document.getElementById("loadingState").style.display = "none";
    document.getElementById("errorState").style.display = "block";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations(currentLang);
  initNavbar();
  fetchArticles();
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("articleModal").addEventListener("click", e => {
    if (e.target === document.getElementById("articleModal")) closeModal();
  });
  document.addEventListener("keydown", e => { if(e.key==="Escape") closeModal(); });
});