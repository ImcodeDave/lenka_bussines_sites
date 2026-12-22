const page = document.body.dataset.page;
const isAtelier = page.startsWith("atelier");
const variant = Number(page.split("-")[1]);

const email = "Evlerra.consulting@gmail.com";
const phone = "+420 777 634 790";
const phoneHref = "+420777634790";
const inquirySubject = isAtelier ? "Dotaz na kurz Evlerra Atelier" : "Poptávka Evlerra Consulting";
const mailto = `mailto:${email}?subject=${encodeURIComponent(inquirySubject)}`;

const consultingServices = [
  ["01", "Účetnictví a daňová agenda", "Přehled o číslech a souvisejících povinnostech."],
  ["02", "Ekonomické poradenství", "Podklady pro promyšlená podnikatelská rozhodnutí."],
  ["03", "Finanční řízení a controlling", "Souvislosti mezi výsledky, plánováním a řízením."],
  ["04", "Podnikové poradenství", "Pohled na fungování firmy jako celku."],
  ["05", "Digitalizace procesů a ERP", "Cesta k přehlednějším pracovním postupům."],
  ["06", "Mzdová agenda", "Zpracování mezd a související administrativa."]
];

const atelierServices = [
  ["01", "Kurzy výroby uzenin", "Poznejte tradiční postupy a radost z vlastní práce."],
  ["02", "Kurzy výroby sýrů", "Objevte řemeslo, ve kterém záleží na každém kroku."],
  ["03", "Praktické řemeslné workshopy", "Prostor učit se rukama a odnést si novou zkušenost."]
];

const content = isAtelier ? {
  name: "EVLERRA",
  subname: "ATELIER",
  navLabel: "Atelier",
  serviceLabel: "Kurzy",
  heroEyebrow: "Kurzy výroby uzenin a sýrů",
  contactHeading: "Přijďte tvořit.",
  contactText: "Zajímají vás kurzy nebo termíny? Napište nám a domluvíme podrobnosti.",
  cta: "Zeptat se na kurz",
  services: atelierServices
} : {
  name: "EVLERRA",
  subname: "CONSULTING s.r.o.",
  navLabel: "Consulting",
  serviceLabel: "Služby",
  heroEyebrow: "Účetnictví · Finance · Poradenství",
  contactHeading: "Začněme rozhovorem.",
  contactText: "Popište nám, s čím potřebujete pomoci. Společně najdeme vhodný další krok.",
  cta: "Napsat nezávazný dotaz",
  services: consultingServices
};

const titles = {
  "consulting-1": "Klidná autorita",
  "consulting-2": "Jasná struktura",
  "consulting-3": "Precizní perspektiva",
  "atelier-1": "Poctivá dílna",
  "atelier-2": "Radost z tvoření",
  "atelier-3": "U jednoho stolu"
};

document.title = page === "consulting-1"
  ? "Evlerra Consulting — účetnictví, finance a poradenství"
  : `${content.name} ${content.subname} — ${titles[page]}`;
document.body.classList.add(isAtelier ? "atelier" : "consulting", `variant-${variant}`);

function monogram(className) {
  return `<svg class="${className}" viewBox="0 0 165 110" aria-hidden="true" focusable="false"><path class="monogram-e" d="M58 6H115L119 23C114 13 109 9 96 9H74V88C74 94 76 96 82 96H97C108 96 115 91 121 82L116 99H58C64 98 66 94 66 87V18C66 10 63 8 58 6Z"/><path class="monogram-swoosh" d="M4 99C22 76 42 57 62 45C80 34 98 30 111 32C132 34 150 48 159 64C145 50 128 41 110 38C91 35 73 42 55 54C36 67 19 83 4 99Z"/></svg>`;
}

const brand = page === "atelier-1"
  ? `<a class="brand brand-wordmark" href="index.html" aria-label="Evlerra Atelier — přehled návrhů">Evlerra Atelier</a>`
  : `<a class="brand" href="${page === "consulting-1" ? "#top" : "index.html"}" aria-label="Evlerra Consulting — úvodní stránka">${monogram("brand-mark")}<span class="brand-copy"><strong>${content.name}</strong><small>${content.subname}</small></span></a>`;

