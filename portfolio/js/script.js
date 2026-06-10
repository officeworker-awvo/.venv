/* PROJETS
   status : "done" (fait) | "wip" (en cours) | "todo" (envisagé)
   read   : lien Markdown BRUT à afficher dans le portfolio.
   links  : boutons externes affichés sur la carte.*/
const projects = [
  {
    title: "PNETLab - Labo réseau",
    status: "wip",
    desc: "Maquettes de topologies réseau (routage, VLAN, ACL) montées sur PNETLab pour m'entraîner avant la certif.",
    tech: ["réseau", "TCP/IP", "PNETLab", "Cisco"],
    read: "https://raw.githubusercontent.com/octocat/Hello-World/master/README", 
    links: {
      github: "https://github.com/",
      hackmd: "https://hackmd.io/"
    }
  },
  {
    title: "Projet IOT",
    status: "done",
    desc: "Projet scolaire IOT au GIT.",
    tech: ["HTML", "CSS", "JavaScript", "canvas"],
    read: "https://hackmd.io/HlisJe_bSGKkPGpkoOdWHw",
    links: {
      github: "https://github.com/"
    }
  },
  {
    title: "Guides support utilisateur",
    status: "done",
    desc: "Documentation technique pas-à-pas (réinstallation Windows, drivers, accès distant) rédigée pour des utilisateurs non techniques.",
    tech: ["Windows", "documentation", "support"],
    read: "",
    links: {
      hackmd: "https://hackmd.io/"
    }
  },
  {
    title: "Scripts Python d'automatisation",
    status: "wip",
    desc: "Petits outils pour automatiser des tâches répétitives de support : inventaire de postes, nettoyage, rapports.",
    tech: ["Python", "automatisation"],
    read: "",
    links: {
      github: "https://github.com/"
    }
  },
  {
    title: "Lab cybersécurité maison",
    status: "todo",
    desc: "Projet futur : monter un home-lab (VM isolées, pare-feu, détection d'intrusion) pour pratiquer la sécurité défensive.",
    tech: ["cybersécurité", "VM", "blue team"],
    read: "",
    links: {}
  }
];

/*Libellés FR pour les statuts*/
const STATUS_LABEL = { done: "fait", wip: "en cours", todo: "envisagé" };

/*PLUIE DE CODE MATRIX*/
(function matrixRain() {
  const canvas = document.getElementById("matrix-rain");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // katakana + chiffres + symboles
  const glyphs = "アイウエオカキクケコサシスセソタチツテト0123456789</>$#%&*+=".split("");
  let columns, drops, fontSize = 16;

  function setup() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1).map(() => Math.random() * -canvas.height / fontSize);
  }
  setup();
  window.addEventListener("resize", setup);

  function rainColor() {
    return getComputedStyle(document.body).getPropertyValue("--rain").trim() || "0,255,102";
  }

  function draw() {
    ctx.fillStyle = "rgba(5, 8, 6, 0.08)"; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const rgb = rainColor();
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      const char = glyphs[Math.floor(Math.random() * glyphs.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      // tête plus claire que la traînée
      ctx.fillStyle = Math.random() > 0.975 ? "#ffffff" : `rgba(${rgb}, 0.9)`;
      ctx.fillText(char, x, y);
      if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  // La pluie de code est continue
  setInterval(draw, reduced ? 110 : 55);
})();

/*SÉQUENCE DE BOOT + RÔLE TAPÉ À LA MACHINE*/
(function bootSequence() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const log = document.getElementById("boot-log");
  const role = document.getElementById("typed-role");
  const lines = [
    "[ ok ] initialisation du profil...",
    "[ ok ] chargement compétences : windows, sql, python",
    "[ ok ] montage /home/matthieu",
    "[ ok ] connexion établie ✓"
  ];
  const roleText = "Technicien Help Desk · Support IT · étudiant cybersécurité";

  if (reduced) {
    if (log) log.textContent = lines.join("\n");
    if (role) role.textContent = roleText;
    return;
  }

  let li = 0;
  function nextLine() {
    if (!log || li >= lines.length) { typeRole(); return; }
    log.textContent += lines[li] + "\n";
    li++;
    setTimeout(nextLine, 350);
  }
  let ri = 0;
  function typeRole() {
    if (!role || ri > roleText.length) return;
    role.textContent = roleText.slice(0, ri);
    ri++;
    setTimeout(typeRole, 38);
  }
  setTimeout(nextLine, 300);
})();

/* APPARITION AU SCROLL*/
(function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        // remplissage des barres de compétences quand elles apparaissent
        e.target.querySelectorAll(".bar").forEach((bar) => {
          bar.querySelector(".bar__fill").style.width = bar.dataset.level + "%";
        });
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach((el) => io.observe(el));
})();

