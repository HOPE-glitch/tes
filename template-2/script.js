/* =========================================================
   FoliOpus Pro Template — Renderer & Interactions
   ========================================================= */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s) => document.querySelector(s);

  const setText = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };

  // Meta
  document.title = data.meta.title;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", data.meta.description);

  // Profile / hero
  setText("name", data.profile.name);
  setText("role", data.profile.role);
  setText("tagline", data.profile.tagline);
  setText("loc", data.profile.location);
  setText("years", data.profile.yearsExp);
  setText("statusTxt", data.profile.available ? "Tersedia untuk proyek baru" : "Sedang sibuk");
  const av = document.getElementById("avatar");
  if (av) av.textContent = data.profile.initial || data.profile.name[0];

  // About
  setText("aboutTitle", data.about.title);
  const aboutBody = document.getElementById("aboutBody");
  if (aboutBody) {
    data.about.paragraphs.forEach((p) => {
      const para = document.createElement("p");
      para.textContent = p;
      aboutBody.appendChild(para);
    });
  }

  // Timeline
  const tl = document.getElementById("timelineList");
  if (tl) {
    data.timeline.forEach((item) => {
      const li = document.createElement("li");
      li.className = "tl-item";
      const yr = document.createElement("span");
      yr.className = "tl-year";
      yr.textContent = item.year;
      const body = document.createElement("div");
      body.className = "tl-body";
      const head = document.createElement("h4");
      head.textContent = item.role + " · " + item.company;
      const note = document.createElement("p");
      note.textContent = item.note;
      body.append(head, note);
      li.append(yr, body);
      tl.appendChild(li);
    });
  }

  // Work
  const wl = document.getElementById("workList");
  if (wl) {
    data.work.forEach((w) => {
      const card = document.createElement("article");
      card.className = "work-card";
      const meta = document.createElement("div");
      meta.className = "work-meta";
      const cat = document.createElement("span"); cat.textContent = w.category;
      const yr = document.createElement("span"); yr.textContent = w.year;
      meta.append(cat, yr);
      const h = document.createElement("h3"); h.textContent = w.title;
      const desc = document.createElement("p"); desc.textContent = w.description;
      const stack = document.createElement("div"); stack.className = "stack";
      (w.stack || []).forEach((s) => {
        const chip = document.createElement("span");
        chip.className = "chip";
        chip.textContent = s;
        stack.appendChild(chip);
      });
      card.append(meta, h, desc, stack);
      if (w.link && w.link !== "#") {
        const a = document.createElement("a");
        a.href = w.link;
        a.target = "_blank";
        a.rel = "noopener";
        a.className = "work-link";
        a.textContent = "Lihat proyek →";
        card.appendChild(a);
      }
      wl.appendChild(card);
    });
  }

  // Stats (with counter animation)
  const sl = document.getElementById("statsList");
  const statNodes = [];
  if (sl) {
    data.stats.forEach((s) => {
      const block = document.createElement("div");
      block.className = "stat";
      const num = document.createElement("span");
      num.className = "stat-num";
      num.dataset.target = s.number;
      num.dataset.suffix = s.suffix || "";
      num.textContent = reduceMotion ? (s.number + (s.suffix || "")) : "0" + (s.suffix || "");
      const lab = document.createElement("span");
      lab.className = "stat-lab";
      lab.textContent = s.label;
      block.append(num, lab);
      sl.appendChild(block);
      statNodes.push(num);
    });
  }

  // Skills
  const skl = document.getElementById("skillsList");
  if (skl) {
    Object.entries(data.skills).forEach(([cat, items]) => {
      const grp = document.createElement("div");
      grp.className = "skill-grp";
      const h = document.createElement("h4"); h.textContent = cat;
      const ul = document.createElement("ul");
      items.forEach((s) => {
        const li = document.createElement("li");
        li.textContent = s;
        ul.appendChild(li);
      });
      grp.append(h, ul);
      skl.appendChild(grp);
    });
  }

  // Contact
  const cl = document.getElementById("contactList");
  if (cl) {
    const map = [
      { key: "email", label: "Email", icon: "✉", url: "mailto:" + data.contact.email, text: data.contact.email },
      { key: "linkedin", label: "LinkedIn", icon: "in", url: data.contact.linkedin, text: "Connect" },
      { key: "github", label: "GitHub", icon: "GH", url: data.contact.github, text: "Lihat repo" },
      { key: "whatsapp", label: "WhatsApp", icon: "WA", url: data.contact.whatsapp, text: "Chat langsung" }
    ];
    map.forEach((m) => {
      if (!data.contact[m.key]) return;
      const a = document.createElement("a");
      a.href = m.url;
      a.className = "contact-card";
      if (m.key !== "email") { a.target = "_blank"; a.rel = "noopener"; }
      const ico = document.createElement("span"); ico.className = "c-ico"; ico.textContent = m.icon;
      const body = document.createElement("div");
      const lab = document.createElement("span"); lab.className = "c-lab"; lab.textContent = m.label;
      const txt = document.createElement("span"); txt.className = "c-txt"; txt.textContent = m.text;
      body.append(lab, txt);
      a.append(ico, body);
      cl.appendChild(a);
    });
  }

  // Year
  setText("yr", new Date().getFullYear());

  /* ---------- Animated counters ---------- */
  function animateCounter(node) {
    if (reduceMotion) return;
    const target = parseInt(node.dataset.target, 10) || 0;
    const suffix = node.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(target * eased);
      node.textContent = val + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Reveal + counter trigger ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          if (e.target.id === "stats") statNodes.forEach(animateCounter);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    reveals.forEach((r) => io.observe(r));
  } else {
    reveals.forEach((r) => r.classList.add("in"));
    statNodes.forEach((n) => { n.textContent = n.dataset.target + (n.dataset.suffix || ""); });
  }

  /* ---------- Active nav ---------- */
  const navLinks = document.querySelectorAll(".topnav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    const sectionMap = {};
    navLinks.forEach((a) => {
      const id = a.getAttribute("href").slice(1);
      const sec = document.getElementById(id);
      if (sec) sectionMap[id] = a;
    });
    const navIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const link = sectionMap[e.target.id];
        if (!link) return;
        if (e.isIntersecting) {
          navLinks.forEach((n) => n.classList.remove("active"));
          link.classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    Object.keys(sectionMap).forEach((id) => navIo.observe(document.getElementById(id)));
  }

  /* ---------- Contact Modal ---------- */
  const modal = document.getElementById("modal");
  const openBtn = document.getElementById("openContact");
  const closeBtn = document.getElementById("closeModal");
  const form = document.getElementById("contactForm");
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");

  function showToast(msg) {
    if (!toast) return;
    toastMsg.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function openModal() {
    if (!modal) return;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("open"));
    const first = modal.querySelector("input, textarea, button");
    if (first) setTimeout(() => first.focus(), 60);
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    setTimeout(() => { modal.hidden = true; }, 200);
  }

  if (openBtn) openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal && !modal.hidden) closeModal(); });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const n = document.getElementById("cname").value.trim();
      const em = document.getElementById("cemail").value.trim();
      const m = document.getElementById("cmsg").value.trim();
      if (!n || !em || !m) { showToast("Mohon lengkapi semua kolom."); return; }
      showToast("Pesan terkirim (demo). Terima kasih, " + n.split(" ")[0] + "!");
      form.reset();
      closeModal();
    });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  });
})();