const foodArtwork = `<svg class="food-artwork" viewBox="0 0 500 430" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kresba sýra, uzeniny a bylinek">
  <circle cx="258" cy="210" r="181" stroke="currentColor" stroke-opacity=".22"/>
  <circle cx="258" cy="210" r="151" stroke="currentColor" stroke-opacity=".18" stroke-dasharray="2 10"/>
  <path d="M91 245c39-57 105-85 177-68 19 5 31 16 31 31v76c-59-7-125 12-181 59-15-30-24-64-27-98Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
  <path d="M91 245c64 24 141 35 208 39M118 343c10-40 69-93 181-135" stroke="currentColor" stroke-width="3"/>
  <circle cx="182" cy="255" r="12" stroke="currentColor" stroke-width="3"/><circle cx="242" cy="243" r="7" stroke="currentColor" stroke-width="3"/><circle cx="142" cy="291" r="5" fill="currentColor"/>
  <path d="M238 146c20-32 58-43 92-26l104 51c18 9 23 30 13 44l-9 13c-11 17-28 25-47 20l-106-30c-36-10-57-43-47-72Z" stroke="currentColor" stroke-width="3"/>
  <path d="M238 146c32 24 55 42 47 72M259 140l42 35m-15-47 42 38m-14-36 43 40m-15-27 40 37m-13-24 39 36m-12-22 30 28" stroke="currentColor" stroke-width="2"/>
  <path d="M328 100c26-27 44-50 47-80m-32 64c21-11 41-13 57-9m-35-27c-17-10-22-21-26-35m39 41c13-17 26-23 41-24" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  <path d="M376 24c-9 10-13 22-12 34m38 17c-15 0-27 4-36 11m-26-71c1 16 8 28 20 34m59-18c-12 11-21 25-22 39" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
</svg>`;

const consultingGraphic = `<div class="consulting-graphic" aria-hidden="true"><div class="graphic-ring ring-one"></div><div class="graphic-ring ring-two"></div>${monogram("graphic-e")}<span class="graphic-caption">EVLERRA / CONSULTING</span></div>`;

