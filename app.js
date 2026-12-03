/* UntungLab — kalkulator biaya & margin Shopee / TikTok Shop 2026
 * Tarif mengacu halaman resmi Shopee Seller Centre dan Seller University
 * TikTok Shop & Tokopedia yang dibaca 3 Desember 2026.
 */
(function () {
  'use strict';

  var CATS = [
    { id: 'fashion-wanita', name: 'Fashion wanita (atasan, dress, celana)', shopee: { admin: 8.25, mall: 9.95, gox: 9, goxK: 11 }, tiktok: { plat: 9.25, dyn: 8, gxp: 4 }, sRange: '8,25–10%', tRange: '9,25–10%' },
    { id: 'fashion-pria', name: 'Fashion pria (kaos, kemeja, celana)', shopee: { admin: 8.25, mall: 9.95, gox: 9.5, goxK: 11.5 }, tiktok: { plat: 9.25, dyn: 8, gxp: 4 }, sRange: '8,25–10%', tRange: '9,25%' },
    { id: 'fashion-muslim', name: 'Fashion muslim (hijab, gamis, khimar)', shopee: { admin: 8.25, mall: 9.95, gox: 9, goxK: 11 }, tiktok: { plat: 9.25, dyn: 8, gxp: 4 }, sRange: '8,25–10%', tRange: '9,25–10%' },
    { id: 'fashion-anak', name: 'Fashion bayi & anak', shopee: { admin: 9, mall: 10.2, gox: 9, goxK: 11 }, tiktok: { plat: 10, dyn: 7.5, gxp: 2.5 }, sRange: '4,25–9%', tRange: '5,25–10%' },
    { id: 'sepatu', name: 'Sepatu (pria & wanita)', shopee: { admin: 9, mall: 10.2, gox: 10.5, goxK: 12.5 }, tiktok: { plat: 10, dyn: 8, gxp: 4 }, sRange: '9%', tRange: '10%' },
    { id: 'tas', name: 'Tas & koper', shopee: { admin: 9, mall: 10.2, gox: 11, goxK: 13 }, tiktok: { plat: 10, dyn: 8, gxp: 4 }, sRange: '9–10%', tRange: '10%' },
    { id: 'aksesoris', name: 'Aksesoris fashion & jam tangan', shopee: { admin: 9, mall: 10.2, gox: 11, goxK: 13 }, tiktok: { plat: 10, dyn: 7.5, gxp: 3.5 }, sRange: '4,25–9%', tRange: '4,75–10%' },
    { id: 'kecantikan', name: 'Perawatan & kecantikan (skincare, makeup)', shopee: { admin: 8.25, mall: 9.95, gox: 9, goxK: 11 }, tiktok: { plat: 9.25, dyn: 7, gxp: 3 }, sRange: '8,25%', tRange: '8–10%' },
    { id: 'kesehatan', name: 'Kesehatan (vitamin, alat kesehatan)', shopee: { admin: 9, mall: 7.7, gox: 9, goxK: 11 }, tiktok: { plat: 7.5, dyn: 6.5, gxp: 4 }, sRange: '9–10%', tRange: '7,5–10%' },
    { id: 'makanan', name: 'Makanan & minuman (snack, kopi, frozen)', shopee: { admin: 6.75, mall: 10.2, gox: 9.5, goxK: 11.5 }, tiktok: { plat: 7.75, dyn: 6.5, gxp: 3.5 }, sRange: '6,5–10%', tRange: '7,5–10%' },
    { id: 'ibu-bayi', name: 'Ibu & bayi (popok, botol, mainan bayi)', shopee: { admin: 8.25, mall: 10.2, gox: 9, goxK: 11 }, tiktok: { plat: 9.25, dyn: 7, gxp: 4 }, sRange: '6,5–10%', tRange: '5,25–10%' },
    { id: 'hp', name: 'Handphone & aksesoris (casing, charger)', shopee: { admin: 10, mall: 10.2, gox: 8.5, goxK: 10.5 }, tiktok: { plat: 10, dyn: 3, gxp: 2 }, sRange: '5,25–10%', tRange: '4,75–10%' },
    { id: 'elektronik', name: 'Elektronik & audio (TWS, speaker, lampu)', shopee: { admin: 9, mall: 7.2, gox: 8.5, goxK: 10.5 }, tiktok: { plat: 10, dyn: 3, gxp: 2 }, sRange: '5,25–10%', tRange: '4,75–10%' },
    { id: 'komputer', name: 'Komputer & aksesoris (keyboard, mouse)', shopee: { admin: 5.25, mall: 4.2, gox: 8.5, goxK: 10.5 }, tiktok: { plat: 4.75, dyn: 4, gxp: 2.5 }, sRange: '5,25–6,75%', tRange: '4,75–8%' },
    { id: 'kamera', name: 'Kamera & drone', shopee: { admin: 6.5, mall: 7.2, gox: 8.5, goxK: 10.5 }, tiktok: { plat: 10, dyn: 3, gxp: 2 }, sRange: '6,5–9,5%', tRange: '4,75–10%' },
    { id: 'gaming', name: 'Gaming & konsol', shopee: { admin: 9.5, mall: 7.7, gox: 8.5, goxK: 10.5 }, tiktok: { plat: 10, dyn: 3, gxp: 2 }, sRange: '9–9,5%', tRange: '4,75–10%' },
    { id: 'rumah', name: 'Perlengkapan rumah (organizer, dekorasi)', shopee: { admin: 10, mall: 11.7, gox: 11, goxK: 13 }, tiktok: { plat: 10, dyn: 8, gxp: 2.5 }, sRange: '6,5–10%', tRange: '9,25–10,2%' },
    { id: 'dapur', name: 'Peralatan dapur & masak', shopee: { admin: 10, mall: 11.7, gox: 11, goxK: 13 }, tiktok: { plat: 10, dyn: 8, gxp: 3.5 }, sRange: '6,5–10%', tRange: '7,5–10%' },
    { id: 'furnitur', name: 'Furnitur (meja, rak, kursi)', shopee: { admin: 10, mall: 11.7, gox: 11, goxK: 13 }, tiktok: { plat: 10, dyn: 6.5, gxp: 3.5 }, sRange: '6,5–10%', tRange: '9,5–10%' },
    { id: 'olahraga', name: 'Olahraga & outdoor', shopee: { admin: 10, mall: 11.7, gox: 11, goxK: 13 }, tiktok: { plat: 10, dyn: 6.5, gxp: 4 }, sRange: '8,25–10%', tRange: '9,5–10%' },
    { id: 'hobi', name: 'Mainan, hobi & koleksi', shopee: { admin: 9.5, mall: 7.7, gox: 11, goxK: 13 }, tiktok: { plat: 9.5, dyn: 8, gxp: 3.5 }, sRange: '9–9,5%', tRange: '9,5%' },
    { id: 'buku', name: 'Buku & alat tulis', shopee: { admin: 9, mall: 7.2, gox: 9, goxK: 11 }, tiktok: { plat: 10, dyn: 8, gxp: 3 }, sRange: '9–10%', tRange: '9,5–10%' },
    { id: 'hewan', name: 'Hewan peliharaan (makanan, pasir, aksesoris)', shopee: { admin: 9.5, mall: 7.7, gox: 11, goxK: 13 }, tiktok: { plat: 9.5, dyn: 8, gxp: 2.5 }, sRange: '9,5%', tRange: '9,5%' },
    { id: 'otomotif', name: 'Otomotif (mobil & sepeda motor)', shopee: { admin: 8.25, mall: 10.45, gox: 9.5, goxK: 11.5 }, tiktok: { plat: 9.25, dyn: 7.5, gxp: 3.5 }, sRange: '2,5–9,5%', tRange: '2,5–9,5%' },
    { id: 'perkakas', name: 'Perkakas & perbaikan rumah', shopee: { admin: 10, mall: 11.7, gox: 11, goxK: 13 }, tiktok: { plat: 10, dyn: 7.5, gxp: 3.5 }, sRange: '6,5–10%', tRange: '6,25–10%' },
    { id: 'lainnya', name: 'Kategori lain / tidak yakin', shopee: { admin: 9, mall: 10.2, gox: 10, goxK: 12 }, tiktok: { plat: 9.5, dyn: 7.5, gxp: 3.5 }, sRange: '2,5–10%', tRange: '2,5–10.2%' }
  ];

  var TM = {
    'fashion-wanita': 9.25, 'fashion-pria': 9.25, 'fashion-muslim': 9.25, 'fashion-anak': 10.7,
    'sepatu': 10, 'tas': 10, 'aksesoris': 10, 'kecantikan': 8, 'kesehatan': 7.5,
    'makanan': 7.5, 'ibu-bayi': 9.25, 'hp': 10, 'elektronik': 10, 'komputer': 4.75,
    'kamera': 10, 'gaming': 10, 'rumah': 9.25, 'dapur': 7.5, 'furnitur': 9.5,
    'olahraga': 9.5, 'hobi': 9.5, 'buku': 9.5, 'hewan': 9.5, 'otomotif': 9.25,
    'perkakas': 7.5, 'lainnya': 9.5
  };
  CATS.forEach(function (c) { c.tiktok.mall = TM[c.id] || c.tiktok.plat; });

  var DEFAULT = {
    platform: 'compare', seller: 'reguler', cat: 'fashion-wanita',
    price: 150000, discount: 0, hpp: 70000, packaging: 3000, ads: 10, other: 0,
    gox: true, goxType: 'reguler', promo: 'none', live: false, preorder: false, insurance: false,
    gxp: false, gxpSuper: false, liveSpecial: false, logistics: 1000,
    pph22: true, umkm: false, target: 20, r: null
  };

  function ratesOf(cat) {
    return { sa: cat.shopee.admin, sm: cat.shopee.mall, sg: cat.shopee.gox, sgk: cat.shopee.goxK,
      tp: cat.tiktok.plat, tm: cat.tiktok.mall, td: cat.tiktok.dyn, tg: cat.tiktok.gxp };
  }

  function catById(id) {
    for (var i = 0; i < CATS.length; i++) { if (CATS[i].id === id) return CATS[i]; }
    return CATS[0];
  }
  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function num(v) {
    var s = String(v == null ? '' : v).trim().replace(/[^\d,.-]/g, '');
    if (s.indexOf(',') >= 0) { s = s.replace(/\./g, '').replace(',', '.'); }
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) { s = s.replace(/\./g, ''); }
    var n = parseFloat(s); return isFinite(n) ? n : 0;
  }
  function fmt(n) {
    var neg = n < 0; n = Math.round(Math.abs(n));
    return (neg ? '−Rp ' : 'Rp ') + n.toLocaleString('id-ID');
  }
  function fmtPct(n, d) {
    if (!isFinite(n)) return '—';
    return (Math.round(n * 100) / 100).toLocaleString('id-ID', { maximumFractionDigits: (d === undefined ? 2 : d) }) + '%';
  }

  function compute(platform, st) {
    var cat = catById(st.cat);
    var base = Math.max(0, st.price - st.discount);
    var mall = st.seller === 'mall';
    var umkm = st.umkm ? 0.5 : 1;
    var rows = [];
    function add(label, rate, amount, capped) {
      if (amount > 0.5) rows.push({ label: label, rate: rate, amount: amount, capped: !!capped });
    }
    if (platform === 'shopee') {
      var ar = mall ? st.r.sm : st.r.sa;
      add('Biaya administrasi' + (st.umkm ? ' (potongan UMKM 50%)' : ''), ar * umkm, base * ar / 100 * umkm);
      add('Biaya proses pesanan', null, 1250);
      if (mall) { var mp = base * 0.018; add('Biaya pembayaran Mall', 1.8, Math.min(mp, 50000), mp > 50000); }
      if (st.gox) {
        var gr = st.goxType === 'khusus' ? st.r.sgk : st.r.sg;
        var gcap = st.goxType === 'khusus' ? 80000 : 60000;
        var ga = base * gr / 100;
        add('Gratis Ongkir XTRA (' + (st.goxType === 'khusus' ? 'ukuran khusus' : 'reguler') + ')', gr, Math.min(ga, gcap), ga > gcap);
      }
      if (st.promo === 'xtra') { var p1 = base * 0.045; add('Promo XTRA', 4.5, Math.min(p1, 60000), p1 > 60000); }
      if (st.promo === 'xtraplus') { var p2 = base * 0.065; add('Promo XTRA+', 6.5, Math.min(p2, 80000), p2 > 80000); }
      if (st.live) { var lr = st.promo === 'none' ? 3 : 2; var la = base * lr / 100; add('Shopee Live / Video XTRA', lr, Math.min(la, 20000), la > 20000); }
      if (st.preorder) add('Biaya pre-order', 3, base * 0.03);
      if (st.insurance) add('Asuransi pengiriman', 0.5, base * 0.005);
    } else {
      var pr = mall ? st.r.tm : st.r.tp;
      add('Komisi platform' + (st.umkm ? ' (potongan UMKM 50%)' : ''), pr * umkm, base * pr / 100 * umkm);
      var da = base * st.r.td / 100;
      add('Komisi dinamis (termasuk gratis ongkir)', st.r.td, Math.min(da, 60000), da > 60000);
      add('Biaya pemrosesan pesanan', null, 1250);
      if (mall) { var tm = base * 0.018; add('Biaya layanan Mall', 1.8, Math.min(tm, 50000), tm > 50000); }
      if (st.gxp) add('Growth Xtra', st.r.tg, base * st.r.tg / 100);
      if (st.gxpSuper) { var gs = base * 0.02; add('Growth Xtra Super', 2, Math.min(gs, 20000), gs > 20000); }
      if (st.liveSpecial) { var ls = base * 0.02; add('Live Specials', 2, Math.min(ls, 20000), ls > 20000); }
      if (st.preorder) add('Biaya pre-order', 3, base * 0.03);
      if (st.logistics > 0) add('Biaya layanan logistik', null, st.logistics);
    }
    var feeTotal = 0;
    for (var i = 0; i < rows.length; i++) feeTotal += rows[i].amount;
    var tax = st.pph22 ? base * 0.005 : 0;
    var payout = st.price - feeTotal - tax;
    var ads = st.price * st.ads / 100;
    var profit = payout - st.hpp - st.packaging - ads - st.other;
    return {
      rows: rows, feeTotal: feeTotal, tax: tax, payout: payout, ads: ads,
      profit: profit, margin: st.price > 0 ? profit / st.price * 100 : 0,
      base: base, feePct: st.price > 0 ? (feeTotal + tax) / st.price * 100 : 0
    };
  }

  function withPrice(st, p) {
    var c = {};
    for (var k in st) { if (Object.prototype.hasOwnProperty.call(st, k)) c[k] = st[k]; }
    c.price = p; return c;
  }

  /* Harga terendah supaya laba = 0, lalu harga untuk target margin. */
  function solve(st, platform, targetPct) {
    var f = function (p) {
      var r = compute(platform, withPrice(st, p));
      return r.profit - (targetPct / 100) * p;
    };
    var hi = 1000000000, lo = 1;
    if (f(hi) < 0) return null;
    if (f(lo) >= 0) return 0;
    for (var i = 0; i < 90; i++) {
      var mid = (lo + hi) / 2;
      if (f(mid) < 0) lo = mid; else hi = mid;
    }
    return Math.ceil(hi / 100) * 100;
  }

  /* ---------- state <-> URL ---------- */
  var RATE_MAP = { ra: 'sa', rm: 'sm', rg: 'sg', rgk: 'sgk', tp: 'tp', tm: 'tm', td: 'td', tg: 'tg' };

  var QS = ['platform', 'seller', 'cat', 'price', 'discount', 'hpp', 'packaging', 'ads', 'other',
    'gox', 'goxType', 'promo', 'live', 'preorder', 'insurance', 'gxp', 'gxpSuper',
    'liveSpecial', 'logistics', 'pph22', 'umkm', 'target', 'ra', 'rm', 'rg', 'rgk', 'tp', 'tm', 'td', 'tg'];

  function readUrl(st) {
    if (!location.search) return st;
    var q = new URLSearchParams(location.search);
    QS.forEach(function (k) {
      if (!q.has(k)) return;
      var v = q.get(k);
      if (RATE_MAP[k]) st.r[RATE_MAP[k]] = num(v);
      else if (['price', 'discount', 'hpp', 'packaging', 'ads', 'other', 'logistics', 'target'].indexOf(k) >= 0) st[k] = num(v);
      else if (['gox', 'live', 'preorder', 'insurance', 'gxp', 'gxpSuper', 'liveSpecial', 'pph22', 'umkm'].indexOf(k) >= 0) st[k] = (v === '1' || v === 'true');
      else st[k] = v;
    });
    if (!catById(st.cat) || catById(st.cat).id !== st.cat) st.cat = DEFAULT.cat;
    if (['shopee', 'tiktok', 'compare'].indexOf(st.platform) < 0) st.platform = DEFAULT.platform;
    if (['reguler', 'mall'].indexOf(st.seller) < 0) st.seller = 'reguler';
    if (['none', 'xtra', 'xtraplus'].indexOf(st.promo) < 0) st.promo = 'none';
    return st;
  }

  function writeUrl(st) {
    if (!history.replaceState) return;
    var q = new URLSearchParams();
    QS.forEach(function (k) {
      var v = RATE_MAP[k] ? st.r[RATE_MAP[k]] : st[k];
      if (typeof v === 'boolean') v = v ? '1' : '0';
      if (v !== '' && v !== null && v !== undefined) q.set(k, v);
    });
    try { history.replaceState(null, '', location.pathname + '?' + q.toString()); } catch (e) { }
  }

  /* ---------- UI ---------- */
  function init(opts) {
    var root = document.getElementById('calc');
    if (!root) return;
    var st = {};
    for (var k in DEFAULT) { if (Object.prototype.hasOwnProperty.call(DEFAULT, k)) st[k] = DEFAULT[k]; }
    st.r = ratesOf(catById(st.cat));
    var forced = root.getAttribute('data-platform');
    if (forced) st.platform = forced;
    readUrl(st);
    if (forced && !location.search) st.platform = forced;

    var $ = function (id) { return document.getElementById(id); };
    var el = {
      platform: $('f-platform'), seller: $('f-seller'), cat: $('f-cat'),
      price: $('f-price'), discount: $('f-discount'), hpp: $('f-hpp'), packaging: $('f-packaging'),
      ads: $('f-ads'), other: $('f-other'), target: $('f-target'), logistics: $('f-logistics'),
      gox: $('f-gox'), goxType: $('f-gox-type'), promo: $('f-promo'), live: $('f-live'),
      preorder: $('f-preorder'), insurance: $('f-insurance'), gxp: $('f-gxp'),
      gxpSuper: $('f-gxp-super'), liveSpecial: $('f-live-special'), pph22: $('f-pph22'), umkm: $('f-umkm'),
      ra: $('f-r-admin'), rm: $('f-r-mall'), rg: $('f-r-gox'), rgk: $('f-r-goxk'),
      tp: $('f-r-tplat'), tm: $('f-r-tmall'), td: $('f-r-tdyn'), tg: $('f-r-gxp'),
      shopeeBox: $('box-shopee'), tiktokBox: $('box-tiktok'), commonBox: $('box-common')
    };

    // populate categories
    if (el.cat) {
      CATS.forEach(function (c) {
        var o = document.createElement('option');
        o.value = c.id; o.textContent = c.name; el.cat.appendChild(o);
      });
    }

    function syncInputs() {
      if (el.platform && !forced) el.platform.value = st.platform;
      if (el.seller) el.seller.value = st.seller;
      if (el.cat) el.cat.value = st.cat;
      ['price', 'discount', 'hpp', 'packaging', 'other', 'logistics'].forEach(function (k) {
        if (el[k]) el[k].value = Math.round(st[k]).toLocaleString('id-ID');
      });
      ['ads', 'target'].forEach(function (k) {
        if (el[k]) el[k].value = String(st[k]).replace('.', ',');
      });
      if (el.gox) el.gox.checked = st.gox;
      if (el.goxType) el.goxType.value = st.goxType;
      if (el.promo) el.promo.value = st.promo;
      if (el.live) el.live.checked = st.live;
      if (el.preorder) el.preorder.checked = st.preorder;
      if (el.insurance) el.insurance.checked = st.insurance;
      if (el.gxp) el.gxp.checked = st.gxp;
      if (el.gxpSuper) el.gxpSuper.checked = st.gxpSuper;
      if (el.liveSpecial) el.liveSpecial.checked = st.liveSpecial;
      if (el.pph22) el.pph22.checked = st.pph22;
      if (el.umkm) el.umkm.checked = st.umkm;
      ['ra', 'rm', 'rg', 'rgk', 'tp', 'tm', 'td', 'tg'].forEach(function (k) {
        if (el[k]) el[k].value = String(st.r[RATE_MAP[k]]).replace('.', ',');
      });
    }

    function read() {
      if (el.platform && !forced) st.platform = el.platform.value;
      if (el.seller) st.seller = el.seller.value;
      if (el.cat) st.cat = el.cat.value;
      ['price', 'discount', 'hpp', 'packaging', 'ads', 'other', 'target', 'logistics'].forEach(function (k) {
        if (el[k]) st[k] = Math.max(0, num(el[k].value));
      });
      if (el.gox) st.gox = el.gox.checked;
      if (el.goxType) st.goxType = el.goxType.value;
      if (el.promo) st.promo = el.promo.value;
      if (el.live) st.live = el.live.checked;
      if (el.preorder) st.preorder = el.preorder.checked;
      if (el.insurance) st.insurance = el.insurance.checked;
      if (el.gxp) st.gxp = el.gxp.checked;
      if (el.gxpSuper) st.gxpSuper = el.gxpSuper.checked;
      if (el.liveSpecial) st.liveSpecial = el.liveSpecial.checked;
      if (el.pph22) st.pph22 = el.pph22.checked;
      if (el.umkm) st.umkm = el.umkm.checked;
      ['ra', 'rm', 'rg', 'rgk', 'tp', 'tm', 'td', 'tg'].forEach(function (k) {
        if (el[k]) st.r[RATE_MAP[k]] = Math.max(0, num(el[k].value));
      });
    }

    function showPlatformBlocks() {
      var p = st.platform;
      if (el.shopeeBox) el.shopeeBox.hidden = (p === 'tiktok');
      if (el.tiktokBox) el.tiktokBox.hidden = (p === 'shopee');
      var tabs = document.querySelectorAll('[data-plat-tab]');
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.toggle('is-on', tabs[i].getAttribute('data-plat-tab') === p);
        tabs[i].setAttribute('aria-pressed', tabs[i].getAttribute('data-plat-tab') === p ? 'true' : 'false');
      }
    }

    function rowHtml(r) {
      var rate = r.rate === null ? 'per pesanan' : fmtPct(r.rate);
      var capNote = r.capped ? ' <span class="cap">batas maks.</span>' : '';
      return '<tr><td>' + r.label + capNote + '</td><td class="r">' + rate + '</td><td class="r num">' + fmt(r.amount) + '</td></tr>';
    }

    function breakdown(res) {
      var h = '';
      res.rows.forEach(function (r) { h += rowHtml(r); });
      if (res.tax > 0.5) h += '<tr class="tax"><td>PPh 22 (dipotong marketplace)</td><td class="r">0,5%</td><td class="r num">' + fmt(res.tax) + '</td></tr>';
      h += '<tr class="total"><td>Total potongan</td><td class="r">' + fmtPct(res.feePct) + '</td><td class="r num">' + fmt(res.feeTotal + res.tax) + '</td></tr>';
      h += '<tr><td>Dana diterima</td><td></td><td class="r num">' + fmt(res.payout) + '</td></tr>';
      h += '<tr><td>Modal + kemasan + iklan + biaya lain</td><td></td><td class="r num">' + fmt(st.hpp + st.packaging + res.ads + st.other) + '</td></tr>';
      return h;
    }

    function render() {
      read();
      showPlatformBlocks();
      writeUrl(st);
      var platforms = st.platform === 'compare' ? ['shopee', 'tiktok'] : [st.platform];
      var out = {};
      platforms.forEach(function (p) { out[p] = compute(p, st); });

      var main = out[platforms[0]];
      var best = platforms.length > 1 ? (out.shopee.profit >= out.tiktok.profit ? 'shopee' : 'tiktok') : null;

      // headline
      var $profit = $('r-profit'), $margin = $('r-margin'), $payout = $('r-payout'),
        $fees = $('r-fees'), $feesPct = $('r-fees-pct'), $note = $('r-note');
      if ($profit) $profit.textContent = fmt(main.profit);
      if ($margin) {
        $margin.textContent = fmtPct(main.margin, 1);
        $margin.className = 'badge ' + (main.margin < 0 ? 'bad' : main.margin < 10 ? 'warn' : 'good');
      }
      if ($payout) $payout.textContent = fmt(main.payout);
      if ($fees) $fees.textContent = fmt(main.feeTotal + main.tax);
      if ($feesPct) $feesPct.textContent = fmtPct(main.feePct, 1) + ' dari harga';

      var card = $('result-card');
      if (card) {
        card.classList.toggle('is-loss', main.profit < 0);
        card.classList.toggle('is-thin', main.profit >= 0 && main.margin < 10);
      }
      if ($note) {
        $note.textContent = main.profit < 0
          ? 'Rugi ' + fmt(Math.abs(main.profit)) + ' tiap pesanan. Naikkan harga atau tekan biaya.'
          : (main.margin < 10 ? 'Margin tipis. Satu retur atau iklan naik bisa menghapus labanya.' : 'Setelah semua biaya platform, iklan, dan modal.');
      }

      // BEP + recommended
      var bep = solve(st, platforms[0], 0);
      var rec = solve(st, platforms[0], clamp(st.target, 1, 80));
      var $bep = $('r-bep'), $rec = $('r-rec'), $recLabel = $('r-rec-label'), $gap = $('r-gap');
      var $bepLabel = $('r-bep-label');
      if ($bepLabel) $bepLabel.textContent = 'Harga BEP (' + (platforms[0] === 'shopee' ? 'Shopee' : 'TikTok') + ')';
      if ($bep) $bep.textContent = bep === null ? 'Tidak mungkin' : (bep === 0 ? 'Rp 0' : fmt(bep));
      if ($rec) $rec.textContent = rec === null ? 'Tidak mungkin' : fmt(rec);
      if ($recLabel) $recLabel.textContent = 'Harga untuk margin ' + fmtPct(st.target, 0);
      if ($gap) {
        if (bep === null) $gap.textContent = 'Persentase biaya sudah melebihi 100% harga — cek tarif dan program.';
        else if (st.price < bep) $gap.textContent = 'Harga sekarang ' + fmt(st.price) + ' masih di bawah BEP ' + fmt(bep) + '.';
        else $gap.textContent = 'Harga sekarang ' + fmt(st.price) + ' · ' + fmt(st.price - bep) + ' di atas BEP.';
      }

      // breakdown
      var $bd = $('r-breakdown');
      if ($bd) $bd.innerHTML = breakdown(main);
      var $bdTitle = $('r-breakdown-title');
      if ($bdTitle) $bdTitle.textContent = 'Rincian ' + (platforms[0] === 'shopee' ? 'Shopee' : 'TikTok Shop');

      // comparison
      var cmp = $('compare');
      if (cmp) {
        if (platforms.length < 2) { cmp.hidden = true; }
        else {
          cmp.hidden = false;
          ['shopee', 'tiktok'].forEach(function (p) {
            var r = out[p];
            var box = cmp.querySelector('[data-cmp="' + p + '"]');
            if (!box) return;
            box.classList.toggle('win', best === p);
            box.querySelector('[data-cmp-profit]').textContent = fmt(r.profit);
            box.querySelector('[data-cmp-margin]').textContent = fmtPct(r.margin, 1);
            box.querySelector('[data-cmp-fees]').textContent = fmt(r.feeTotal + r.tax);
            box.querySelector('[data-cmp-pct]').textContent = fmtPct(r.feePct, 1);
            box.querySelector('[data-cmp-rows]').innerHTML = breakdown(r);
            var badge = box.querySelector('[data-cmp-badge]');
            if (badge) {
              badge.textContent = best === p ? 'Lebih untung' : 'Selisih ' + fmt(Math.abs(out.shopee.profit - out.tiktok.profit));
              badge.className = 'cmp-badge ' + (best === p ? 'win' : '');
            }
          });
          var $diff = $('cmp-diff');
          if ($diff) {
            var d = Math.abs(out.shopee.profit - out.tiktok.profit);
            $diff.textContent = d < 1 ? 'Hasilnya sama.' : (best === 'shopee' ? 'Shopee lebih untung ' : 'TikTok Shop lebih untung ') + fmt(d) + ' per pesanan pada harga yang sama.';
          }
        }
      }

      // effective rate hint
      var $hint = $('cat-hint');
      if ($hint) {
        var c = catById(st.cat);
        $hint.textContent = 'Shopee admin ' + fmtPct(st.seller === 'mall' ? c.shopee.mall : c.shopee.admin) +
          ' (rentang ' + c.sRange + ') · GOX ' + fmtPct(c.shopee.gox) + ' · TikTok ' + fmtPct(c.tiktok.plat) +
          ' + dinamis ' + fmtPct(c.tiktok.dyn) + ' (rentang ' + c.tRange + ')';
      }

      // share text container for report-share
      var live = $('live-announce');
      if (live) live.textContent = 'Laba bersih ' + fmt(main.profit) + ' per pesanan, margin ' + fmtPct(main.margin, 1) + '.';
    }

    var inputs = root.querySelectorAll('input, select');
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('input', render);
      inputs[i].addEventListener('change', render);
    }
    if (el.cat) {
      el.cat.addEventListener('change', function () {
        st.r = ratesOf(catById(el.cat.value));
        ['ra', 'rm', 'rg', 'rgk', 'tp', 'tm', 'td', 'tg'].forEach(function (k) {
          if (el[k]) el[k].value = String(st.r[RATE_MAP[k]]).replace('.', ',');
        });
        render();
      });
    }
    var tabs = document.querySelectorAll('[data-plat-tab]');
    for (var j = 0; j < tabs.length; j++) {
      tabs[j].addEventListener('click', function () {
        if (forced) return;
        st.platform = this.getAttribute('data-plat-tab');
        var seg = document.getElementById('f-platform');
        if (seg) seg.value = st.platform;
        render();
      });
    }
    // number inputs: format thousands on blur
    ['f-price', 'f-discount', 'f-hpp', 'f-packaging', 'f-other', 'f-logistics'].forEach(function (id) {
      var n = $(id); if (!n) return;
      n.addEventListener('blur', function () {
        var v = Math.round(num(n.value));
        st[id.slice(2)] = v;
        n.value = v.toLocaleString('id-ID');
        render();
      });
    });

    syncInputs();
    render();
    window.UntungLab = { compute: compute, solve: solve, state: st, render: render };
  }

  document.addEventListener('DOMContentLoaded', function () { init({}); });
})();
