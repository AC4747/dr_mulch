/* =========================================================
   Dr. Mulch — catalogue app
   ========================================================= */
(() => {
  "use strict";

  /* ---------- helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } },
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = urlLang || store.get("drmulch.lang", "en");
  if (!I18N[lang]) lang = "en";
  const t = (k, vars) => {
    let s = (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? k;
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, b);
    return s;
  };
  const L = (o) => (o ? o[lang] ?? o.en : "");
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const waLink = (text) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
  const range = (arr) => (arr.length > 1 ? `${Math.min(...arr)}–${Math.max(...arr)}` : `${arr[0]}`);

  /* ---------- product illustration ---------- */
  let uid = 0;
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
    return "#" + [n >> 16, (n >> 8) & 255, n & 255].map((v) => c(v).toString(16).padStart(2, "0")).join("");
  }
  function rollSVG(p) {
    const id = "r" + ++uid;
    const top = p.top, bot = p.bottom;
    const sheetOpacity = p.clear ? 0.55 : 1;
    const holes = p.holes
      ? [0.25, 0.5, 0.75].flatMap((r, ri) =>
          [0.18, 0.38, 0.6, 0.82].map((c) => {
            const y = 145 + r * 110, spread = 1 + r * 0.15;
            const x = 200 + (c - 0.5) * 270 * spread;
            return `<ellipse cx="${x}" cy="${y}" rx="${7 + ri * 1.5}" ry="${3.5 + ri}" fill="#6B4A33"/>`;
          })
        ).join("")
      : "";
    const bioDots = p.bio
      ? Array.from({ length: 22 }, (_, i) => {
          const x = 70 + ((i * 53) % 270), y = 150 + ((i * 37) % 100);
          return `<circle cx="${x}" cy="${y}" r="${1.5 + (i % 3)}" fill="#556B3F" opacity=".7"/>`;
        }).join("")
      : "";
    const thick = p.thick ? 6 : 0;
    return `
<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(L(p.name))}">
  <defs>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${shade(top, -0.08)}"/>
      <stop offset=".55" stop-color="${top}"/>
      <stop offset="1" stop-color="${shade(top, p.sheen ? 0.12 : 0.05)}"/>
    </linearGradient>
    <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${shade(top, 0.18)}"/>
      <stop offset=".28" stop-color="${p.sheen ? "#FFFFFF" : shade(top, 0.1)}" stop-opacity="${p.sheen ? 0.95 : 1}"/>
      <stop offset=".5" stop-color="${top}"/>
      <stop offset="1" stop-color="${shade(top, -0.25)}"/>
    </linearGradient>
    <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".5" stop-color="#fff" stop-opacity="${p.sheen || p.clear ? 0.35 : 0.12}"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${id}g" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#3B2A1C" stop-opacity=".35"/>
      <stop offset="1" stop-color="#3B2A1C" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="200" cy="272" rx="185" ry="20" fill="url(#${id}g)"/>
  ${p.clear ? `<path d="M68 128 L332 128 L352 262 L48 262 Z" fill="#8A6748"/><path d="M68 128 L332 128 L352 262 L48 262 Z" fill="#6E4F35" opacity=".4"/>` : ""}
  <path d="M68 128 L332 128 L352 262 L48 262 Z" fill="url(#${id}s)" opacity="${sheetOpacity}"/>
  ${bioDots}${holes}
  <path d="M68 128 L332 128 L352 262 L48 262 Z" fill="url(#${id}h)"/>
  <path d="M48 262 L352 262 Q346 272 330 274 L70 274 Q54 272 48 262 Z" fill="${bot}"/>
  <rect x="70" y="${66 - thick}" width="262" height="${76 + thick * 2}" fill="url(#${id}c)"/>
  <ellipse cx="332" cy="104" rx="18" ry="${38 + thick}" fill="${shade(top, -0.15)}"/>
  <ellipse cx="70" cy="104" rx="18" ry="${38 + thick}" fill="${shade(bot, 0.06)}"/>
  <ellipse cx="70" cy="104" rx="15" ry="${33 + thick}" fill="none" stroke="${shade(top, -0.05)}" stroke-width="1.5" opacity=".9"/>
  <ellipse cx="70" cy="104" rx="12" ry="${27 + thick}" fill="none" stroke="${shade(bot, 0.2)}" stroke-width="1" opacity=".8"/>
  <ellipse cx="70" cy="104" rx="9" ry="20" fill="#C9A274"/>
  <ellipse cx="70" cy="104" rx="5.5" ry="13" fill="#4A3423"/>
  <rect x="70" y="${74 - thick}" width="262" height="6" fill="#fff" opacity="${p.sheen ? 0.35 : 0.12}"/>
  <text x="200" y="${112}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="20" letter-spacing="2" fill="${isLight(top) ? "#1F4D2E" : "#FFFFFF"}" opacity="${p.clear ? 0.6 : 0.85}">DR.MULCH</text>
</svg>`;
  }
  function isLight(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return 0.299 * r + 0.587 * g + 0.114 * b > 150;
  }

  /* ---------- hero field ---------- */
  function renderHeroField() {
    const svg = $("#heroField");
    const VP = { x: 300, y: 150 };
    const yTop = 182, yBot = 460;
    const at = (xb, s) => ({ x: VP.x + (xb - VP.x) * s, y: VP.y + (yBot - VP.y) * s });
    const sTop = (yTop - VP.y) / (yBot - VP.y);
    const beds = [-420, -170, 80, 330, 580, 830].map((x) => [x, x + 170]);
    let out = `
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE3F2"/><stop offset="1" stop-color="#F7EFD8"/></linearGradient>
        <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B6446"/><stop offset="1" stop-color="#5B3A29"/></linearGradient>
        <linearGradient id="film" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9BA3AE"/><stop offset=".45" stop-color="#EEF1F4"/><stop offset="1" stop-color="#A9B0BA"/></linearGradient>
        <radialGradient id="sunG"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".5" stop-color="#FFD25C"/><stop offset="1" stop-color="#FFD25C" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="600" height="200" fill="url(#sky)"/>
      <circle cx="470" cy="70" r="70" fill="url(#sunG)" class="sun"/>
      <circle cx="470" cy="70" r="26" fill="#FFE08A"/>
      <path d="M0 165 Q80 120 170 150 T340 140 T520 150 T600 140 V200 H0Z" fill="#9CC47A"/>
      <path d="M0 180 Q120 150 240 172 T470 165 T600 172 V200 H0Z" fill="#6FA552"/>
      <rect y="${yTop}" width="600" height="${yBot - yTop}" fill="url(#soil)"/>`;
    beds.forEach(([l, r]) => {
      const a = at(l, sTop), b = at(r, sTop), c = at(r + 20, 1.05), d = at(l - 20, 1.05);
      const ia = at(l + 6, sTop), ib = at(r - 6, sTop);
      out += `<path d="M${d.x} ${d.y} L${a.x} ${a.y} L${b.x} ${b.y} L${c.x} ${c.y}Z" fill="#3E2A1D" opacity=".55"/>`;
      out += `<path d="M${at(l, 1.05).x} ${at(l, 1.05).y} L${ia.x} ${ia.y} L${ib.x} ${ib.y} L${at(r, 1.05).x} ${at(r, 1.05).y}Z" fill="url(#film)"/>`;
    });
    // plants — two staggered rows per bed
    const svals = [0.16, 0.2, 0.25, 0.31, 0.39, 0.49, 0.62, 0.78, 0.98, 1.2];
    let delay = 0;
    beds.forEach(([l, r]) => {
      const w = r - l;
      [l + w * 0.3, l + w * 0.7].forEach((xb, row) => {
        svals.forEach((s, i) => {
          const ss = s * (row ? 1.04 : 1);
          if (ss < sTop + 0.01) return;
          const p = at(xb, ss);
          if (p.x < -30 || p.x > 630 || p.y > 480) return;
          const k = ss * 26;
          const fruit = i % 3 === 1 ? `<circle cx="${k * 0.35}" cy="${-k * 0.45}" r="${k * 0.16}" fill="#D9442F"/>` : "";
          out += `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><g class="sprout" style="animation-delay:${(delay += 0.015).toFixed(2)}s">
            <ellipse cx="0" cy="${k * 0.05}" rx="${k * 0.5}" ry="${k * 0.12}" fill="#000" opacity=".18"/>
            <ellipse cx="${-k * 0.3}" cy="${-k * 0.45}" rx="${k * 0.38}" ry="${k * 0.2}" fill="#4F9A2E" transform="rotate(-30 ${-k * 0.3} ${-k * 0.45})"/>
            <ellipse cx="${k * 0.3}" cy="${-k * 0.5}" rx="${k * 0.38}" ry="${k * 0.2}" fill="#5DB236" transform="rotate(30 ${k * 0.3} ${-k * 0.5})"/>
            <ellipse cx="0" cy="${-k * 0.75}" rx="${k * 0.22}" ry="${k * 0.36}" fill="#7CC64A"/>
            ${fruit}
          </g></g>`;
        });
      });
    });
    svg.innerHTML = out;
  }

  /* ---------- static i18n ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
    const sw = $(".lang-switch");
    sw.dataset.active = lang;
    $$("button", sw).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.title = lang === "mr" ? "डॉ. मल्च — मल्चिंग पेपर कॅटलॉग" : "Dr. Mulch — Mulching Paper Catalogue";
    $("#statTypes").textContent = PRODUCTS.length;
  }

  /* ---------- marquee ---------- */
  function renderMarquee() {
    const items = PRODUCTS.map((p) => `<span>${esc(L(p.name))}</span>`).join("");
    $("#marquee").innerHTML = items + items;
  }

  /* ---------- benefits ---------- */
  const BEN_ICONS = ["💧", "🌿", "🌡️", "📈", "🧪", "🍅"];
  function renderBenefits() {
    $("#benefitGrid").innerHTML = BEN_ICONS.map((ic, i) => `
      <article class="benefit reveal in">
        <div class="benefit-ico" aria-hidden="true">${ic}</div>
        <h3>${esc(t(`ben.${i + 1}.t`))}</h3>
        <p>${esc(t(`ben.${i + 1}.d`))}</p>
      </article>`).join("");
  }

  /* ---------- catalogue ---------- */
  const state = { cat: "all", q: "", micron: "any" };
  const ALL_MICRONS = [...new Set(PRODUCTS.flatMap((p) => p.microns))].sort((a, b) => a - b);

  function renderFilters() {
    const counts = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.id === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length]));
    $("#categoryChips").innerHTML = CATEGORIES.map((c) => `
      <button type="button" class="chip" role="tab" data-cat="${c.id}" aria-selected="${state.cat === c.id}">
        ${esc(L(c))}<span class="n">${counts[c.id]}</span>
      </button>`).join("");
    $("#micronSelect").innerHTML =
      `<option value="any">${esc(t("cat.anyThickness"))}</option>` +
      ALL_MICRONS.map((m) => `<option value="${m}" ${String(state.micron) === String(m) ? "selected" : ""}>${m} ${esc(t("spec.micron"))}</option>`).join("");
  }

  function matches(p) {
    if (state.cat !== "all" && p.category !== state.cat) return false;
    if (state.micron !== "any" && !p.microns.includes(Number(state.micron))) return false;
    if (state.q) {
      const q = state.q.toLowerCase();
      const hay = [p.name.en, p.name.mr, p.tagline.en, p.tagline.mr, ...p.crops.flatMap((c) => [CROPS[c].en, CROPS[c].mr])].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function cardHTML(p, i) {
    const inCart = cart.some((c) => c.id === p.id);
    return `
    <article class="card" style="animation-delay:${i * 0.06}s" data-id="${p.id}">
      ${p.badge ? `<span class="card-badge">${esc(L(p.badge))}</span>` : ""}
      <div class="swatch" title="Top / Bottom"><i style="background:${p.top}"></i><i style="background:${p.bottom}"></i></div>
      <div class="card-media" data-open="${p.id}">${rollSVG(p)}</div>
      <div class="card-body">
        <h3 data-open="${p.id}">${esc(L(p.name))}</h3>
        <p class="card-tag">${esc(L(p.tagline))}</p>
        <div class="spec-pills">
          <span>${range(p.microns)} µ</span>
          <span>${range(p.widths)} ${esc(t("spec.ft"))}</span>
          <span>${p.lengths.join(" / ")} ${esc(t("spec.m"))}</span>
        </div>
        <div class="crop-row" title="${esc(p.crops.map((c) => L(CROPS[c])).join(", "))}">
          <small>${esc(t("cat.suitable"))}</small>${p.crops.slice(0, 6).map((c) => `<span aria-label="${esc(L(CROPS[c]))}">${CROPS[c].icon}</span>`).join("")}
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-light" data-open="${p.id}">${esc(t("cat.view"))}</button>
          <button type="button" class="btn btn-primary btn-add ${inCart ? "added" : ""}" data-quick="${p.id}">${esc(inCart ? t("btn.added") : t("btn.add"))}</button>
        </div>
      </div>
    </article>`;
  }

  function renderProducts() {
    const list = PRODUCTS.filter(matches);
    $("#productGrid").innerHTML = list.map(cardHTML).join("");
    $("#emptyState").hidden = list.length > 0;
    $("#resultCount").textContent = t("cat.count", { n: list.length });
  }

  /* ---------- crop finder ---------- */
  let selectedCrop = null;
  function renderFinder() {
    const used = Object.keys(CROPS).filter((c) => PRODUCTS.some((p) => p.crops.includes(c)));
    $("#cropGrid").innerHTML = used.map((c) => `
      <button type="button" class="crop" role="option" data-crop="${c}" aria-selected="${selectedCrop === c}">
        <span class="e" aria-hidden="true">${CROPS[c].icon}</span>${esc(L(CROPS[c]))}
      </button>`).join("");
    const box = $("#finderResult");
    if (!selectedCrop) {
      box.innerHTML = `<p class="placeholder">${esc(t("finder.pick"))}</p>`;
      return;
    }
    const recs = PRODUCTS.filter((p) => p.crops.includes(selectedCrop));
    box.innerHTML = `
      <h3>${esc(t("finder.for"))} ${CROPS[selectedCrop].icon} ${esc(L(CROPS[selectedCrop]))}</h3>
      <div class="rec-list">
        ${recs.map((p, i) => `
          <button type="button" class="rec" data-open="${p.id}" style="animation-delay:${i * 0.07}s">
            ${rollSVG(p)}
            <div><strong>${esc(L(p.name))}</strong><span>${esc(L(p.tagline))}</span></div>
          </button>`).join("")}
      </div>`;
  }

  /* ---------- guide ---------- */
  function renderGuide() {
    $("#steps").innerHTML = [1, 2, 3, 4].map((i) => `
      <li class="step reveal in"><h3>${esc(t(`guide.${i}.t`))}</h3><p>${esc(t(`guide.${i}.d`))}</p></li>`).join("");
    $("#micronBody").innerHTML = MICRON_GUIDE.map((r, i) => `
      <tr>
        <td class="range">${r.range} µ<span class="bar" style="width:${30 + i * 22}%"></span></td>
        <td class="use">${esc(L(r.use))}</td>
        <td class="ex" title="${esc(r.ex.map((c) => L(CROPS[c])).join(", "))}">${r.ex.map((c) => CROPS[c].icon).join(" ")}</td>
      </tr>`).join("");
  }

  /* ---------- contact ---------- */
  function renderContact() {
    const B = BUSINESS;
    $("#contactList").innerHTML = `
      <li><span class="ci">📞</span><div><small>${esc(t("contact.call"))}</small><a href="tel:${B.phone.replace(/\s/g, "")}">${esc(B.phone)}</a></div></li>
      <li><span class="ci">✉️</span><div><small>${esc(t("contact.mail"))}</small><a href="mailto:${B.email}">${esc(B.email)}</a></div></li>
      <li><span class="ci">📍</span><div><small>${esc(t("contact.visit"))}</small>${esc(L(B.address))}</div></li>
      <li><span class="ci">🕘</span><div><small>${esc(t("contact.hours"))}</small>${esc(L(B.hours))}</div></li>`;
    const sel = $("#formCrop");
    const cur = sel.value;
    sel.innerHTML = `<option value="">—</option>` + Object.entries(CROPS).map(([k, c]) => `<option value="${k}">${c.icon} ${esc(L(c))}</option>`).join("");
    sel.value = cur;
    $("#waFloat").href = $("#bnWa").href = waLink(t("wa.float"));
  }

  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f));
    const err = $("#formError");
    f.name.classList.toggle("invalid", !d.name.trim());
    f.phone.classList.toggle("invalid", !d.phone.trim());
    if (!d.name.trim() || !d.phone.trim()) {
      err.textContent = t("contact.required");
      err.hidden = false;
      return;
    }
    const mobile = cleanMobile(d.phone);
    f.phone.classList.toggle("invalid", !mobile);
    if (!mobile) {
      err.textContent = t("det.invalid");
      err.hidden = false;
      return;
    }
    err.hidden = true;
    saveCustomer(d.name.trim(), mobile);
    const lines = [
      lang === "mr" ? "नमस्कार डॉ. मल्च," : "Hello Dr. Mulch,",
      `${t("contact.name")}: ${d.name.trim()}`,
      `${t("contact.phone")}: +91 ${mobile}`,
      d.village && `${t("contact.village")}: ${d.village}`,
      d.crop && `${t("contact.crop")}: ${L(CROPS[d.crop])}`,
      d.area && `${t("contact.area")}: ${d.area}`,
      d.msg && `\n${d.msg}`,
    ].filter(Boolean);
    openWhatsApp(lines.join("\n"));
  });

  /* ---------- customer details (name + mobile added to every enquiry) ---------- */
  let customer = store.get("drmulch.customer", null);
  let pendingMsg = null;
  function cleanMobile(v) {
    let n = String(v || "").replace(/\D/g, "");
    if (n.length === 12 && n.startsWith("91")) n = n.slice(2);
    if (n.length === 11 && n.startsWith("0")) n = n.slice(1);
    return /^[6-9]\d{9}$/.test(n) ? n : null;
  }
  function saveCustomer(name, mobile) {
    customer = { name, mobile };
    store.set("drmulch.customer", customer);
  }
  function openWhatsApp(text) {
    const url = waLink(text);
    const w = window.open(url, "_blank", "noopener");
    if (!w) location.href = url;
  }
  function askDetails(buildMsg) {
    pendingMsg = buildMsg;
    const f = $("#detailsForm");
    f.cname.value = customer ? customer.name : "";
    f.cmobile.value = customer ? customer.mobile : "";
    f.cname.classList.remove("invalid");
    f.cmobile.classList.remove("invalid");
    $("#detailsError").hidden = true;
    $("#detailsModal").hidden = false;
    (customer ? $("#detailsForm button[type=submit]") : f.cname).focus();
  }
  function closeDetails() {
    $("#detailsModal").hidden = true;
    pendingMsg = null;
  }
  $("#detailsModal").addEventListener("click", (e) => {
    if (e.target.closest("[data-close-details]")) closeDetails();
  });
  $("#detailsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const name = f.cname.value.trim();
    const mobile = cleanMobile(f.cmobile.value);
    f.cname.classList.toggle("invalid", !name);
    f.cmobile.classList.toggle("invalid", !mobile);
    if (!name || !mobile) {
      $("#detailsError").textContent = t("det.invalid");
      $("#detailsError").hidden = false;
      return;
    }
    saveCustomer(name, mobile);
    const body = pendingMsg ? pendingMsg() : "";
    const msg = `${body}\n\n${t("contact.name")}: ${name}\n${t("contact.phone")}: +91 ${mobile}`;
    closeDetails();
    openWhatsApp(msg);
  });

  /* ---------- enquiry cart ---------- */
  let cart = store.get("drmulch.cart", []).filter((c) => byId[c.id]);
  const keyOf = (c) => [c.id, c.micron, c.width, c.length, c.holes || ""].join("|");
  const specText = (c) => [
    `${c.micron} ${t("spec.micron")}`,
    `${c.width} ${t("spec.ft")}`,
    `${c.length} ${t("spec.m")}`,
    c.holes ? `${t("spec.holes")} ${c.holes} ${t("spec.cm")}` : "",
  ].filter(Boolean).join(" · ");

  function addToCart(item) {
    const k = keyOf(item);
    const ex = cart.find((c) => keyOf(c) === k);
    if (ex) ex.qty += item.qty;
    else cart.push(item);
    store.set("drmulch.cart", cart);
    updateCartUI(true);
    toast(t("toast.added"));
  }
  function defaultsFor(p) {
    return {
      id: p.id,
      micron: p.microns[Math.floor((p.microns.length - 1) / 2)],
      width: p.widths[Math.min(1, p.widths.length - 1)],
      length: p.lengths[0],
      holes: p.holeSpacing ? p.holeSpacing[1] ?? p.holeSpacing[0] : null,
      qty: 1,
    };
  }
  function updateCartUI(bump) {
    const n = cart.reduce((s, c) => s + c.qty, 0);
    const badge = $("#cartCount");
    [badge, $("#bnCount")].forEach((b) => {
      b.textContent = n;
      b.hidden = n === 0;
      if (bump) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
    });
    renderDrawer();
    $$(".btn-add[data-quick]").forEach((b) => {
      const inCart = cart.some((c) => c.id === b.dataset.quick);
      b.classList.toggle("added", inCart);
      b.textContent = inCart ? t("btn.added") : t("btn.add");
    });
  }
  function renderDrawer() {
    const box = $("#drawerItems");
    $("#drawerFoot").hidden = cart.length === 0;
    if (!cart.length) {
      box.innerHTML = `<div class="drawer-empty"><div class="e">🌱</div><p>${esc(t("drawer.empty"))}</p></div>`;
      return;
    }
    box.innerHTML = cart.map((c, i) => {
      const p = byId[c.id];
      return `<div class="line-item">
        ${rollSVG(p)}
        <div><strong>${esc(L(p.name))}</strong><small>${esc(specText(c))}</small><br><small>× ${c.qty} ${lang === "mr" ? "रोल" : c.qty > 1 ? "rolls" : "roll"}</small></div>
        <button type="button" class="rm" data-rm="${i}">${esc(t("drawer.remove"))}</button>
      </div>`;
    }).join("");
  }
  const cartMessage = () =>
    [t("wa.greet"), "", ...cart.map((c, i) => `${i + 1}. ${L(byId[c.id].name)} — ${specText(c)} — × ${c.qty}`)].join("\n");
  $("#sendEnquiry").addEventListener("click", () => cart.length && askDetails(cartMessage));

  /* ---------- modal ---------- */
  let lastFocus = null;
  let modalSel = null;
  function openModal(id) {
    const p = byId[id];
    if (!p) return;
    modalSel = defaultsFor(p);
    lastFocus = document.activeElement;
    renderModal();
    $("#productModal").hidden = false;
    document.body.style.overflow = "hidden";
    $("#productModal .icon-close").focus();
  }
  function optGroup(label, key, values, unit) {
    return `<div class="opt-group"><span class="opt-label">${esc(label)}</span><div class="opts">
      ${values.map((v) => `<button type="button" class="opt" data-opt="${key}" data-val="${v}" aria-pressed="${modalSel[key] === v}">${v} ${esc(unit)}</button>`).join("")}
    </div></div>`;
  }
  function renderModal() {
    const p = byId[modalSel.id];
    $("#modalBody").innerHTML = `
      <div class="pd">
        <div class="pd-media">
          ${p.badge ? `<span class="card-badge">${esc(L(p.badge))}</span>` : ""}
          ${rollSVG(p)}
          <div class="pd-life"><span>${esc(t("spec.life"))}</span><b>${esc(L(p.life))}</b></div>
        </div>
        <div class="pd-info">
          <h2 id="modalTitle">${esc(L(p.name))}</h2>
          <p class="desc">${esc(L(p.desc))}</p>
          <div>
            <h4>${esc(t("spec.features"))}</h4>
            <ul class="pd-features">${p.features.map((f) => `<li>${esc(L(f))}</li>`).join("")}</ul>
          </div>
          <div>
            <h4>${esc(t("spec.crops"))}</h4>
            <div class="pd-crops">${p.crops.map((c) => `<span>${CROPS[c].icon} ${esc(L(CROPS[c]))}</span>`).join("")}</div>
          </div>
          <div class="spec-box">
            <h4 style="margin:0">${esc(t("spec.choose"))}</h4>
            ${optGroup(t("spec.thickness"), "micron", p.microns, t("spec.micron"))}
            ${optGroup(t("spec.width"), "width", p.widths, t("spec.ft"))}
            ${optGroup(t("spec.length"), "length", p.lengths, t("spec.m"))}
            ${p.holeSpacing ? optGroup(t("spec.holes"), "holes", p.holeSpacing, t("spec.cm")) : ""}
            <div class="opt-group"><span class="opt-label">${esc(t("spec.qty"))}</span>
              <div class="qty">
                <button type="button" data-qty="-1" aria-label="−">−</button>
                <input type="number" min="1" value="${modalSel.qty}" id="qtyInput" aria-label="${esc(t("spec.qty"))}"/>
                <button type="button" data-qty="1" aria-label="+">+</button>
              </div>
            </div>
          </div>
          <div class="pd-actions">
            <button type="button" class="btn btn-primary" id="modalAdd">${esc(t("btn.add"))}</button>
            <button type="button" class="btn btn-wa" id="modalWa">${esc(t("btn.whatsapp"))}</button>
          </div>
        </div>
      </div>`;
  }
  function closeModal() {
    $("#productModal").hidden = true;
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $("#productModal").addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) return closeModal();
    const opt = e.target.closest("[data-opt]");
    if (opt) {
      modalSel[opt.dataset.opt] = Number(opt.dataset.val);
      const scroll = $("#productModal .modal-panel").scrollTop;
      renderModal();
      $("#productModal .modal-panel").scrollTop = scroll;
      return;
    }
    const q = e.target.closest("[data-qty]");
    if (q) {
      modalSel.qty = Math.max(1, modalSel.qty + Number(q.dataset.qty));
      $("#qtyInput").value = modalSel.qty;
      return;
    }
    if (e.target.closest("#modalAdd")) {
      addToCart({ ...modalSel });
      closeModal();
      return;
    }
    if (e.target.closest("#modalWa")) {
      const sel = { ...modalSel };
      askDetails(() => `${t("wa.single")} ${L(byId[sel.id].name)} — ${specText(sel)} — × ${sel.qty}`);
    }
  });
  $("#productModal").addEventListener("input", (e) => {
    if (e.target.id === "qtyInput") {
      modalSel.qty = Math.max(1, parseInt(e.target.value, 10) || 1);
    }
  });

  /* ---------- drawer ---------- */
  function openDrawer() {
    lastFocus = document.activeElement;
    renderDrawer();
    $("#drawer").hidden = false;
    document.body.style.overflow = "hidden";
    $("#drawer .icon-close").focus();
  }
  function closeDrawer() {
    $("#drawer").hidden = true;
    document.body.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $("#openDrawer").addEventListener("click", openDrawer);
  $("#bnEnquiry").addEventListener("click", openDrawer);
  $("#drawer").addEventListener("click", (e) => {
    if (e.target.closest("[data-close-drawer]")) return closeDrawer();
    const rm = e.target.closest("[data-rm]");
    if (rm) {
      cart.splice(Number(rm.dataset.rm), 1);
      store.set("drmulch.cart", cart);
      updateCartUI();
    }
  });
  $("#clearCart").addEventListener("click", () => {
    cart = [];
    store.set("drmulch.cart", cart);
    updateCartUI();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#detailsModal").hidden) closeDetails();
    else if (!$("#productModal").hidden) closeModal();
    else if (!$("#drawer").hidden) closeDrawer();
    else closeMenu();
  });

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  /* ---------- global delegated clicks ---------- */
  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) return openModal(open.dataset.open);
    const quick = e.target.closest("[data-quick]");
    if (quick) {
      const p = byId[quick.dataset.quick];
      if (cart.some((c) => c.id === p.id)) return openDrawer();
      return addToCart(defaultsFor(p));
    }
    const chip = e.target.closest("[data-cat]");
    if (chip) {
      state.cat = chip.dataset.cat;
      renderFilters();
      renderProducts();
      return;
    }
    const crop = e.target.closest("[data-crop]");
    if (crop) {
      selectedCrop = selectedCrop === crop.dataset.crop ? null : crop.dataset.crop;
      renderFinder();
    }
  });
  $("#searchInput").addEventListener("input", (e) => { state.q = e.target.value.trim(); renderProducts(); });
  $("#micronSelect").addEventListener("change", (e) => { state.micron = e.target.value; renderProducts(); });
  $("#resetFilters").addEventListener("click", () => {
    Object.assign(state, { cat: "all", q: "", micron: "any" });
    $("#searchInput").value = "";
    renderFilters();
    renderProducts();
  });

  /* ---------- language ---------- */
  function renderAll() {
    applyStatic();
    renderMarquee();
    renderBenefits();
    renderFilters();
    renderProducts();
    renderFinder();
    renderGuide();
    renderContact();
    updateCartUI();
    if (!$("#productModal").hidden && modalSel) renderModal();
  }
  $(".lang-switch").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    store.set("drmulch.lang", lang);
    document.body.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 350, easing: "ease-out" });
    renderAll();
  });

  /* ---------- header / nav ---------- */
  const menuBtn = $("#menuBtn"), nav = $("#mainNav");
  function closeMenu() { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => e.target.closest("a") && closeMenu());

  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navLinks = $$(".main-nav a, .bottom-nav a.bn-link[href^='#']");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["products", "benefits", "finder", "guide", "contact"].forEach((id) => spy.observe(document.getElementById(id)));

  const rev = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("in");
    else rev.observe(el);
  });

  /* ---------- init ---------- */
  $("#year").textContent = new Date().getFullYear();
  renderHeroField();
  renderAll();
})();