function hero() {
  if (page === "consulting-1") return `<section class="hero hero-c1"><div class="hero-content"><span class="eyebrow">${content.heroEyebrow}</span><h1>Čísla v pořádku.<br><em>Rozhodnutí s jistotou.</em></h1><p>Účetnictví, finanční řízení a poradenství pro chvíle, kdy potřebujete vidět souvislosti.</p><div class="hero-actions"><a class="button primary" href="#kontakt">${content.cta} <span class="link-dot" aria-hidden="true"></span></a><a class="text-link" href="#sluzby">Prohlédnout služby <span class="link-dot" aria-hidden="true"></span></a></div></div>${consultingGraphic}</section>`;
  if (page === "consulting-2") return `<section class="hero hero-c2"><div class="hero-content"><span class="eyebrow">${content.heroEyebrow}</span><h1>Více prostoru<br><em>pro vaše podnikání.</em></h1><p>Od účetnictví po digitalizaci procesů. Přehledná podpora pro každodenní provoz i důležitá rozhodnutí.</p><div class="hero-actions"><a class="button primary" href="${mailto}">${content.cta} <span class="link-dot" aria-hidden="true"></span></a><a class="text-link" href="#sluzby">Co pro vás můžeme řešit <span class="link-dot" aria-hidden="true"></span></a></div></div><div class="hero-aside"><span>Oblasti spolupráce</span><div><b>01</b> Účetnictví a daně</div><div><b>02</b> Finance a controlling</div><div><b>03</b> Procesy a ERP</div><strong>Smysluplná čísla.<br>Jasnější rozhodnutí.</strong></div><span class="hero-number">02 / 03</span></section>`;
  if (page === "consulting-3") return `<section class="hero hero-c3"><span class="eyebrow">${content.heroEyebrow}</span><div class="hero-orbit" aria-hidden="true"></div><h1>Finance, které<br><em>dávají směr.</em></h1><p>Propojujeme pohled na čísla, procesy a podnikání do jednoho srozumitelného celku.</p><a class="button primary" href="#kontakt">${content.cta} <span class="link-dot" aria-hidden="true"></span></a><div class="hero-bottom"><span>01 — Účetnictví</span><span>02 — Poradenství</span><span>03 — Digitalizace</span></div><span class="hero-number">03 / 03</span></section>`;
  if (page === "atelier-1") return `<section class="hero hero-a1"><div class="hero-content"><h1>Vyrobte si<br>vlastní sýr<br>nebo klobásy.</h1><p>Praktické kurzy výroby sýrů a uzenin. Objevte řemeslo vlastníma rukama.</p><a class="button primary" href="#kurzy">Vybrat kurz</a></div>${photoSlot("Výroba sýra při kurzu", "photo-a1-hero")}</section>`;
  if (page === "atelier-2") return `<section class="hero hero-a2"><div class="hero-content"><span class="eyebrow">${content.heroEyebrow}</span><h1>Zkuste to<br><em>vlastníma rukama.</em></h1><p>Od první suroviny až po radost z hotového výrobku. Kurzy a workshopy pro všechny, kdo chtějí tvořit.</p><div class="hero-actions"><a class="button primary" href="${mailto}">${content.cta} <span class="link-dot" aria-hidden="true"></span></a><a class="text-link" href="#kurzy">Vybrat téma <span class="link-dot" aria-hidden="true"></span></a></div></div><div class="workshop-stamp" aria-hidden="true"><span>EVLERRA</span><strong>ATELIER</strong><small>kurzy &amp; řemeslo</small></div><span class="hero-number">02 / 03</span></section>`;
  return `<section class="hero hero-a3"><span class="eyebrow">${content.heroEyebrow}</span><h1>Čas věnovaný<br><em>dobrému řemeslu.</em></h1><p>Setkejte se u práce, která voní, chutná a dává smysl. Vyberte si kurz podle toho, co byste si rádi vyzkoušeli.</p><a class="button primary" href="${mailto}">${content.cta} <span class="link-dot" aria-hidden="true"></span></a><div class="hero-art">${foodArtwork}</div><span class="hero-number">03 / 03</span></section>`;
}

function photoSlot(label, extraClass = "") {
  return `<div class="photo-slot ${extraClass}" role="img" aria-label="Místo pro fotografii: ${label}"><span class="photo-plus" aria-hidden="true">+</span><span class="photo-label">Prostor pro fotografii <small>${label}</small></span></div>`;
}

function serviceItem([number, title, description], includeNumber = true) {
  return `<article class="service-item">${includeNumber ? `<span class="service-number">${number}</span>` : ""}<div><h3>${title}</h3><p>${description}</p></div></article>`;
}

function serviceIntro() {
  const heading = isAtelier ? "Co můžete objevit" : "V čem vám můžeme pomoci";
  const intro = isAtelier ? "Tři cesty k řemeslu. Konkrétní termíny a podrobnosti vám rádi sdělíme na dotaz." : "Šest oblastí, které spolu souvisejí. Vyberte si téma, se kterým právě potřebujete pohnout.";
  return `<div class="section-intro"><span class="eyebrow">${isAtelier ? "Nabídka kurzů" : "Oblasti spolupráce"}</span><h2>${heading}</h2><p>${intro}</p></div>`;
}

