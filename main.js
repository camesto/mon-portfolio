/* ==========================================================
   Chadi Amestoun · Portfolio · vanilla JS
   ========================================================== */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------------- Data ---------------- */
  const PROJECTS = [
    {
      id: "democratie", cat: "web", size: "wide", art: "vote",
      label: "Web · Full-stack",
      title: "Plateforme de démocratie participative",
      short: "Les citoyens proposent des idées, forment des groupes et votent. Réalisée en deux versions : Java et PHP pur.",
      tags: ["PHP natif", "Java", "MySQL", "API REST", "HTML/CSS"],
      long: "Une plateforme qui offre un espace transparent et sécurisé où chacun peut proposer des référendums, débattre et voter. Le projet a été réalisé deux fois, en Java puis en PHP pur sans framework, pour maîtriser l'architecture de bout en bout.",
      features: ["Inscription et connexion sécurisées", "Création et gestion de groupes citoyens", "Vote électronique sécurisé et anonyme", "Notifications et suivi des décisions", "Deux implémentations : Java et PHP natif"],
    },
    {
      id: "jo", cat: "app", size: "", art: "jo",
      label: "Desktop · Java",
      title: "Gestion des Jeux Olympiques",
      short: "Application Java avec interface graphique : épreuves, équipes et performances.",
      tags: ["Java", "Swing", "POO"],
      long: "Une application desktop en Java avec interface graphique pour gérer les épreuves, les équipes et les performances des athlètes, appuyée sur une architecture orientée objet bien structurée.",
      features: ["Gestion des athlètes et des équipes", "Suivi des scores et des résultats", "Statistiques et classements", "Interface graphique Swing"],
    },
    {
      id: "survie", cat: "game", size: "tall", art: "game",
      label: "Jeu · 3D",
      title: "Jeu de survie 3D",
      short: "Jeu de survie en 3D réalisé en équipe sous Unity.",
      tags: ["Unity", "C#", "Travail d'équipe"],
      long: "Un jeu de survie en 3D conçu et développé en équipe avec Unity : gameplay, environnement et coordination du travail à plusieurs sur un même projet.",
      features: ["Monde 3D explorable", "Mécaniques de survie", "Développement en équipe et répartition des tâches"],
    },
    {
      id: "voyage", cat: "web", size: "", art: "travel",
      label: "Web · Python",
      title: "Site d'agence de voyage",
      short: "Site web d'agence de voyage développé avec Python et Django.",
      tags: ["Python", "Django", "MVC"],
      long: "Un site web d'agence de voyage construit avec le framework Django, selon l'architecture MVT de Django.",
      features: ["Back-end Python / Django", "Modèles et base de données", "Templates côté serveur"],
    },
    {
      id: "boutique", cat: "web", size: "", art: "shop",
      label: "E-commerce · CMS",
      title: "Boutique de jeux de société",
      short: "Boutique en ligne de jeux de société construite sous WordPress.",
      tags: ["WordPress", "E-commerce"],
      long: "Une boutique en ligne dédiée aux jeux de société, mise en place avec WordPress : catalogue produits et parcours d'achat.",
      features: ["Catalogue de produits", "Parcours d'achat en ligne", "Administration via WordPress"],
    },
    {
      id: "lampe", cat: "app", size: "", art: "lamp",
      label: "Mobile · Android",
      title: "Pilotage d'une lampe",
      short: "Application mobile Android pour piloter une lampe connectée.",
      tags: ["Android Studio", "Mobile"],
      long: "Une application mobile développée sous Android Studio pour piloter une lampe à distance depuis un smartphone.",
      features: ["Application Android native", "Contrôle de la lampe depuis le téléphone"],
    },
    {
      id: "salon", cat: "data", size: "", art: "salon",
      label: "Data · SQL",
      title: "Base de données d'un salon d'esthétique",
      short: "Conception d'une base de données : clients, rendez-vous et prestations.",
      tags: ["SQL", "MySQL", "Modélisation"],
      long: "Conception et développement d'une base de données pour gérer efficacement les clients, rendez-vous et prestations d'un salon de beauté, et optimiser le suivi client.",
      features: ["Gestion des clients et des réservations", "Suivi des prestations et des paiements", "Requêtes d'analyse sur les services les plus demandés"],
    },
  ];

  const ART = {
    vote: '<div class="art art--vote"><div class="bars"><i></i><i></i><i></i><i></i></div></div>',
    jo: '<div class="art art--jo"><div class="rings"><i></i><i></i><i></i><i></i><i></i></div></div>',
    game: '<div class="art art--game"><div class="sun"></div><div class="trees"></div><div class="grid3d"></div></div>',
    travel: '<div class="art art--travel"><div class="globe"></div><div class="plane">✈</div></div>',
    shop: '<div class="art art--shop"><div class="dice"></div><div class="dice two"></div></div>',
    lamp: '<div class="art art--lamp"><div class="phone"><div class="bulb"></div></div></div>',
    salon: '<div class="art art--salon"><div class="tbl"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>',
  };

  /* ---------------- Split text ---------------- */
  $$("[data-split]").forEach((el) => {
    const text = el.textContent;
    el.textContent = "";
    [...text].forEach((c, i) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.style.setProperty("--i", i);
      s.textContent = c === " " ? " " : c;
      el.appendChild(s);
    });
  });

  /* ---------------- Loader ---------------- */
  const loader = $("#loader"), count = $("#loaderCount"), bar = $("#loaderBar");
  document.body.classList.add("loading");
  const startHero = () => {
    $$(".hero .split").forEach((el, k) => { el.style.setProperty("--base", `${k * 0.15}s`); el.classList.add("in"); });
    setTimeout(() => $$(".hero .reveal").forEach((el, i) => { el.style.setProperty("--d", `${i * 0.08}s`); el.classList.add("in"); }), 250);
    setTimeout(startCounters, 600);
  };
  if (reduced) {
    loader.remove(); document.body.classList.remove("loading"); startHero();
  } else {
    let n = 0;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1400);
      n = Math.round((1 - Math.pow(1 - p, 3)) * 100);
      count.textContent = n; bar.style.width = n + "%";
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(() => {
        loader.classList.add("done"); document.body.classList.remove("loading");
        setTimeout(startHero, 250); setTimeout(() => loader.remove(), 1200);
      }, 200);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------- Counters ---------------- */
  function startCounters() {
    $$("[data-count]").forEach((el) => {
      const target = +el.dataset.count, t0 = performance.now(), d = 1600;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / d);
        el.textContent = Math.round((1 - Math.pow(1 - p, 4)) * target);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  const observeReveals = () => $$(".reveal:not(.in), .split:not(.in)").forEach((el) => { if (!el.closest(".hero")) io.observe(el); });

  /* ---------------- Projects ---------------- */
  const bento = $("#bento");
  bento.innerHTML = PROJECTS.map((p, i) => `
    <article class="pcard ${p.size} reveal" data-cat="${p.cat}" data-id="${p.id}" tabindex="0" role="button" aria-label="Voir le projet ${p.title}" data-cursor="Ouvrir" style="--d:${(i % 3) * 0.08}s">
      <div class="pcard__art">${ART[p.art]}</div>
      <div class="pcard__glow"></div>
      <span class="pcard__num">${String(i + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}</span>
      <span class="pcard__go">↗</span>
      <span class="pcard__cat">${p.label}</span>
      <h3>${p.title}</h3>
      <p>${p.short}</p>
      <div class="tags">${p.tags.slice(0, 4).map((t) => `<span>${t}</span>`).join("")}</div>
    </article>`).join("");
  observeReveals();

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filters button").forEach((x) => x.classList.toggle("active", x === b));
    const f = b.dataset.filter;
    $$(".pcard").forEach((c) => c.classList.toggle("dim", f !== "all" && c.dataset.cat !== f));
  });

  /* Modal */
  const modal = $("#modal"), modalContent = $("#modalContent");
  let lastFocus = null;
  const openProject = (id) => {
    const p = PROJECTS.find((x) => x.id === id); if (!p) return;
    lastFocus = document.activeElement;
    modalContent.innerHTML = `
      <div class="modal__hero">${ART[p.art]}</div>
      <div class="modal__body">
        <span class="pcard__cat">${p.label}</span>
        <h3 id="modalTitle">${p.title}</h3>
        <p>${p.long}</p>
        <h4>Fonctionnalités</h4>
        <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
        <h4>Technologies</h4>
        <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      </div>`;
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => $(".modal__close", modal).focus(), 50);
  };
  const closeModal = () => {
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; lastFocus && lastFocus.focus();
  };
  bento.addEventListener("click", (e) => { const c = e.target.closest(".pcard"); if (c) openProject(c.dataset.id); });
  bento.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("pcard")) { e.preventDefault(); openProject(e.target.dataset.id); } });
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });

  /* ---------------- Spotlight + tilt ---------------- */
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest(".spot, .xp__item, .pcard"); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
  if (fine && !reduced) {
    bento.addEventListener("pointermove", (e) => {
      const c = e.target.closest(".pcard"); if (!c || c.classList.contains("dim")) return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateZ(0)`;
    });
    bento.addEventListener("pointerout", (e) => { const c = e.target.closest(".pcard"); if (c && !c.contains(e.relatedTarget)) c.style.transform = ""; });

    const card = $("#photoCard"), photo = $(".photo", card);
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      photo.style.transform = `rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`;
      photo.style.setProperty("--sx", `${x * 100}%`); photo.style.setProperty("--sy", `${y * 100}%`);
    });
    card.addEventListener("pointerleave", () => { photo.style.transform = ""; });
  }

  /* ---------------- Cursor ---------------- */
  if (fine) {
    const cur = $("#cursor"), dot = $("#cursorDot"), label = $("#cursorLabel");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
    const loop = () => { cx = lerp(cx, mx, 0.18); cy = lerp(cy, my, 0.18); cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("[data-cursor], a, button, input, .chips span");
      cur.classList.remove("hover", "label");
      if (!t) return;
      if (t.dataset.cursor) { label.textContent = t.dataset.cursor; cur.classList.add("label"); }
      else cur.classList.add("hover");
    });
    document.addEventListener("pointerleave", () => { cur.style.opacity = 0; dot.style.opacity = 0; });
    document.addEventListener("pointerenter", () => { cur.style.opacity = 1; dot.style.opacity = 1; });
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (fine && !reduced) {
    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; el.style.transform = ""; setTimeout(() => (el.style.transition = ""), 600); });
    });
  }

  /* ---------------- Scroll: progress, nav, active link ---------------- */
  const progress = $("#progress"), nav = $("#nav");
  let lastY = scrollY;
  const navLinks = $$("#navLinks a");
  const sections = navLinks.map((a) => $(a.getAttribute("href")));
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    nav.classList.toggle("hidden", y > lastY && y > 400 && !$("#navLinks").classList.contains("open"));
    lastY = y;
    let current = null;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) current = navLinks[i]; });
    navLinks.forEach((a) => a.classList.toggle("active", a === current));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger");
  burger.addEventListener("click", () => { burger.classList.toggle("open"); $("#navLinks").classList.toggle("open"); });
  navLinks.forEach((a) => a.addEventListener("click", () => { burger.classList.remove("open"); $("#navLinks").classList.remove("open"); }));

  /* ---------------- Scramble role ---------------- */
  const scr = $("#scramble");
  const words = ["Full-Stack", "Angular", ".NET / C#", "Laravel", "API REST"];
  const glyphs = "!<>-_\\/[]{}=+*^?#01";
  let wi = 0;
  const scramble = (to) => {
    const from = scr.textContent, len = Math.max(from.length, to.length);
    const q = [...Array(len)].map((_, i) => ({ to: to[i] || "", start: Math.floor(Math.random() * 12), end: 12 + Math.floor(Math.random() * 18) }));
    let f = 0;
    const run = () => {
      let out = "", done = 0;
      q.forEach((c) => {
        if (f >= c.end) { done++; out += c.to; }
        else if (f >= c.start) out += glyphs[Math.floor(Math.random() * glyphs.length)];
        else out += from[q.indexOf(c)] || "";
      });
      scr.textContent = out;
      if (done < q.length) { f++; requestAnimationFrame(run); }
    };
    run();
  };
  if (!reduced) setInterval(() => { wi = (wi + 1) % words.length; scramble(words[wi]); }, 2800);

  /* ---------------- Interactive dot field ---------------- */
  const cv = $("#field"), ctx = cv.getContext("2d");
  let W, H, dpr, dots = [], mouse = { x: -9999, y: -9999 };
  const GAP = 34;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dots = [];
    for (let y = GAP / 2; y < H + GAP; y += GAP) for (let x = GAP / 2; x < W + GAP; x += GAP) dots.push({ ox: x, oy: y, x, y });
  };
  resize();
  addEventListener("resize", resize);
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
  const R = 140;
  const draw = (t) => {
    ctx.clearRect(0, 0, W, H);
    const fade = Math.max(0, 1 - scrollY / (innerHeight * 1.2)) * 0.85 + 0.15;
    for (const d of dots) {
      const dx = d.ox - mouse.x, dy = d.oy - mouse.y, dist = Math.hypot(dx, dy);
      let tx = d.ox, ty = d.oy, a = 0.09, s = 1;
      if (!reduced) ty += Math.sin(t * 0.0008 + d.ox * 0.012) * 2;
      if (dist < R) {
        const f = 1 - dist / R;
        tx += (dx / (dist || 1)) * f * 22; ty += (dy / (dist || 1)) * f * 22;
        a = 0.09 + f * 0.75; s = 1 + f * 1.4;
      }
      d.x = lerp(d.x, tx, 0.12); d.y = lerp(d.y, ty, 0.12);
      ctx.fillStyle = a > 0.2 ? `rgba(200,255,61,${a * fade})` : `rgba(255,255,255,${a * fade})`;
      ctx.fillRect(d.x - s / 2, d.y - s / 2, s * 1.4, s * 1.4);
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);

  /* ---------------- Terminal ---------------- */
  const out = $("#termOut"), input = $("#termInput"), body = $("#termBody");
  const history = []; let hi = 0;
  const print = (html, cls = "") => { const d = document.createElement("div"); if (cls) d.className = cls; d.innerHTML = html; out.appendChild(d); body.scrollTop = body.scrollHeight; };
  const CMDS = {
    help: () => `<span class="k">Commandes disponibles</span>
  <span class="v">whoami</span>      qui suis-je
  <span class="v">xp</span>          expériences professionnelles
  <span class="v">stack</span>       compétences techniques
  <span class="v">projets</span>     liste des projets
  <span class="v">open</span> <span class="m">&lt;n&gt;</span>    ouvrir un projet (ex : open 1)
  <span class="v">formation</span>   parcours scolaire
  <span class="v">contact</span>     me joindre
  <span class="v">cv</span>          télécharger mon CV
  <span class="v">clear</span>       nettoyer le terminal
<span class="m">Astuce : ↑ ↓ pour l'historique, Tab pour compléter.</span>`,
    whoami: () => `<span class="k">Chadi Amestoun</span>, développeur full-stack junior · Paris
M1 à l'École IRIS. Je cherche un <span class="k">stage ou une alternance</span>
(3 semaines par mois en entreprise).`,
    xp: () => `<span class="k">2026</span> · Dév. Full-Stack (stage, 4 mois) · <span class="v">Ministère de la Justice</span>
       Angular · .NET C# · SQL Server · Swagger · Docker
<span class="k">2025</span> · Dév. Web (stage, 3 mois) · <span class="v">Ministère de la Justice</span>
       Laravel · MySQL · rôles & droits · circuit de validation`,
    stack: () => `<span class="k">front</span>   Angular, TypeScript, HTML/CSS, formulaires réactifs
<span class="k">back</span>    .NET/C#, PHP, Laravel, Symfony, Django, Python, Java, Strapi
<span class="k">data</span>    SQL, MySQL, SQL Server
<span class="k">tools</span>   Git, GitLab, Docker, Compose, WSL, Postman, Swagger, Jira, Figma`,
    projets: () => PROJECTS.map((p, i) => `<span class="k">${i + 1}</span>  ${p.title} <span class="m">· ${p.tags.slice(0, 2).join(", ")}</span>`).join("\n") + `\n<span class="m">Tape « open 1 » pour en voir un.</span>`,
    formation: () => `<span class="k">en cours</span>   M1 · École IRIS, Paris
<span class="k">2023-2026</span>  BUT Informatique · IUT d'Orsay, Paris-Saclay
<span class="k">2022-2023</span>  Ingénierie Info & Réseaux · EMSI, Rabat`,
    contact: () => `<span class="k">email</span>     <a href="mailto:amestoun123@gmail.com">amestoun123@gmail.com</a>
<span class="k">tel</span>       <a href="tel:+33744705745">07 44 70 57 45</a>
<span class="k">linkedin</span>  <a href="https://www.linkedin.com/in/chadi-amestoun/" target="_blank" rel="noopener">/in/chadi-amestoun</a>
<span class="k">github</span>    <a href="https://github.com/camesto" target="_blank" rel="noopener">/camesto</a>`,
    cv: () => { const a = document.createElement("a"); a.href = "assets/CV_Chadi_Amestoun.pdf"; a.download = ""; a.click(); return `<span class="k">✓</span> Téléchargement du CV lancé…`; },
    ls: () => `about.md  experience/  projets/  stack.json  cv.pdf`,
    date: () => new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" }),
    "sudo": () => `<span class="k">Permission accordée.</span> Bonne décision : envoyez-moi un mail 😉`,
    "hire": () => `<span class="k">Excellent choix.</span> → <a href="#contact">section contact</a>`,
    clear: () => { out.innerHTML = ""; return null; },
  };
  const aliases = { about: "whoami", experience: "xp", skills: "stack", projects: "projets", project: "projets", education: "formation", aide: "help", "?": "help" };
  const run = (raw) => {
    const line = raw.trim(); if (!line) return;
    history.push(line); hi = history.length;
    print(line.replace(/</g, "&lt;"), "cmd");
    const [c0, arg] = line.toLowerCase().split(/\s+/);
    const c = aliases[c0] || c0;
    if (c === "open") {
      const p = PROJECTS[(+arg || 0) - 1];
      if (p) { print(`<span class="k">→</span> Ouverture de « ${p.title} »…`); setTimeout(() => openProject(p.id), 300); }
      else print(`<span class="m">Usage : open &lt;1-${PROJECTS.length}&gt;</span>`);
      return;
    }
    const fn = CMDS[c];
    if (fn) { const r = fn(); if (r) print(r); }
    else print(`<span class="m">commande introuvable : ${c0.replace(/</g, "&lt;")}. Tape « help ».</span>`);
  };
  $("#termForm").addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") { e.preventDefault(); hi = Math.max(0, hi - 1); input.value = history[hi] || ""; }
    if (e.key === "ArrowDown") { e.preventDefault(); hi = Math.min(history.length, hi + 1); input.value = history[hi] || ""; }
    if (e.key === "Tab") { e.preventDefault(); const m = [...Object.keys(CMDS), "open"].find((k) => k.startsWith(input.value.toLowerCase())); if (m && input.value) input.value = m; }
  });
  body.addEventListener("click", () => input.focus({ preventScroll: true }));

  // Auto-typed intro when terminal comes into view
  let introDone = false;
  new IntersectionObserver((en, obs) => {
    if (!en[0].isIntersecting || introDone) return;
    introDone = true; obs.disconnect();
    print(`<span class="m">Last login: ${new Date().toLocaleDateString("fr-FR")} sur portfolio</span>`);
    const seq = ["whoami", "xp"];
    let k = 0;
    const typeCmd = () => {
      if (k >= seq.length) { print(`<span class="m">À toi : tape <span class="v">help</span> pour explorer ↓</span>`); return; }
      const cmd = seq[k++]; let j = 0;
      const ti = setInterval(() => {
        input.value = cmd.slice(0, ++j);
        if (j >= cmd.length) { clearInterval(ti); setTimeout(() => { run(cmd); input.value = ""; setTimeout(typeCmd, 700); }, 300); }
      }, reduced ? 0 : 85);
    };
    setTimeout(typeCmd, 500);
  }, { threshold: 0.4 }).observe($("#terminal"));

  /* ---------------- Command palette ---------------- */
  const pal = $("#palette"), pin = $("#paletteInput"), plist = $("#paletteList");
  const go = (sel) => () => $(sel).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  const ITEMS = [
    { i: "↑", t: "Accueil", k: "Section", a: go("#top") },
    { i: "01", t: "À propos", k: "Section", a: go("#about") },
    { i: "02", t: "Expérience", k: "Section", a: go("#experience") },
    { i: "03", t: "Projets", k: "Section", a: go("#projects") },
    { i: "04", t: "Stack technique", k: "Section", a: go("#skills") },
    { i: "05", t: "Parcours & passions", k: "Section", a: go("#education") },
    { i: "@", t: "Contact", k: "Section", a: go("#contact") },
    ...PROJECTS.map((p) => ({ i: "◆", t: p.title, k: "Projet", a: () => openProject(p.id) })),
    { i: "↓", t: "Télécharger le CV", k: "Action", a: () => CMDS.cv() },
    { i: "✉", t: "Copier mon email", k: "Action", a: () => copyMail() },
    { i: "in", t: "Ouvrir LinkedIn", k: "Lien", a: () => open("https://www.linkedin.com/in/chadi-amestoun/", "_blank", "noopener") },
    { i: "gh", t: "Ouvrir GitHub", k: "Lien", a: () => open("https://github.com/camesto", "_blank", "noopener") },
  ];
  let filtered = ITEMS, sel = 0;
  const renderPal = () => {
    const q = pin.value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    filtered = ITEMS.filter((x) => x.t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").includes(q));
    sel = Math.min(sel, Math.max(0, filtered.length - 1));
    plist.innerHTML = filtered.map((x, i) => `<li class="${i === sel ? "sel" : ""}" data-i="${i}"><span class="pi">${x.i}</span>${x.t}<small>${x.k}</small></li>`).join("") || `<li>Aucun résultat</li>`;
  };
  const openPal = () => { pal.classList.add("open"); pal.setAttribute("aria-hidden", "false"); pin.value = ""; sel = 0; renderPal(); setTimeout(() => pin.focus(), 30); };
  const closePal = () => { pal.classList.remove("open"); pal.setAttribute("aria-hidden", "true"); };
  const execPal = (i) => { const x = filtered[i]; if (!x) return; closePal(); setTimeout(x.a, 120); };
  $("#openPalette").addEventListener("click", openPal);
  pin.addEventListener("input", () => { sel = 0; renderPal(); });
  pin.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % filtered.length; renderPal(); }
    if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + filtered.length) % filtered.length; renderPal(); }
    if (e.key === "Enter") { e.preventDefault(); execPal(sel); }
  });
  plist.addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) execPal(+li.dataset.i); });
  pal.addEventListener("click", (e) => { if (e.target.closest("[data-pclose]")) closePal(); });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.classList.contains("open") ? closePal() : openPal(); }
    if (e.key === "Escape") { if (pal.classList.contains("open")) closePal(); else if (modal.classList.contains("open")) closeModal(); }
  });

  /* ---------------- Copy email / toast ---------------- */
  const toast = $("#toast");
  let toastT;
  const showToast = (msg) => { toast.textContent = msg; toast.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("show"), 2200); };
  function copyMail() {
    const mail = "amestoun123@gmail.com";
    const done = () => { $("#copyState").textContent = "Copié ✓"; showToast("Email copié dans le presse-papiers"); setTimeout(() => ($("#copyState").textContent = "Copier"), 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(mail).then(done, () => (location.href = "mailto:" + mail));
    else location.href = "mailto:" + mail;
  }
  $("#copyMail").addEventListener("click", copyMail);

  /* ---------------- Footer ---------------- */
  $("#year").textContent = new Date().getFullYear();
  const clock = () => ($("#clock").textContent = new Date().toLocaleTimeString("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit" }));
  clock(); setInterval(clock, 30000);

  observeReveals();
})();
