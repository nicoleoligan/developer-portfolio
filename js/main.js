/* Main page logic: rendering, typing effect, nav, tabs, reveals, contact & comments. */
(function () {
  const P = PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const fullName = `${P.firstName} ${P.lastName}`;
  document.title = `${fullName} | Full-Stack Web Developer Portfolio`;

  /* ---------- Render content ---------- */
  $("#heroIntro").textContent = P.heroIntro;
  $("#heroPhoto").src = P.photo;
  $("#aboutName").innerHTML = `${escapeHTML(P.firstName)}<br>${escapeHTML(P.lastName)}`;
  $("#aboutBio").innerHTML = P.aboutBio.map((p) => `<p>${p}</p>`).join("");

  $("#aboutRole").textContent = P.headline;
  $("#contactHeadline").textContent = P.headline;

  const aboutImg = $("#aboutPhoto");
  aboutImg.alt = `${fullName}, ${P.headline}`;
  $("#heroPhoto").alt = `${fullName}, ${P.headline}`;
  if (!P.photoCutout) $("#aboutPhotoWrap").classList.add("no-cutout");
  aboutImg.src = P.photoCutout || P.photo;
  aboutImg.onerror = () => {
    aboutImg.onerror = null;
    aboutImg.src = P.photo;
    $("#aboutPhotoWrap").classList.add("no-cutout");
  };

  const socialIcon = (s) =>
    `<a class="icon-btn" href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">${ICONS[s.type] || ICONS.external}</a>`;
  $("#heroSocials").innerHTML = P.socials.map(socialIcon).join("");
  $("#footerSocials").innerHTML = P.socials.map(socialIcon).join("") +
    (P.email ? `<a class="icon-btn" href="mailto:${P.email}" aria-label="Email">${ICONS.email}</a>` : "");

  /* Contact section: personal info + contact cards */
  $("#contactAvatar").src = P.photo;
  $("#contactAvatar").alt = fullName;
  $("#contactName").textContent = fullName;
  $("#contactStatus").textContent = P.academicStatus;
  $("#contactUniversity").textContent = P.university;

  const contactMethods = [
    { type: "email", label: "Email", handle: P.email, url: `mailto:${P.email}` },
    ...P.socials,
  ];
  $("#contactCards").innerHTML = contactMethods
    .map(
      (c, i) => `
      <a class="contact-item reveal" style="--d:${0.1 * i}s" href="${c.url}"${c.type === "email" ? "" : ' target="_blank" rel="noopener noreferrer"'} aria-label="${c.label}: ${escapeHTML(c.handle)}">
        <span class="c-icon ${c.type}">${ICONS[c.type] || ICONS.external}</span>
        <span class="c-text">
          <span class="c-label">${c.label}</span>
          <span class="c-handle">${escapeHTML(c.handle)}</span>
        </span>
        <span class="c-arrow">${ICONS.arrowUpRight}</span>
      </a>`
    )
    .join("");

  const infoCard = (e, i) => `
    <div class="info-card reveal" style="--d:${0.1 * i}s">
      <div class="logo">${ICONS[e.icon] || ICONS.graduation}</div>
      <div>
        <h4>${escapeHTML(e.title)}</h4>
        <div class="sub">${escapeHTML(e.subtitle)}</div>
        ${e.period ? `<div class="period">${escapeHTML(e.period)}</div>` : ""}
      </div>
    </div>`;
  $("#educationList").innerHTML = P.education.map(infoCard).join("");
  $("#experienceList").innerHTML = (P.experience.length ? P.experience : [P.experienceEmpty]).map(infoCard).join("");

  const stats = [
    { icon: "code", num: P.projects.length, label: "PROJECTS", sub: "Projects built" },
    { icon: "layers", num: P.tech.length, label: "TECHNOLOGIES", sub: "Tools I work with" },
    P.experience.length
      ? { icon: "clock", num: P.experience.length, label: "EXPERIENCE", sub: "Roles & internships" }
      : { icon: "cpu", num: P.techGroups.length, label: "SKILL AREAS", sub: "Front-end to deployment" },
  ];
  $("#stats").innerHTML = stats
    .map(
      (s, i) => `
      <div class="stat-card reveal" style="--d:${0.12 * i}s">
        <div class="stat-icon">${ICONS[s.icon]}</div>
        <div class="num" data-count="${s.num}">0</div>
        <div><div class="stat-label">${s.label}</div><div class="stat-sub">${s.sub}</div></div>
      </div>`
    )
    .join("");

  $("#projectsGrid").innerHTML = P.projects
    .map(
      (p, i) => `
      <article class="project-card reveal" style="--d:${0.12 * i}s">
        <div class="thumb"><img src="${p.image}" alt="${escapeHTML(p.title)} preview" loading="lazy"></div>
        <div class="body">
          <h3>${escapeHTML(p.title)}</h3>
          <p>${escapeHTML(p.short)}</p>
          <a class="btn btn-ghost" href="details.html?id=${encodeURIComponent(p.id)}">Details ${ICONS.arrowRight}</a>
        </div>
      </article>`
    )
    .join("");

  let techIdx = 0;
  $("#techGrid").innerHTML = P.techGroups
    .map(
      (g) => `
      <div class="tech-group">
        <h3 class="tech-group-title">${escapeHTML(g.title)}</h3>
        <ul class="tech-grid" aria-label="${escapeHTML(g.title)} skills">
          ${g.items
            .map((t) => `<li class="tech-card" style="animation-delay:${0.04 * techIdx++}s">${techIcon(t)}<span>${escapeHTML(t)}</span></li>`)
            .join("")}
        </ul>
      </div>`
    )
    .join("");

  $("#footerBrand").textContent = P.brand;
  $("#footerDesc").textContent = P.footerText;
  $("#copyright").textContent = `© ${new Date().getFullYear()} ${P.brand}. All rights reserved.`;

  // Inline icon placeholders
  $$("[data-icon]").forEach((el) => {
    const name = el.dataset.icon;
    if (ICONS[name]) el.outerHTML = el.classList.length ? `<span class="${el.className}">${ICONS[name]}</span>` : ICONS[name];
  });

  /* ---------- Typing effect ---------- */
  const typed = $("#typed");
  let roleIdx = 0, charIdx = 0, deleting = false;
  function type() {
    const word = P.roles[roleIdx];
    typed.textContent = word.slice(0, charIdx);
    let delay = deleting ? 45 : 85;
    if (!deleting && charIdx === word.length) { delay = 1800; deleting = true; }
    else if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % P.roles.length; delay = 400; }
    else charIdx += deleting ? -1 : 1;
    setTimeout(type, delay);
  }
  setTimeout(type, 900);

  /* ---------- Nav indicator + scroll spy ---------- */
  const indicator = $("#navIndicator");
  const links = $$(".nav-link");
  function moveIndicator(link) {
    indicator.style.width = link.offsetWidth + "px";
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  }
  function setActive(id) {
    links.forEach((l) => {
      const on = l.dataset.section === id;
      l.classList.toggle("active", on);
      if (on) moveIndicator(l);
    });
  }
  const sections = links.map((l) => document.getElementById(l.dataset.section));
  function spy() {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0].id;
    for (const s of sections) if (s.offsetTop <= y) current = s.id;
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1].id;
    setActive(current);
  }
  window.addEventListener("scroll", spy, { passive: true });
  window.addEventListener("resize", () => { spy(); moveTab($(".tab.active")); });
  document.fonts?.ready.then(() => { spy(); moveTab($(".tab.active")); });
  spy();

  /* ---------- Tabs ---------- */
  const tabIndicator = $("#tabIndicator");
  function moveTab(tab) {
    if (!tab) return;
    tabIndicator.style.width = tab.offsetWidth + "px";
    tabIndicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  }
  $$(".tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      $$(".tab").forEach((t) => t.classList.toggle("active", t === tab));
      $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + tab.dataset.tab));
      moveTab(tab);
      if (tab.dataset.tab === "projects") $$("#projectsGrid .reveal").forEach((el) => el.classList.add("in"));
    })
  );
  moveTab($(".tab.active"));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        const num = e.target.querySelector("[data-count]");
        if (num) countUp(num);
        io.unobserve(e.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  function countUp(el) {
    const target = +el.dataset.count;
    const start = performance.now();
    const dur = 1200;
    (function step(t) {
      const k = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(start);
  }

  /* ---------- Back to top ---------- */
  $("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();