function serviceSection() {
  const id = isAtelier ? "kurzy" : "sluzby";
  const [first, second, third, fourth, fifth] = content.services;
  let layout;

  if (page === "consulting-1") {
    layout = `${serviceIntro()}<div class="service-c1-grid">${content.services.map(item => serviceItem(item, false)).join("")}</div>`;
  } else if (page === "consulting-2") {
    layout = `${serviceIntro()}<div class="service-c2-board">${photoSlot("Prostředí firmy", "photo-c2")}${content.services.map(serviceItem).join("")}</div>`;
  } else if (page === "consulting-3") {
    layout = `${serviceIntro()}<div class="service-c3-grid">${content.services.map(serviceItem).join("")}${photoSlot("Setkání / spolupráce", "photo-c3")}</div>`;
  } else if (page === "atelier-1") {
    return `<section class="atelier-course-section" id="kurzy" aria-labelledby="atelier-courses-heading"><h2 id="atelier-courses-heading">Vyberte si kurz</h2><div class="atelier-course-grid"><article class="atelier-course-card">${photoSlot("Hotový sýr a suroviny", "photo-a1-cheese")}<h3>Výroba sýrů</h3></article><article class="atelier-course-card">${photoSlot("Výroba uzenin", "photo-a1-sausage")}<h3>Výroba uzenin</h3></article></div><div class="atelier-course-note"><p>Také praktické řemeslné workshopy.</p><a class="text-link" href="${mailto}">Mám zájem o kurz <span class="link-dot" aria-hidden="true"></span></a></div></section>`;
  } else if (page === "atelier-2") {
    layout = `${serviceIntro()}<div class="service-a2-grid">${photoSlot("Moment z workshopu", "photo-a2-main")}${serviceItem(first)}${serviceItem(second)}${serviceItem(third)}${photoSlot("Suroviny / ruce při práci", "photo-a2-wide")}</div>`;
  } else {
    layout = `${serviceIntro()}<div class="service-a3-rows">${[first, second, third].map((item, index) => `<div class="course-row">${photoSlot(["Výroba uzenin", "Výroba sýrů", "Řemeslný workshop"][index], "photo-a3")}${serviceItem(item)}</div>`).join("")}</div>`;
  }

  return `<section class="services services-${isAtelier ? "a" : "c"}${variant} section-wrap" id="${id}">${layout}</section>`;
}

function experienceSection() {
  if (isAtelier) return "";

  if (variant === 1) return `<section class="experience experience-c1" id="praxe" aria-labelledby="experience-c1-heading"><div class="experience-c1-number"><strong>20</strong><span>let praxe<br>ve finanční správě</span></div><div class="experience-c1-content"><span class="eyebrow">Zkušenosti</span><h2 id="experience-c1-heading">Praxe, o kterou<br>se můžete opřít.</h2><div class="experience-c1-list"><p>Praxe v příspěvkové organizaci</p><p>Vedení SVJ</p></div></div></section>`;

  if (variant === 2) return `<section class="experience experience-c2" id="praxe" aria-labelledby="experience-c2-heading"><div class="experience-c2-intro"><span class="eyebrow">Profesní praxe</span><h2 id="experience-c2-heading">Zkušenosti z různých prostředí.</h2><p>Tři oblasti praxe, které se promítají do pohledu na fungování organizací.</p></div><div class="experience-c2-timeline"><article><span>01</span><div><h3>20 let ve finanční správě</h3></div></article><article><span>02</span><div><h3>Praxe v příspěvkové organizaci</h3></div></article><article><span>03</span><div><h3>Vedení SVJ</h3></div></article></div></section>`;

  return `<section class="experience experience-c3" id="praxe" aria-labelledby="experience-c3-heading"><div class="experience-c3-heading"><span class="eyebrow">Z praxe</span><h2 id="experience-c3-heading">Tři oblasti.<br><em>Jeden širší pohled.</em></h2></div><div class="experience-c3-grid"><article><span>01 / FINANČNÍ SPRÁVA</span><strong>20</strong><h3>let praxe ve finanční správě</h3></article><article><span>02 / ORGANIZACE</span><h3>Praxe v příspěvkové organizaci</h3></article><article><span>03 / SPRÁVA DOMŮ</span><h3>Vedení SVJ</h3></article></div></section>`;
}

