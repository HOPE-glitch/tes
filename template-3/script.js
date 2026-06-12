/* =========================================================
   FoliOpus Premium Template — Renderer & Interactions
   ========================================================= */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s) => document.querySelector(s);
  const setText = (id, txt) => { const n = document.getElementById(id); if (n != null) n.textContent = txt; };

  /* ---------- Meta ---------- */
  document.title = data.meta.title;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", data.meta.description);

  /* ---------- Hero ---------- */
  setText("heroName", data.profile.name);
  setText("heroTagline", data.profile.tagline);
  setText("heroLoc", data.profile.location);
  setText("heroAvailNote", data.profile.availabilityNote || "");
  setText("statusTxt", data.profile.available ? "Tersedia untuk proyek baru" : "Sedang penuh");
  setText("portraitMark", data.profile.initial || data.profile.name[0]);

  // Rotating role
  const roleEl = document.getElementById("heroRole");
  const roles = Array.isArray(data.profile.roles) && data.profile.roles.length
    ? data.profile.roles
    : [data.profile.role || "Designer"];
  if (roleEl) {
    roleEl.textContent = roles[0];
    if (!reduceMotion && roles.length > 1) {
      let i = 0;
      setInterval(() => {
        roleEl.classList.add("fade");
        setTimeout(() => {
          i = (i + 1) % roles.length;
          roleEl.textContent = roles[i];
          roleEl.classList.remove("fade");
        }, 360);
      }, 2800);
    }
  }

  // Achievement floating cards
  const ach = document.getElementById("achStack");
  if (ach && Array.isArray(data.profile.achievements)) {
    data.profile.achievements.slice(0, 3).forEach((a, idx) => {
      const card = document.createElement("div");
      card.className = "ach a" + (idx + 1);
      const kpi = document.createElement("span"); kpi.className = "kpi"; kpi.textContent = a.kpi;
      const lab = document.createElement("span"); lab.className = "lab"; lab.textContent = a.label;
      card.append(kpi, lab);
      ach.appendChild(card);
    });
  }

  /* ---------- About ---------- */
  setText("aboutEyebrow", data.about.eyebrow || "01 — About");
  setText("aboutTitle", data.about.title);
  setText("aboutLoc", data.profile.location);
  setText("aboutAvail", data.profile.available
    ? (data.profile.availabilityNote || "Tersedia untuk proyek baru")
    : "Sedang penuh");

  const aboutBody = document.getElementById("aboutBody");
  if (aboutBody) {
    data.about.paragraphs.forEach((p) => {
      const para = document.createElement("p");
      para.textContent = p;
      aboutBody.appendChild(para);
    });
  }

  /* ---------- Signature Work ---------- */
  const workGrid = document.getElementById("workGrid");
  if (workGrid && Array.isArray(data.signatureWork)) {
    data.signatureWork.forEach((w, idx) => {
      const card = document.createElement("article");
      card.className = "work-card";
      card.dataset.idx = idx;
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", "Lihat detail " + w.title);

      const meta = document.createElement("div");
      meta.className = "work-meta";
      const cat = document.createElement("span"); cat.textContent = w.category;
      const dot = document.createElement("span"); dot.className = "sep-dot";
      const yr = document.createElement("span"); yr.textContent = w.year;
      meta.append(cat, dot, yr);

      const h = document.createElement("h3"); h.textContent = w.title;

      const result = document.createElement("span");
      result.className = "work-result";
      result.textContent = w.resultMetric;

      const desc = document.createElement("p");
      desc.className = "work-desc";
      desc.textContent = w.description;

      const stack = document.createElement("div");
      stack.className = "work-stack";
      (w.stack || []).forEach((s) => {
        const chip = document.createElement("span");
        chip.className = "chip"; chip.textContent = s;
        stack.appendChild(chip);
      });

      const cta = document.createElement("span");
      cta.className = "work-cta";
      const ctaTxt = document.createTextNode("Lihat case detail ");
      const arrow = document.createElement("span"); arrow.textContent = "→";
      cta.append(ctaTxt, arrow);

      card.append(meta, h, result, desc, stack, cta);

      // Click + keyboard open modal
      const open = () => openProjectModal(w);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });

      // Tilt + spotlight
      if (!reduceMotion) {
        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          card.style.setProperty("--mx", x + "px");
          card.style.setProperty("--my", y + "px");
          const rx = ((y / r.height) - 0.5) * -6;
          const ry = ((x / r.width) - 0.5) * 6;
          card.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)";
        });
        card.addEventListener("mouseleave", () => { card.style.transform = ""; });
      }

      workGrid.appendChild(card);
    });
  }

  /* ---------- Case Study ---------- */
  if (data.caseStudy) {
    setText("caseEyebrow", data.caseStudy.eyebrow || "03 — Case Study Highlight");
    setText("caseTitle", data.caseStudy.title);
    setText("caseClient", data.caseStudy.client);
    setText("caseYear", data.caseStudy.year);
    setText("caseRole", data.caseStudy.role);
    setText("caseDuration", data.caseStudy.duration);
    setText("caseChallenge", data.caseStudy.challenge);
    setText("caseApproach", data.caseStudy.approach);
    setText("caseOutcome", data.caseStudy.outcome);

    const cm = document.getElementById("caseMetrics");
    if (cm && Array.isArray(data.caseStudy.metrics)) {
      data.caseStudy.metrics.forEach((m) => {
        const box = document.createElement("div");
        box.className = "case-metric";
        const v = document.createElement("span"); v.className = "v"; v.textContent = m.value;
        const l = document.createElement("span"); l.className = "l"; l.textContent = m.label;
        box.append(v, l);
        cm.appendChild(box);
      });
    }
  }

  /* ---------- Experience ---------- */
  const expList = document.getElementById("expList");
  if (expList) {
    data.experience.forEach((e) => {
      const li = document.createElement("li");
      li.className = "exp-item";
      const year = document.createElement("div"); year.className = "exp-year"; year.textContent = e.year;
      const body = document.createElement("div"); body.className = "exp-body";
      const h = document.createElement("h4"); h.textContent = e.role;
      const c = document.createElement("div"); c.className = "company"; c.textContent = e.company;
      const n = document.createElement("p"); n.className = "note"; n.textContent = e.note;
      body.append(h, c, n);
      li.append(year, body);
      expList.appendChild(li);
    });
  }

  /* ---------- Metrics ---------- */
  const metricsGrid = document.getElementById("metricsGrid");
  const metricNodes = [];
  if (metricsGrid) {
    data.metrics.forEach((m) => {
      const item = document.createElement("div");
      item.className = "metric-item";
      const v = document.createElement("span"); v.className = "metric-v";
      v.dataset.target = m.value; v.dataset.suffix = m.suffix || "";
      v.textContent = reduceMotion ? (m.value + (m.suffix || "")) : "0" + (m.suffix || "");
      const l = document.createElement("span"); l.className = "metric-l"; l.textContent = m.label;
      item.append(v, l);
      metricsGrid.appendChild(item);
      metricNodes.push(v);
    });
  }

  /* ---------- Skills ---------- */
  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid) {
    Object.entries(data.skills).forEach(([cat, items]) => {
      const grp = document.createElement("div"); grp.className = "skill-grp";
      const h = document.createElement("h4"); h.textContent = cat;
      const chips = document.createElement("div"); chips.className = "chips";
      items.forEach((s) => {
        const c = document.createElement("span"); c.className = "chip"; c.textContent = s;
        chips.appendChild(c);
      });
      grp.append(h, chips);
      skillsGrid.appendChild(grp);
    });
  }

  /* ---------- Contact ---------- */
  setText("contactIntro", data.contact.intro || "");
  const contactGrid = document.getElementById("contactGrid");
  if (contactGrid) {
    const items = [
      { key: "email", label: "Email", icon: "@", url: "mailto:" + data.contact.email, text: data.contact.email },
      { key: "linkedin", label: "LinkedIn", icon: "in", url: data.contact.linkedin, text: "Connect di LinkedIn" },
      { key: "github", label: "GitHub", icon: "GH", url: data.contact.github, text: "Lihat repository" },
      { key: "whatsapp", label: "WhatsApp", icon: "WA", url: data.contact.whatsapp, text: "Chat langsung" },
      { key: "calendly", label: "Schedule Call", icon: "Cal", url: data.contact.calendly, text: "Booking 30 menit" }
    ];
    items.forEach((m) => {
      if (!data.contact[m.key]) return;
      const a = document.createElement("a");
      a.href = m.url; a.className = "contact-card";
      if (m.key !== "email") { a.target = "_blank"; a.rel = "noopener"; }
      const ico = document.createElement("span"); ico.className = "c-ico"; ico.textContent = m.icon;
      const body = document.createElement("div"); body.className = "c-body";
      const lab = document.createElement("span"); lab.className = "c-lab"; lab.textContent = m.label;
      const txt = document.createElement("span"); txt.className = "c-txt"; txt.textContent = m.text;
      body.append(lab, txt);
      a.append(ico, body);
      contactGrid.appendChild(a);
    });
  }

  /* ---------- Year ---------- */
  setText("yr", new Date().getFullYear());

  /* ---------- Counters ---------- */
  function animateCounter(node) {
    if (reduceMotion) return;
    const target = parseInt(node.dataset.target, 10) || 0;
    const suffix = node.dataset.suffix || "";
    const duration = 1600;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Reveal observer ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          if (e.target.id === "metrics") metricNodes.forEach(animateCounter);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    reveals.forEach((r) => io.observe(r));
  } else {
    reveals.forEach((r) => r.classList.add("in"));
    metricNodes.forEach((n) => { n.textContent = n.dataset.target + (n.dataset.suffix || ""); });
  }

  /* ---------- Topbar scroll state ---------- */
  const topbar = document.getElementById("topbar");
  if (topbar) {
    const onScroll = () => { topbar.classList.toggle("scrolled", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Active nav ---------- */
  const navLinks = document.querySelectorAll(".topnav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    const map = {};
    navLinks.forEach((a) => {
      const id = a.getAttribute("href").slice(1);
      const sec = document.getElementById(id);
      if (sec) map[id] = a;
    });
    const navIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const link = map[e.target.id];
        if (!link) return;
        if (e.isIntersecting) {
          navLinks.forEach((n) => n.classList.remove("active"));
          link.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach((id) => navIo.observe(document.getElementById(id)));
  }

  /* ---------- Project Modal ---------- */
  const modal = document.getElementById("projModal");

  function openProjectModal(w) {
    if (!modal) return;
    setText("modalCat", w.category + " · " + w.year);
    setText("modalTitle", w.title);
    setText("modalResult", w.resultMetric);
    setText("modalDesc", w.description);
    const d = w.details || {};
    setText("modalClient", d.client || "—");
    setText("modalScope", d.scope || "—");
    setText("modalOutcome", d.outcome || "—");
    const stackBox = document.getElementById("modalStack");
    if (stackBox) {
      stackBox.textContent = "";
      (w.stack || []).forEach((s) => {
        const c = document.createElement("span"); c.className = "chip"; c.textContent = s;
        stackBox.appendChild(c);
      });
    }
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("open"));
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) setTimeout(() => closeBtn.focus(), 60);
  }
  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => { modal.hidden = true; }, 280);
  }
  if (modal) {
    modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeProjectModal));
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeProjectModal();
  });

  /* ---------- Smooth in-page scroll ---------- */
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

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");
  window.FoliOpusPremium = {
    showToast(msg) {
      if (!toast) return;
      toastMsg.textContent = msg;
      toast.classList.add("show");
      clearTimeout(this._t);
      this._t = setTimeout(() => toast.classList.remove("show"), 3200);
    }
  };
})();