/*GÉNÉRATION DES CARTES PROJET + FILTRES*/
(function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = projects.map((p, i) => {
    const techTags = (p.tech || []).map((t) => `<span>${t}</span>`).join("");
    const links = p.links || {};
    let actions = "";
    if (p.read) actions += `<button class="btn btn--solid" data-read="${i}">&gt; lire ici</button>`;
    if (links.github) actions += `<a class="btn btn--ghost" href="${links.github}" target="_blank" rel="noopener">github ↗</a>`;
    if (links.hackmd) actions += `<a class="btn btn--ghost" href="${links.hackmd}" target="_blank" rel="noopener">hackmd ↗</a>`;
    if (links.demo)   actions += `<a class="btn btn--ghost" href="${links.demo}" target="_blank" rel="noopener">demo ↗</a>`;

    return `
      <article class="card reveal" data-status="${p.status}">
        <div class="card__top">
          <h3 class="card__title">${p.title}</h3>
          <span class="status status--${p.status}">${STATUS_LABEL[p.status] || p.status}</span>
        </div>
        <p class="card__desc">${p.desc}</p>
        <div class="card__tech">${techTags}</div>
        <div class="card__actions">${actions || '<span class="muted">// bientôt</span>'}</div>
      </article>`;
  }).join("");

  // les nouvelles cartes doivent aussi s'animer au scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  grid.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // filtres
  const filters = document.getElementById("filters");
  filters.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".filter");
    if (!btn) return;
    filters.querySelectorAll(".filter").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    grid.querySelectorAll(".card").forEach((card) => {
      const show = f === "all" || card.dataset.status === f;
      card.classList.toggle("is-hidden", !show);
    });
  });

  // ouverture du lecteur
  grid.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-read]");
    if (!btn) return;
    openReader(projects[+btn.dataset.read]);
  });
})();

/*LECTEUR MARKDOWN*/
const reader = document.getElementById("reader");
const readerBody = document.getElementById("reader-body");
const readerTitle = document.getElementById("reader-title");

function buildRawUrl(url) {
  // HackMD : on télécharge la version brute de la note
  if (url.includes("hackmd.io") && !url.endsWith("/download")) {
    return url.replace(/\/$/, "") + "/download";
  }
  return url;
}

async function openReader(project) {
  reader.classList.add("is-open");
  reader.setAttribute("aria-hidden", "false");
  readerTitle.textContent = "cat " + project.title.toLowerCase().replace(/\s+/g, "-") + ".md";
  readerBody.innerHTML = '<p class="reader-msg">$ fetch ' + project.read + ' ...</p>';

  try {
    const res = await fetch(buildRawUrl(project.read));
    if (!res.ok) throw new Error("HTTP " + res.status);
    const md = await res.text();
    // marked.js convertit le Markdown en HTML
    readerBody.innerHTML = window.marked ? marked.parse(md) : "<pre>" + md + "</pre>";
  } catch (err) {
    // souvent un blocage CORS : on propose le lien direct
    const fallback = (project.links && (project.links.github || project.links.hackmd)) || project.read;
    readerBody.innerHTML =
      '<p class="reader-msg"><span class="err">[erreur]</span> impossible de charger le contenu ici (' + err.message + ').</p>' +
      '<p class="reader-msg">// le serveur bloque peut-être la lecture directe (CORS).</p>' +
      '<p><a class="btn btn--solid" href="' + fallback + '" target="_blank" rel="noopener">&gt; ouvrir la source ↗</a></p>';
  }
}

function closeReader() {
  reader.classList.remove("is-open");
  reader.setAttribute("aria-hidden", "true");
}

document.getElementById("reader-close").addEventListener("click", closeReader);
reader.addEventListener("click", (e) => { if (e.target === reader) closeReader(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeReader(); });

/*MENU BURGER (mobile)*/
(function burger() {
  const btn = document.getElementById("burger");
  const nav = document.getElementById("nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    btn.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open);
  });
  // referme le menu quand on clique un lien
  nav.querySelectorAll(".nav__link").forEach((l) =>
    l.addEventListener("click", () => {
      nav.classList.remove("is-open");
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    })
  );
})();

/*BASCULE DE THÈME + mémoire*/
(function themeToggle() {
  const btn = document.getElementById("theme-toggle");
  // restaure le choix précédent si possible
  try {
    if (localStorage.getItem("theme") === "amber") document.body.classList.add("theme-amber");
  } catch (e) { /* localStorage indisponible : pas grave */ }

  btn.addEventListener("click", () => {
    const amber = document.body.classList.toggle("theme-amber");
    try { localStorage.setItem("theme", amber ? "amber" : "green"); } catch (e) {}
  });
})();

/*FORMULAIRE DE CONTACT -> ouvre le e-mail*/
(function contactForm() {
  const btn = document.getElementById("send-mail");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const name = document.getElementById("c-name").value.trim();
    const msg = document.getElementById("c-msg").value.trim();
    const subject = encodeURIComponent("Contact portfolio" + (name ? " — " + name : ""));
    const body = encodeURIComponent(msg + "\n\n— " + (name || "via le portfolio"));
    window.location.href = `mailto:matthieu.gillet74@gmail.com?subject=${subject}&body=${body}`;
  });
})();

/* Année dans le footer*/
document.getElementById("year").textContent = new Date().getFullYear();
