/* =========================================================
   FoliOpus Admin App
   Frontend-only prototype: localStorage + sessionStorage.
   ========================================================= */
(function () {
  'use strict';

  const CONTENT_KEY = 'foliopus_landing_content';
  const SALES_KEY = 'foliopus_sales_orders';
  const ADMIN_SESSION_KEY = 'foliopus_admin_session';

  const DEFAULT_CONTENT = {
    heroEyebrow: 'Portfolio Digital Interaktif untuk Personal Branding',
    heroTitle: 'Bangun portofolio digital yang membuat profilmu terlihat lebih profesional, modern, dan siap dilirik.',
    heroLead: 'FoliOpus membantumu menyusun website portofolio yang elegan, interaktif, dan siap dipublikasikan—tanpa perlu menulis satu baris kode. Cocok untuk mahasiswa, fresh graduate, freelancer, dan profesional muda yang serius membangun personal branding.',
    heroPrimary: 'Eksplor Template →',
    heroSecondary: 'Lihat Paket Premium',
    navButton: 'Lihat Template →',
    finalTitle: 'Siap punya portofolio digital yang terlihat lebih serius?',
    finalText: 'Pilih template, isi datamu, dan publikasikan dalam hitungan jam—bukan minggu.',
    packages: {
      starter: {
        name: 'FoliOpus Starter',
        price: 'Rp149.000',
        desc: 'Portofolio single-page sederhana, cepat, dan cocok untuk mahasiswa pemula yang baru membangun personal branding.'
      },
      pro: {
        name: 'FoliOpus Pro',
        price: 'Rp299.000',
        desc: 'Portofolio multi-section untuk profesional muda, freelancer, dan personal branding yang lebih serius.'
      },
      premium: {
        name: 'FoliOpus Premium',
        price: 'Rp499.000',
        desc: 'Paket visual eksklusif untuk kreator, software engineer, dan profesional yang ingin terlihat standout di industri.'
      }
    }
  };

  const $ = sel => document.querySelector(sel);
  const fmt = n => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(n || 0));
  const today = () => new Date().toISOString().slice(0, 10);

  function readJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch { return fallback; }
  }
  function writeJSON(key, data) { localStorage.setItem(key, JSON.stringify(data)); }
  function mergeContent(data) {
    return {
      ...DEFAULT_CONTENT,
      ...(data || {}),
      packages: {
        ...DEFAULT_CONTENT.packages,
        ...((data && data.packages) || {}),
        starter: { ...DEFAULT_CONTENT.packages.starter, ...((data && data.packages && data.packages.starter) || {}) },
        pro: { ...DEFAULT_CONTENT.packages.pro, ...((data && data.packages && data.packages.pro) || {}) },
        premium: { ...DEFAULT_CONTENT.packages.premium, ...((data && data.packages && data.packages.premium) || {}) }
      }
    };
  }
  function getContent() { return mergeContent(readJSON(CONTENT_KEY, DEFAULT_CONTENT)); }
  function setContent(data) { writeJSON(CONTENT_KEY, mergeContent(data)); }

  let toastTimer;
  function toast(msg) {
    const el = $('#adminToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function fillForms() {
    const c = getContent();
    $('#heroEyebrow').value = c.heroEyebrow;
    $('#heroTitle').value = c.heroTitle;
    $('#heroLead').value = c.heroLead;
    $('#heroPrimary').value = c.heroPrimary;
    $('#heroSecondary').value = c.heroSecondary;
    $('#navButton').value = c.navButton;
    $('#finalTitle').value = c.finalTitle;
    $('#finalText').value = c.finalText;
    $('#starterName').value = c.packages.starter.name;
    $('#starterPrice').value = c.packages.starter.price;
    $('#starterDesc').value = c.packages.starter.desc;
    $('#proName').value = c.packages.pro.name;
    $('#proPrice').value = c.packages.pro.price;
    $('#proDesc').value = c.packages.pro.desc;
    $('#premiumName').value = c.packages.premium.name;
    $('#premiumPrice').value = c.packages.premium.price;
    $('#premiumDesc').value = c.packages.premium.desc;
  }

  function collectLandingForm() {
    const c = getContent();
    c.heroEyebrow = $('#heroEyebrow').value.trim();
    c.heroTitle = $('#heroTitle').value.trim();
    c.heroLead = $('#heroLead').value.trim();
    c.heroPrimary = $('#heroPrimary').value.trim();
    c.heroSecondary = $('#heroSecondary').value.trim();
    c.navButton = $('#navButton').value.trim();
    c.finalTitle = $('#finalTitle').value.trim();
    c.finalText = $('#finalText').value.trim();
    return c;
  }

  function collectPackageForm() {
    const c = getContent();
    c.packages.starter.name = $('#starterName').value.trim();
    c.packages.starter.price = $('#starterPrice').value.trim();
    c.packages.starter.desc = $('#starterDesc').value.trim();
    c.packages.pro.name = $('#proName').value.trim();
    c.packages.pro.price = $('#proPrice').value.trim();
    c.packages.pro.desc = $('#proDesc').value.trim();
    c.packages.premium.name = $('#premiumName').value.trim();
    c.packages.premium.price = $('#premiumPrice').value.trim();
    c.packages.premium.desc = $('#premiumDesc').value.trim();
    return c;
  }

  function getOrders() { return readJSON(SALES_KEY, []); }
  function setOrders(orders) { writeJSON(SALES_KEY, orders); }

  function renderMetrics() {
    const orders = getOrders();
    const paid = orders.filter(o => o.status === 'Paid').reduce((s,o) => s + Number(o.amount || 0), 0);
    const gross = orders.filter(o => o.status !== 'Cancelled').reduce((s,o) => s + Number(o.amount || 0), 0);
    const pending = orders.filter(o => o.status === 'Pending').length;
    $('#paidRevenue').textContent = fmt(paid);
    $('#grossRevenue').textContent = fmt(gross);
    $('#totalOrders').textContent = orders.length;
    $('#pendingOrders').textContent = pending;
  }

  function statusClass(status) {
    if (status === 'Paid') return 'status-paid';
    if (status === 'Pending') return 'status-pending';
    return 'status-cancelled';
  }

  function renderOrders() {
    const body = $('#ordersBody');
    const orders = getOrders().sort((a,b) => String(b.date).localeCompare(String(a.date)) || b.id - a.id);
    if (!orders.length) {
      body.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:1.5rem">Belum ada transaksi. Tambahkan manual atau klik "Isi Data Contoh".</td></tr>`;
      renderMetrics();
      return;
    }
    body.innerHTML = orders.map(o => `
      <tr data-id="${o.id}">
        <td>${o.date || '-'}</td>
        <td>${escapeHTML(o.buyer || '-')}</td>
        <td>${escapeHTML(o.package || '-')}</td>
        <td>${fmt(o.amount)}</td>
        <td><span class="status-pill ${statusClass(o.status)}">${o.status}</span></td>
        <td>
          <div class="row-actions">
            <select data-action="status">
              <option ${o.status === 'Paid' ? 'selected' : ''}>Paid</option>
              <option ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
              <option ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
            <button class="mini-btn delete" data-action="delete" type="button">Hapus</button>
          </div>
        </td>
      </tr>
    `).join('');
    renderMetrics();
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  }

  function seedOrders() {
    const demo = [
      { id: Date.now() + 1, date: today(), buyer: 'Raka Pratama', package: 'Premium', amount: 499000, status: 'Paid' },
      { id: Date.now() + 2, date: today(), buyer: 'Nadya Putri', package: 'Pro', amount: 299000, status: 'Pending' },
      { id: Date.now() + 3, date: today(), buyer: 'Dimas Arya', package: 'Starter', amount: 149000, status: 'Paid' },
      { id: Date.now() + 4, date: today(), buyer: 'Salsa Amira', package: 'Full-Service', amount: 199000, status: 'Pending' }
    ];
    setOrders(demo);
    renderOrders();
    toast('Data contoh transaksi dimasukkan');
  }

  function exportCSV() {
    const orders = getOrders();
    const rows = [['Tanggal','Customer','Paket','Nominal','Status'], ...orders.map(o => [o.date, o.buyer, o.package, o.amount, o.status])];
    const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `foliopus-transaksi-${today()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast('CSV transaksi dibuat');
  }

  function bindEvents() {
    $('#landingForm').addEventListener('submit', e => {
      e.preventDefault();
      setContent(collectLandingForm());
      toast('Konten landing page disimpan');
    });

    $('#packageForm').addEventListener('submit', e => {
      e.preventDefault();
      setContent(collectPackageForm());
      toast('Paket dan harga disimpan');
    });

    $('#resetLandingBtn').addEventListener('click', () => {
      const current = getContent();
      const next = { ...DEFAULT_CONTENT, packages: current.packages };
      setContent(next);
      fillForms();
      toast('Konten landing di-reset');
    });

    $('#resetPackageBtn').addEventListener('click', () => {
      const current = getContent();
      current.packages = DEFAULT_CONTENT.packages;
      setContent(current);
      fillForms();
      toast('Paket di-reset');
    });

    $('#salesForm').addEventListener('submit', e => {
      e.preventDefault();
      const order = {
        id: Date.now(),
        date: today(),
        buyer: $('#buyerName').value.trim(),
        package: $('#packageName').value,
        amount: Number($('#amount').value || 0),
        status: $('#status').value
      };
      const orders = getOrders();
      orders.push(order);
      setOrders(orders);
      e.target.reset();
      $('#amount').value = '';
      renderOrders();
      toast('Transaksi ditambahkan');
    });

    $('#ordersBody').addEventListener('change', e => {
      if (e.target.dataset.action !== 'status') return;
      const id = Number(e.target.closest('tr').dataset.id);
      const orders = getOrders().map(o => o.id === id ? { ...o, status: e.target.value } : o);
      setOrders(orders);
      renderOrders();
      toast('Status transaksi diperbarui');
    });

    $('#ordersBody').addEventListener('click', e => {
      if (e.target.dataset.action !== 'delete') return;
      const id = Number(e.target.closest('tr').dataset.id);
      setOrders(getOrders().filter(o => o.id !== id));
      renderOrders();
      toast('Transaksi dihapus');
    });

    $('#seedSalesBtn').addEventListener('click', seedOrders);
    $('#exportCsvBtn').addEventListener('click', exportCSV);

    $('#logoutBtn').addEventListener('click', () => {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      sessionStorage.removeItem('foliopus_demo_session');
      localStorage.removeItem('foliOpusUser');
      toast('Logout berhasil');
      setTimeout(() => { window.location.href = '../login.html'; }, 700);
    });

    document.querySelectorAll('.admin-nav a').forEach(a => {
      a.addEventListener('click', () => {
        document.querySelectorAll('.admin-nav a').forEach(x => x.classList.remove('active'));
        a.classList.add('active');
      });
    });
  }

  function checkAdminSession() {
    let session = null;
    try { session = JSON.parse(sessionStorage.getItem(ADMIN_SESSION_KEY)); } catch {}
    const notice = $('#authNotice');
    if (session && session.role === 'admin') {
      notice.innerHTML = '<span>✅</span><div><b>Admin login aktif.</b> Kamu masuk melalui login demo dan sedang mengelola dashboard FoliOpus.</div>';
    } else {
      // Do not force redirect, so the page can still be opened manually for review in VS Code / Live Server.
      notice.innerHTML = '<span>⚠️</span><div><b>Admin page terbuka langsung.</b> Untuk mengetes alur yang benar, buka <code>../login.html</code>, lalu login sebagai <code>admin/admin123</code> atau <code>admin@gmail.com/admin123</code>.</div>';
    }
  }

  if (!localStorage.getItem(CONTENT_KEY)) setContent(DEFAULT_CONTENT);
  fillForms();
  renderOrders();
  bindEvents();
  checkAdminSession();
})();
