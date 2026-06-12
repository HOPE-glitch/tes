(function () {
  'use strict';
  const D = window.PORTFOLIO_DATA;
  if (!D) { console.error('PORTFOLIO_DATA not loaded'); return; }

  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Meta
  document.title = D.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', D.meta.description);

  // Profile
  set('name', D.profile.name);
  set('role', D.profile.role);
  set('tagline', D.profile.tagline);
  set('loc', D.profile.location);
  set('statusTxt', D.profile.available ? 'Available for work' : 'Currently unavailable');

  const avatar = document.getElementById('avatar');
  if (avatar) avatar.textContent = D.profile.avatarInitial || D.profile.name.charAt(0);

  // Bio
  set('bio', D.bio);

  // Skills
  const skillsList = document.getElementById('skillsList');
  if (skillsList && Array.isArray(D.skills)) {
    D.skills.forEach(s => {
      const row = document.createElement('div');
      row.className = 'skill';
      const top = document.createElement('div');
      top.className = 'skill-top';
      const n = document.createElement('span'); n.className = 'skill-name'; n.textContent = s.name;
      const p = document.createElement('span'); p.className = 'skill-pct'; p.textContent = s.level + '%';
      top.append(n, p);
      const bar = document.createElement('div'); bar.className = 'skill-bar';
      const fill = document.createElement('div'); fill.className = 'skill-fill';
      bar.appendChild(fill);
      row.append(top, bar);
      skillsList.appendChild(row);
      requestAnimationFrame(() => { fill.style.width = s.level + '%'; });
    });
  }

  // Projects
  const projectsList = document.getElementById('projectsList');
  if (projectsList && Array.isArray(D.projects)) {
    D.projects.forEach(p => {
      const card = document.createElement('article');
      card.className = 'project';
      const h = document.createElement('h3'); h.textContent = p.title;
      const desc = document.createElement('p'); desc.textContent = p.description;
      const stack = document.createElement('div'); stack.className = 'stack';
      (p.stack || []).forEach(t => {
        const s = document.createElement('span'); s.textContent = t; stack.appendChild(s);
      });
      const link = document.createElement('a');
      link.href = p.link || '#';
      link.textContent = 'Lihat proyek →';
      if (p.link && p.link.startsWith('http')) { link.target = '_blank'; link.rel = 'noopener'; }
      card.append(h, desc, stack, link);
      projectsList.appendChild(card);
    });
  }

  // Contact
  const contacts = document.getElementById('contacts');
  if (contacts && D.contact) {
    const items = [
      { label: '✉ Email', href: 'mailto:' + D.contact.email },
      { label: '⌘ GitHub', href: D.contact.github },
      { label: 'in LinkedIn', href: D.contact.linkedin }
    ];
    items.forEach(it => {
      if (!it.href || it.href === 'mailto:') return;
      const a = document.createElement('a');
      a.href = it.href; a.textContent = it.label;
      if (it.href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
      contacts.appendChild(a);
    });
  }

  // Year
  set('yr', new Date().getFullYear());
})();