function middleSection() {
  if (page === "atelier-1") return `<section class="atelier-process" id="prubeh" aria-labelledby="atelier-process-heading"><span class="eyebrow">Jak to probíhá</span><h2 id="atelier-process-heading">Od zájmu ke kurzu.</h2><div class="atelier-process-grid"><div><span>01</span><h3>Vyberte si téma</h3><p>Sýry, uzeniny nebo praktický workshop.</p></div><div><span>02</span><h3>Napište nám</h3><p>Dejte vědět, o který kurz máte zájem.</p></div><div><span>03</span><h3>Domluvíme podrobnosti</h3><p>Termín a další informace vám sdělíme na dotaz.</p></div></div></section>`;
  if (isAtelier) return `<section class="story section-wrap" id="prubeh"><span class="eyebrow">Evlerra Atelier</span><div><h2>Opravdová radost<br><em>vzniká při tvoření.</em></h2><p>Atelier zve k poznávání výroby uzenin a sýrů v praktických kurzech. Stačí si vybrat téma, které vás láká, a zeptat se na nejbližší možnosti.</p><a class="text-link" href="${mailto}">Zeptat se na možnosti <span class="link-dot" aria-hidden="true"></span></a></div><span class="story-symbol" aria-hidden="true">✳</span></section>`;
  return `<section class="story section-wrap"><span class="eyebrow">Evlerra Consulting</span><div><h2>Jasný pohled na věci,<br><em>které spolu souvisejí.</em></h2><p>Účetnictví, finanční řízení, podnikové poradenství a digitalizace se v praxi potkávají. Napište, které téma řešíte, a začněme od toho, co je právě důležité.</p><a class="text-link" href="${page === "consulting-1" || page === "consulting-3" ? "#kontakt" : mailto}">Otevřít téma e-mailem <span class="link-dot" aria-hidden="true"></span></a></div>${monogram("story-symbol story-monogram")}</section>`;
}

function contactSection() {
  if (page === "atelier-1") return `<section class="atelier-contact" id="kontakt"><div><span class="eyebrow">Kontakt</span><h2>Máte vybraný kurz?</h2><p>Napište nám a domluvíme podrobnosti.</p></div><div class="atelier-contact-actions"><a class="button primary" href="${mailto}">Mám zájem o kurz</a><a href="tel:${phoneHref}">${phone}</a><a href="mailto:${email}">${email}</a><small>Provozovatel: Evlerra Consulting s.r.o.</small></div></section>`;
  if (page === "consulting-1" || page === "consulting-3") return `<section class="contact contact-form-section section-wrap" id="kontakt"><div class="contact-intro"><span class="eyebrow">Kontakt</span><h2>${content.contactHeading}</h2><p>${content.contactText}</p><div class="contact-details"><span>Napište nebo zavolejte</span><a href="mailto:${email}">${email}</a><a href="tel:${phoneHref}">${phone}</a></div></div><form class="contact-form" action="mailto:${email}" method="post" enctype="text/plain"><h3>Napište nám</h3><label for="contact-name">Vaše jméno</label><input id="contact-name" name="jmeno" type="text" autocomplete="name" minlength="2" maxlength="80" required><label for="contact-email">Váš e-mail</label><input id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" required><label for="contact-message">S čím potřebujete pomoci?</label><textarea id="contact-message" name="zprava" rows="5" maxlength="2000" required></textarea><button class="button primary" type="submit">Otevřít e-mail k odeslání <span class="link-dot" aria-hidden="true"></span></button><p class="form-hint">Všechna tři pole jsou povinná. Formulář připraví zprávu ve vaší e-mailové aplikaci.</p><p class="form-status" role="status" aria-live="polite"></p></form></section>`;
  return `<section class="contact section-wrap" id="kontakt"><div><span class="eyebrow">Kontakt</span><h2>${content.contactHeading}</h2><p>${content.contactText}</p><a class="button primary" href="${mailto}">${content.cta} <span class="link-dot" aria-hidden="true"></span></a></div><div class="contact-details"><span>Napište nebo zavolejte</span><a href="mailto:${email}">${email}</a><a href="tel:${phoneHref}">${phone}</a>${isAtelier ? "<small>Provozovatel: Evlerra Consulting s.r.o.</small>" : ""}</div></section>`;
}

const currentBrand = isAtelier ? "atelier" : "consulting";
const variantLinks = [1, 2, 3].map(number => `<a href="${currentBrand}-${number}.html" ${number === variant ? 'aria-current="page"' : ""}>${String(number).padStart(2, "0")}</a>`).join("");

