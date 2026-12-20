/* ==========================================================================
   Portfolio Renderer & Interactions — Zeenat Mayoon
   Zero dependencies, works directly via file:// or any static web host.
   ========================================================================== */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     Crisp Inline SVG Icons
     ------------------------------------------------------------------------ */
  const ICONS = {
    code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    atom: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="1"></circle><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"></path><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"></path></svg>',
    wrench: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>',
    book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>',
    heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>',
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>',
    grad: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path><path d="M22 10v6"></path><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path></svg>',
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    trophy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>',
    award: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>',
    sparkles: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>',
    compass: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>',
    badge: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path><path d="m9 12 2 2 4-4"></path></svg>',
    github: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>',
    linkedin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
    mail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
    external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#247A7D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    chevronDown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    chevronUp: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>',
  };

  function scientificArt(variant) {
    switch (variant) {
      case "wave":
        return '<svg class="research-art" viewBox="0 0 64 64" fill="none" aria-hidden="true"><line x1="6" y1="32" x2="58" y2="32" stroke="currentColor" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="2 3"/><path d="M6 32 C12 32 14 20 19 20 C24 20 25 46 31 46 C37 46 39 10 44 10 C49 10 51 32 58 32" stroke="#4CA8AA" stroke-width="1.6" stroke-linecap="round"/><path d="M6 32 C15 24 25 14 38 14 C47 14 53 24 58 32" stroke="currentColor" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="3 3"/></svg>';
      case "bloch":
        return '<svg class="research-art" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="22" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/><ellipse cx="32" cy="32" rx="22" ry="8" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/><line x1="32" y1="6" x2="32" y2="58" stroke="currentColor" stroke-opacity="0.2" stroke-width="1"/><line x1="32" y1="32" x2="46" y2="16" stroke="#4CA8AA" stroke-width="1.8" stroke-linecap="round"/><circle cx="46" cy="16" r="2.8" fill="#4CA8AA"/></svg>';
      case "entanglement":
        return '<svg class="research-art" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="23" cy="32" r="14" stroke="#4CA8AA" stroke-width="1.4"/><circle cx="41" cy="32" r="14" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/><circle cx="32" cy="32" r="2.5" fill="#4CA8AA"/><path d="M23 18 C32 24 32 40 23 46" stroke="currentColor" stroke-opacity="0.22" stroke-width="1"/></svg>';
      case "circuit":
        return '<svg class="research-art" viewBox="0 0 64 64" fill="none" aria-hidden="true"><line x1="6" y1="20" x2="58" y2="20" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/><line x1="6" y1="44" x2="58" y2="44" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/><rect x="14" y="13" width="14" height="14" rx="2" fill="#0B192C" stroke="#4CA8AA" stroke-width="1.4"/><line x1="40" y1="20" x2="40" y2="49" stroke="#4CA8AA" stroke-width="1.4"/><circle cx="40" cy="20" r="2.8" fill="#4CA8AA"/><circle cx="40" cy="44" r="6" fill="#0B192C" stroke="#4CA8AA" stroke-width="1.4"/><line x1="34" y1="44" x2="46" y2="44" stroke="#4CA8AA" stroke-width="1.2"/></svg>';
      case "lattice":
        return '<svg class="research-art" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="14" y="14" width="36" height="36" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/><line x1="32" y1="14" x2="32" y2="50" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/><line x1="14" y1="32" x2="50" y2="32" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/><rect x="14" y="14" width="18" height="18" fill="#4CA8AA" fill-opacity="0.18"/><rect x="32" y="32" width="18" height="18" fill="#4CA8AA" fill-opacity="0.18"/><circle cx="14" cy="14" r="2.3" fill="#F7F5F0" fill-opacity="0.75"/><circle cx="32" cy="14" r="2.3" fill="#F7F5F0" fill-opacity="0.75"/><circle cx="50" cy="14" r="2.3" fill="#F7F5F0" fill-opacity="0.75"/><circle cx="14" cy="32" r="2.3" fill="#F7F5F0" fill-opacity="0.75"/><circle cx="32" cy="32" r="2.5" fill="#4CA8AA"/><circle cx="50" cy="32" r="2.3" fill="#F7F5F0" fill-opacity="0.75"/><circle cx="14" cy="50" r="2.3" fill="#F7F5F0" fill-opacity="0.75"/><circle cx="32" cy="50" r="2.3" fill="#F7F5F0" fill-opacity="0.75"/><circle cx="50" cy="50" r="2.3" fill="#F7F5F0" fill-opacity="0.75"/></svg>';
      case "neutrino":
        return '<svg class="research-art" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M6 34 Q18 10 32 32 T58 28" stroke="#4CA8AA" stroke-width="1.5" stroke-linecap="round"/><path d="M6 26 Q22 48 34 26 T58 38" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="14" cy="23" r="2.2" fill="#4CA8AA"/><circle cx="32" cy="32" r="2.6" fill="#F7F5F0" fill-opacity="0.85"/><circle cx="50" cy="30" r="2.2" fill="#4CA8AA"/></svg>';
      case "spacetime":
        return '<svg class="research-art" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M8 20 Q32 22 56 20" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"/><path d="M8 30 Q24 30 32 48 Q40 30 56 30" stroke="#4CA8AA" stroke-width="1.5"/><path d="M8 40 Q24 40 32 54 Q40 40 56 40" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"/><circle cx="32" cy="28" r="5" fill="#0B192C" stroke="#F7F5F0" stroke-opacity="0.7" stroke-width="1.2"/></svg>';
      case "manifold":
        return '<svg class="research-art" viewBox="0 0 64 64" fill="none" aria-hidden="true"><ellipse cx="32" cy="32" rx="22" ry="11" transform="rotate(-24 32 32)" stroke="#4CA8AA" stroke-width="1.4"/><ellipse cx="32" cy="32" rx="22" ry="11" transform="rotate(24 32 32)" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.2"/><ellipse cx="32" cy="32" rx="22" ry="11" stroke="currentColor" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="2 3"/><circle cx="32" cy="32" r="2.4" fill="#4CA8AA"/></svg>';
      default:
        return '<svg class="research-art" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M10 10 V54 H54" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2"/><path d="M14 48 L22 36 L30 40 L39 22 L50 16" stroke="#4CA8AA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="36" r="2.2" fill="#F7F5F0"/><circle cx="30" cy="40" r="2.2" fill="#F7F5F0"/><circle cx="39" cy="22" r="2.2" fill="#4CA8AA"/><circle cx="50" cy="16" r="2.2" fill="#4CA8AA"/></svg>';
    }
  }

  function achievementIcon(category) {
    switch (category) {
      case "Hackathon":
        return ICONS.trophy;
      case "Mentorship":
        return ICONS.grad;
      case "School":
        return ICONS.sparkles;
      case "Leadership":
        return ICONS.compass;
      default:
        return ICONS.award;
    }
  }

  /* ------------------------------------------------------------------------
     Populate Profile, Navigation & Footer
     ------------------------------------------------------------------------ */
  const p = data.profile;
  document.getElementById("nav-initials").textContent = p.initials;
  document.getElementById("nav-name").textContent = p.name;
  document.getElementById("hero-name").textContent = p.name;
  document.getElementById("hero-location").textContent = p.location;
  document.getElementById("hero-tagline").textContent = p.heroTagline;
  document.getElementById("hero-headline").textContent = p.headline;
  document.getElementById("hero-subtitle").textContent = p.heroSubtitle;

  const heroPhoto = document.getElementById("hero-photo");
  heroPhoto.src = p.profileImage;
  heroPhoto.alt = p.profileImageAlt;

  document.getElementById("footer-initials").textContent = p.initials;
  document.getElementById("footer-name").textContent = p.name;
  document.getElementById("footer-copy-name").textContent = p.name;
  document.getElementById("footer-headline").textContent = p.headline;
  document.getElementById("footer-year").textContent = String(new Date().getFullYear());

  const navMarkup = data.navLinks
    .map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`)
    .join("");
  document.getElementById("desktop-nav").innerHTML = navMarkup;
  document.getElementById("mobile-nav-list").innerHTML = navMarkup;
  document.getElementById("footer-links").innerHTML = navMarkup;

  document.getElementById("footer-socials").innerHTML = `
    <a href="mailto:${escapeHtml(p.email)}" aria-label="Email">${ICONS.mail}</a>
    <a href="${escapeHtml(p.linkedin.href)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${ICONS.linkedin}</a>
    <a href="${escapeHtml(p.github.href)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${ICONS.github}</a>
  `;

  /* ------------------------------------------------------------------------
     Render About
     ------------------------------------------------------------------------ */
  document.getElementById("about-paragraphs").innerHTML = p.aboutParagraphs
    .map((text) => `<p>${escapeHtml(text)}</p>`)
    .join("");

  document.getElementById("about-highlights").innerHTML = p.aboutHighlights
    .map(
      (item) => `
      <div class="highlight-card">
        <p class="highlight-label">${escapeHtml(item.label)}</p>
        <p class="highlight-value">${escapeHtml(item.value)}</p>
        <p class="highlight-detail">${escapeHtml(item.detail)}</p>
      </div>`
    )
    .join("");

  /* ------------------------------------------------------------------------
     Render Education
     ------------------------------------------------------------------------ */
  document.getElementById("education-list").innerHTML = data.education
    .map(
      (edu) => `
      <div class="timeline-item reveal">
        <span class="timeline-dot-edu" aria-hidden="true"></span>
        <article class="edu-card">
          <div class="card-top">
            <div>
              <div class="edu-kicker">${ICONS.grad}<span>Undergraduate Degree</span></div>
              <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
              <p class="edu-institution">${escapeHtml(edu.institution)}</p>
              <p class="edu-location">${ICONS.pin}<span>${escapeHtml(edu.location)}</span></p>
            </div>
            <span class="badge-navy">Graduation · ${escapeHtml(edu.graduationYear)}</span>
          </div>
          <p class="edu-summary">${escapeHtml(edu.summary)}</p>
          <h4 class="coursework-title">${ICONS.book}<span>Relevant Academic Areas</span></h4>
          <ul class="coursework-grid">
            ${edu.coursework
              .map(
                (course) =>
                  `<li><span class="bullet-dot" aria-hidden="true"></span><span>${escapeHtml(course)}</span></li>`
              )
              .join("")}
          </ul>
        </article>
      </div>`
    )
    .join("");

  /* ------------------------------------------------------------------------
     Render Research Interests
     ------------------------------------------------------------------------ */
  document.getElementById("research-grid").innerHTML = data.researchInterests
    .map(
      (item) => `
      <article class="research-card reveal">
        <div>
          <div class="research-top">
            <span class="research-idx">${escapeHtml(item.index)}</span>
            ${scientificArt(item.visual)}
          </div>
          <h3 class="research-title">${escapeHtml(item.title)}</h3>
          <p class="research-desc">${escapeHtml(item.description)}</p>
        </div>
        <p class="research-eq">${escapeHtml(item.equation)}</p>
      </article>`
    )
    .join("");

  /* ------------------------------------------------------------------------
     Render Skills
     ------------------------------------------------------------------------ */
  document.getElementById("skills-grid").innerHTML = data.skills
    .map(
      (cat) => `
      <div class="skill-card reveal">
        <div class="icon-box">${ICONS[cat.icon] || ICONS.code}</div>
        <h3 class="skill-title">${escapeHtml(cat.title)}</h3>
        <p class="skill-subtitle">${escapeHtml(cat.subtitle)}</p>
        <ul class="skill-pills">
          ${cat.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}
        </ul>
      </div>`
    )
    .join("");

  /* ------------------------------------------------------------------------
     Render Projects (with Expandable Technical Overviews)
     ------------------------------------------------------------------------ */
  const projectsEl = document.getElementById("projects-list");
  projectsEl.innerHTML = data.projects
    .map((proj, index) => {
      const isExpanded = index === 0;
      const reversedClass = index % 2 === 1 ? " reversed" : "";
      const eqMarkup = proj.equation
        ? `
        <div class="project-equation">
          <p class="project-equation-math">${escapeHtml(proj.equation)}</p>
          ${
            proj.equationLabel
              ? `<p class="project-equation-label">${escapeHtml(proj.equationLabel)}</p>`
              : ""
          }
        </div>`
        : "";

      return `
      <article class="project-card reveal">
        <div class="project-layout${reversedClass}">
          <div class="project-media">
            <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.imageAlt)}" loading="lazy" />
            <div class="project-media-overlay" aria-hidden="true"></div>
            <div class="project-media-labels">
              <span class="project-num">Project ${escapeHtml(proj.number)}</span>
              <span class="project-status">${escapeHtml(proj.statusLabel)}</span>
            </div>
          </div>

          <div class="project-body">
            <div>
              <div class="project-meta">
                <span class="project-category">${escapeHtml(proj.category)}</span>
                <span class="project-year">${escapeHtml(proj.year)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              <p class="project-subtitle">${escapeHtml(proj.subtitle)}</p>
              <p class="project-summary">${escapeHtml(proj.summary)}</p>
              ${eqMarkup}

              <button
                type="button"
                class="accordion-btn"
                data-toggle-project="${escapeHtml(proj.id)}"
                aria-expanded="${isExpanded ? "true" : "false"}"
                aria-controls="details-${escapeHtml(proj.id)}"
              >
                <span>${isExpanded ? "Hide Technical Overview" : "Read Technical Overview"}</span>
                ${isExpanded ? ICONS.chevronUp : ICONS.chevronDown}
              </button>

              <div id="details-${escapeHtml(proj.id)}" class="project-details${isExpanded ? "" : " hidden"}">
                <ul class="project-points">
                  ${proj.details
                    .map(
                      (pt) =>
                        `<li><span class="bullet-dot" aria-hidden="true"></span><span>${escapeHtml(pt)}</span></li>`
                    )
                    .join("")}
                </ul>
                <p class="topics-label">Key Topics Explored</p>
                <div class="topics-wrap">
                  ${proj.topics.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
                </div>
              </div>
            </div>

            <div class="project-footer">
              <div class="tech-tags">
                ${proj.technologies.map((tech) => `<span>${escapeHtml(tech)}</span>`).join("")}
              </div>
              <div class="project-links">
                <a class="btn btn-secondary btn-sm" href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" title="Update placeholder URL in data.js">
                  ${ICONS.github}<span>GitHub</span>
                </a>
                <a class="btn btn-primary btn-sm" href="${escapeHtml(proj.demoUrl)}" target="_blank" rel="noopener noreferrer" title="Update placeholder URL in data.js">
                  ${ICONS.external}<span>Demo / Notes</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("");

  projectsEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-toggle-project]");
    if (!btn) return;
    const id = btn.getAttribute("data-toggle-project");
    const panel = document.getElementById(`details-${id}`);
    if (!panel) return;
    const willOpen = panel.classList.contains("hidden");
    panel.classList.toggle("hidden", !willOpen);
    btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    btn.innerHTML = `<span>${
      willOpen ? "Hide Technical Overview" : "Read Technical Overview"
    }</span>${willOpen ? ICONS.chevronUp : ICONS.chevronDown}`;
  });

  /* ------------------------------------------------------------------------
     Render Experience
     ------------------------------------------------------------------------ */
  document.getElementById("experience-list").innerHTML = data.experiences
    .map((exp, idx) => {
      const badgeClass = `badge-${exp.type.toLowerCase()}`;
      return `
      <div class="timeline-item reveal">
        <span class="timeline-dot-exp${idx === 0 ? " featured" : ""}" aria-hidden="true"></span>
        <article class="exp-card">
          <div class="exp-head">
            <div>
              <div class="exp-badges">
                <span class="badge-type ${badgeClass}">${escapeHtml(exp.type)}</span>
                ${
                  exp.location
                    ? `<span class="exp-location">${escapeHtml(exp.location)}</span>`
                    : ""
                }
              </div>
              <h3 class="exp-org">${escapeHtml(exp.organization)}</h3>
              <p class="exp-role">${escapeHtml(exp.role)}</p>
            </div>
            <span class="exp-period">${escapeHtml(exp.period)}</span>
          </div>
          <p class="exp-summary">${escapeHtml(exp.summary)}</p>
          <ul class="exp-points">
            ${exp.highlights
              .map(
                (pt) =>
                  `<li><span class="bullet-dot" aria-hidden="true"></span><span>${escapeHtml(pt)}</span></li>`
              )
              .join("")}
          </ul>
        </article>
      </div>`;
    })
    .join("");

  /* ------------------------------------------------------------------------
     Render Achievements & Certificate Modal
     ------------------------------------------------------------------------ */
  const achGrid = document.getElementById("achievements-grid");
  achGrid.innerHTML = data.achievements
    .map(
      (item) => `
      <article class="ach-card reveal">
        <div>
          <div class="ach-top">
            <span class="ach-icon">${achievementIcon(item.category)}</span>
            <span class="ach-date">${escapeHtml(item.date)}</span>
          </div>
          ${
            item.highlight
              ? `<p class="ach-highlight">${escapeHtml(item.highlight)}</p>`
              : ""
          }
          <h3 class="ach-title">${escapeHtml(item.title)}</h3>
          <p class="ach-issuer">${escapeHtml(item.issuer)}</p>
          <p class="ach-desc">${escapeHtml(item.description)}</p>
        </div>
        <div class="ach-footer">
          <button type="button" class="cert-btn" data-cert-id="${escapeHtml(item.id)}">
            ${ICONS.badge}
            <span>${item.certificateImage ? "View Certificate" : "Certificate Placeholder"}</span>
          </button>
        </div>
      </article>`
    )
    .join("");

  const modal = document.getElementById("cert-modal");
  const modalClose = document.getElementById("cert-modal-close");

  function openCertModal(item) {
    document.getElementById("cert-modal-meta").textContent = `${item.category} · ${item.date}`;
    document.getElementById("cert-modal-title").textContent = item.title;
    document.getElementById("cert-modal-issuer").textContent = item.issuer;
    const body = document.getElementById("cert-modal-body");

    if (item.certificateImage) {
      body.innerHTML = `
        <div class="modal-image-wrap">
          <img src="${escapeHtml(item.certificateImage)}" alt="${escapeHtml(item.title)} certificate" />
        </div>`;
    } else {
      body.innerHTML = `
        <div class="modal-placeholder">
          <div class="modal-placeholder-icon">${ICONS.badge}</div>
          <p class="modal-placeholder-title">${escapeHtml(item.certificatePlaceholderLabel)}</p>
          <p class="modal-placeholder-desc">
            Add your certificate image inside <code>images/certificates/</code> and set
            <code>certificateImage</code> for this item in <code>data.js</code>.
          </p>
        </div>`;
    }

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeCertModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  achGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-cert-id]");
    if (!btn) return;
    const id = btn.getAttribute("data-cert-id");
    const item = data.achievements.find((a) => a.id === id);
    if (item) openCertModal(item);
  });

  modalClose.addEventListener("click", closeCertModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeCertModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeCertModal();
    }
  });

  /* ------------------------------------------------------------------------
     Render Teaching & Community
     ------------------------------------------------------------------------ */
  const pillarMarkup = data.teachingPillars
    .map(
      (pillar) => `
      <div class="pillar-card reveal">
        <div class="icon-box">${ICONS[pillar.icon] || ICONS.book}</div>
        <p class="pillar-audience">${escapeHtml(pillar.audience)}</p>
        <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
        <p class="pillar-desc">${escapeHtml(pillar.description)}</p>
      </div>`
    )
    .join("");

  const philosophyMarkup = `
    <div class="philosophy-card reveal">
      <div>
        <p class="philosophy-label">Philosophy of Learning</p>
        <p class="philosophy-quote">“When a student understands the idea behind an equation, confidence replaces hesitation.”</p>
      </div>
      <p class="philosophy-note">Open to mentoring, tutoring &amp; educational outreach</p>
    </div>`;

  document.getElementById("community-grid").innerHTML = pillarMarkup + philosophyMarkup;

  /* ------------------------------------------------------------------------
     Render Contact Channels & Copy Email
     ------------------------------------------------------------------------ */
  document.getElementById("contact-channels").innerHTML = `
    <div class="channel-item">
      <div class="channel-left">
        <span class="channel-icon">${ICONS.mail}</span>
        <div>
          <p class="channel-label">Email</p>
          <a href="mailto:${escapeHtml(p.email)}" class="channel-value">${escapeHtml(p.email)}</a>
          ${p.emailIsPlaceholder ? '<p class="channel-note">[Placeholder — replace before publishing]</p>' : ""}
        </div>
      </div>
      <button type="button" class="copy-btn" id="copy-email-btn" aria-label="Copy email address">${ICONS.copy}</button>
    </div>

    ${
      p.phone
        ? `<a href="tel:${escapeHtml(p.phone.replace(/\s+/g, ""))}" class="channel-item">
            <div class="channel-left">
              <span class="channel-icon">${ICONS.phone}</span>
              <div>
                <p class="channel-label">Phone</p>
                <p class="channel-value">${escapeHtml(p.phone)}</p>
              </div>
            </div>
          </a>`
        : ""
    }

    <a href="${escapeHtml(p.linkedin.href)}" target="_blank" rel="noopener noreferrer" class="channel-item">
      <div class="channel-left">
        <span class="channel-icon">${ICONS.linkedin}</span>
        <div>
          <p class="channel-label">LinkedIn</p>
          <p class="channel-value">${escapeHtml(p.linkedin.handle)}</p>
        </div>
      </div>
    </a>

    <a href="${escapeHtml(p.github.href)}" target="_blank" rel="noopener noreferrer" class="channel-item">
      <div class="channel-left">
        <span class="channel-icon">${ICONS.github}</span>
        <div>
          <p class="channel-label">GitHub</p>
          <p class="channel-value">${escapeHtml(p.github.handle)}</p>
        </div>
      </div>
    </a>

    <div class="channel-item">
      <div class="channel-left">
        <span class="channel-icon">${ICONS.pin}</span>
        <div>
          <p class="channel-label">Location</p>
          <p class="channel-value">${escapeHtml(p.location)}</p>
        </div>
      </div>
    </div>
  `;

  document.getElementById("copy-email-btn").addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(p.email);
      this.innerHTML = ICONS.check;
      setTimeout(() => {
        this.innerHTML = ICONS.copy;
      }, 2200);
    } catch {
      // Fallback silently on restricted file:// origins
    }
  });

  /* ------------------------------------------------------------------------
     Contact Form Validation & Submission
     ------------------------------------------------------------------------ */
  const form = document.getElementById("contact-form");
  const errorBox = document.getElementById("form-error");
  const successBox = document.getElementById("form-success");
  const submitBtn = document.getElementById("submit-btn");
  const submitBtnText = document.getElementById("submit-btn-text");
  const mailtoFallback = document.getElementById("mailto-fallback");

  function updateMailto() {
    const subject = document.getElementById("contact-subject").value.trim() || "Portfolio Inquiry";
    const message = document.getElementById("contact-message").value.trim();
    mailtoFallback.href = `mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }

  updateMailto();
  form.addEventListener("input", updateMailto);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorBox.classList.add("hidden");
    successBox.classList.add("hidden");

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !subject || !message) {
      errorBox.textContent = "Please fill out all fields before sending your message.";
      errorBox.classList.remove("hidden");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = "Please enter a valid email address.";
      errorBox.classList.remove("hidden");
      return;
    }

    if (message.length < 10) {
      errorBox.textContent = "Please write a brief message (at least 10 characters).";
      errorBox.classList.remove("hidden");
      return;
    }

    submitBtn.disabled = true;
    submitBtnText.textContent = "Sending…";

    try {
      if (data.formspreeEndpoint) {
        const res = await fetch(data.formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, subject, message }),
        });

        if (!res.ok) {
          throw new Error("Delivery failed");
        }

        successBox.innerHTML =
          "<strong>Thank you for reaching out!</strong> Your message has been sent.";
        successBox.classList.remove("hidden");
        form.reset();
        updateMailto();
      } else {
        successBox.innerHTML =
          "<strong>Thank you!</strong> Your message passed validation (preview mode). To receive real emails, add your Formspree endpoint to <code>formspreeEndpoint</code> in <code>data.js</code>, or click <em>Or open in email client</em> below.";
        successBox.classList.remove("hidden");
        form.reset();
        updateMailto();
      }
    } catch {
      errorBox.textContent =
        "Unable to send right now. Please try again or use the email client link below.";
      errorBox.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtnText.textContent = "Send Message";
    }
  });

  /* ------------------------------------------------------------------------
     Navbar Scroll State, Mobile Drawer & Active Section Tracking
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileDrawer = document.getElementById("mobile-nav");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMobileMenu(open) {
    mobileDrawer.classList.toggle("hidden", !open);
    iconOpen.classList.toggle("hidden", open);
    iconClose.classList.toggle("hidden", !open);
    mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
    mobileToggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
    document.body.style.overflow = open ? "hidden" : "";
  }

  mobileToggle.addEventListener("click", () => {
    const isOpen = !mobileDrawer.classList.contains("hidden");
    setMobileMenu(!isOpen);
  });

  mobileDrawer.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      setMobileMenu(false);
    }
  });

  // Active link highlight
  const allNavLinks = Array.from(
    document.querySelectorAll("#desktop-nav a, #mobile-nav-list a")
  );
  const sections = data.navLinks
    .map((l) => document.getElementById(l.href.slice(1)))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const activeHref = `#${visible[0].target.id}`;
          allNavLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === activeHref);
          });
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.3, 0.6] }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Subtle Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }
})();