const navigation = page === "consulting-1"
  ? `<a href="#sluzby">Služby</a><a href="#praxe">Praxe</a><a href="#kontakt">Kontakt</a><a class="header-contact" href="#kontakt">Napsat nám <span class="link-dot" aria-hidden="true"></span></a>`
  : page === "atelier-1"
  ? `<a href="#kurzy">Kurzy</a><a href="#prubeh">Jak to probíhá</a><a href="#kontakt">Kontakt</a>`
  : `<a href="#${isAtelier ? "kurzy" : "sluzby"}">${content.serviceLabel}</a><a href="#kontakt">Kontakt</a><a class="header-contact" href="${mailto}">Napsat nám <span class="link-dot" aria-hidden="true"></span></a>`;

const footer = page === "consulting-1"
  ? `<footer class="site-footer"><span>© Evlerra Consulting s.r.o.</span><a class="back-to-top" href="#top">Zpět nahoru <span class="link-dot" aria-hidden="true"></span></a></footer>`
  : `<footer class="site-footer"><span>© Evlerra ${isAtelier ? "Atelier" : "Consulting s.r.o."}</span><div><a href="index.html">Všech šest návrhů</a><span class="variant-switch" aria-label="Varianty návrhu">${variantLinks}</span></div></footer>`;

document.body.innerHTML = `<a class="skip-link" href="#hlavni-obsah">Přejít na obsah</a><header class="site-header" id="top">${brand}<nav aria-label="Hlavní navigace">${navigation}</nav></header><main id="hlavni-obsah">${hero()}${serviceSection()}${experienceSection()}${middleSection()}${contactSection()}</main>${footer}`;

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  const nameField = contactForm.elements.namedItem("jmeno");
  const emailField = contactForm.elements.namedItem("email");
  const messageField = contactForm.elements.namedItem("zprava");
  const namePattern = /^[\p{L}\p{M}\p{N} .'-]{2,80}$/u;
  const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const cooldownMs = 60_000;
  const cooldownKey = "evlerra-contact-last-draft";
  let lastDraftAt = 0;

  const readLastDraft = () => {
    try {
      return Number(window.localStorage.getItem(cooldownKey)) || lastDraftAt;
    } catch {
      return lastDraftAt;
    }
  };

  const storeLastDraft = time => {
    lastDraftAt = time;
    try {
      window.localStorage.setItem(cooldownKey, String(time));
    } catch {
      return;
    }
  };

  for (const field of [nameField, emailField, messageField]) {
    field.addEventListener("input", () => field.setCustomValidity(""));
  }

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const senderName = nameField.value.trim();
    const senderEmail = emailField.value.trim();
    const message = messageField.value.trim();

    nameField.setCustomValidity(namePattern.test(senderName) ? "" : "Jméno musí mít 2 až 80 běžných znaků.");
    emailField.setCustomValidity(emailPattern.test(senderEmail) ? "" : "Zadejte platný e-mail s běžnými znaky.");
    messageField.setCustomValidity(message ? "" : "Napište prosím zprávu.");
    if (!contactForm.reportValidity()) return;

    const now = Date.now();
    const remaining = Math.max(0, Math.min(cooldownMs, cooldownMs - (now - readLastDraft())));
    if (remaining > 0) {
      contactForm.querySelector(".form-status").textContent = `Další e-mail můžete připravit za ${Math.ceil(remaining / 1000)} sekund.`;
      return;
    }

    storeLastDraft(now);
    const body = `Jméno: ${senderName}\nE-mail: ${senderEmail}\n\n${message}`;
    const draftUrl = `mailto:${email}?subject=${encodeURIComponent(inquirySubject)}&body=${encodeURIComponent(body)}`;

    contactForm.querySelector(".form-status").textContent = "E-mailová aplikace by se měla otevřít s připravenou zprávou. Zprávu je ještě potřeba odeslat.";
    window.location.href = draftUrl;
  });
}

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
  const updateBackToTop = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    backToTop.classList.toggle("is-visible", scrollableHeight > 0 && window.scrollY / scrollableHeight >= 0.7);
  };

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  window.addEventListener("resize", updateBackToTop);
  window.addEventListener("pageshow", updateBackToTop);
  updateBackToTop();
}
