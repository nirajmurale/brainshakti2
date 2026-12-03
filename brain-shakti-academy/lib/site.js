// Brain Shakti Academy: page behaviour (runs in the browser only).
// Registration via WhatsApp, Instagram video cards, testimonials, lotus diagrams,
// section menu, sticky button and the English / Telugu switch.
import { SETTINGS, FOUNDER_IMG } from "./settings";
import TE from "./i18n/te.json";

let started = false;

export function initSite() {
  if (started) return;
  started = true;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const DRAFT = SETTINGS.mode === "draft";
  function track(event, params = {}) {
    try { (window.dataLayer = window.dataLayer || []).push({ event, ...params }); } catch {}
    try { if (window.gtag) window.gtag("event", event, params); } catch {}
    try { if (window.fbq) window.fbq("track", event === "webinar_registration" ? "CompleteRegistration" : event === "whatsapp_click" ? "Contact" : "ViewContent", params); } catch {}
  }

  /* Webinar details, facts, records */
  $$("[data-rec]").forEach(el => el.textContent = SETTINGS.recordNames[+el.dataset.rec] || "");
  $("[data-facts]").innerHTML = SETTINGS.facts.map(f => `<div><b>${f.value}</b><span>${f.label}${!f.confirmed && DRAFT ? ' <span class="verify">TO CONFIRM</span>' : ""}</span></div>`).join("");

  /* Photos */
  $$("[data-photo]").forEach(el => {
    const src = SETTINGS.photos[el.dataset.photo]; if (!src) return;
    const img = new Image(); img.alt = el.dataset.photo.startsWith("founder") ? "Sriramalakshmi Vegi, founder of Brain Shakti Academy" : "";
    img.decoding = "async"; // images are embedded, and a detached "lazy" image never loads
    img.onload = () => { if (el.classList.contains("ph")) { el.classList.remove("ph"); el.replaceChildren(img); img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:inherit"; } else { el.querySelector(".ph")?.remove(); el.append(img); } };
    img.src = src;
  });

  /* Videos: click to play, never autoplay on load */
  function videoTile(src, label) {
    const b = document.createElement("button"); b.type = "button"; b.className = "tile video";
    b.innerHTML = `<div class="ph"><div><strong>${src ? "" : "Video to be added"}</strong>${src ? "" : label}</div></div><span class="play"></span>`;
    b.setAttribute("aria-label", src ? "Play: " + label : label + " (video to be added)");
    if (!src) { b.disabled = true; return b; }
    const isFile = /\.(mp4|webm|mov)(\?|$)/i.test(src);
    if (isFile) { const v = document.createElement("video"); v.src = src + "#t=0.5"; v.preload = "metadata"; v.muted = true; v.playsInline = true; v.setAttribute("aria-hidden", "true"); v.addEventListener("loadeddata", () => b.querySelector(".ph")?.remove()); b.prepend(v); }
    else { const t = new Image(); t.alt = ""; t.src = `https://i.ytimg.com/vi/${src}/hqdefault.jpg`; t.onload = () => b.querySelector(".ph")?.remove(); b.prepend(t); }
    b.addEventListener("click", () => {
      let m;
      if (isFile) { m = document.createElement("video"); m.src = src; m.controls = true; m.autoplay = true; m.playsInline = true; }
      else { m = document.createElement("iframe"); m.src = `https://www.youtube-nocookie.com/embed/${src}?autoplay=1&rel=0&cc_load_policy=1`; m.allow = "autoplay; encrypted-media; picture-in-picture"; m.allowFullscreen = true; }
      m.title = label; m.style.background = "#000"; b.replaceChildren(m); track("video_play", { video: label });
    }, { once: true });
    return b;
  }
  /* Instagram video cards: poster first, embed loads only when tapped */
  const IG_LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>';
  function igEmbedUrl(url) { const m = url.match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/); return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed/` : null; }
  function closeOtherEmbeds(except) { $$(".ig-card.playing").forEach(c => { if (c !== except) { c.classList.remove("playing"); c.querySelector(".ig-frame").replaceChildren(); } }); }
  const igModal = document.createElement("dialog"); igModal.className = "ig-modal"; igModal.setAttribute("aria-label", "Instagram video");
  igModal.innerHTML = '<div class="ig-modal-box"><div class="ig-modal-head"><span class="ig-modal-title"></span><button type="button" class="ig-close" aria-label="Close video">×</button></div><div class="ig-modal-frame"></div><a class="ig-open ig-modal-open" target="_blank" rel="noopener">Open on Instagram ↗</a></div>';
  document.body.append(igModal);
  let igReturn = null;
  function openIgModal(src, url, title, from) {
    igReturn = from;
    const f = document.createElement("iframe"); f.src = src; f.title = title + " on Instagram";
    f.allow = "encrypted-media; picture-in-picture; clipboard-write"; f.setAttribute("allowfullscreen", ""); f.setAttribute("scrolling", "no");
    igModal.querySelector(".ig-modal-frame").replaceChildren(f);
    igModal.querySelector(".ig-modal-title").textContent = title;
    igModal.querySelector(".ig-modal-open").href = url;
    igModal.showModal();
  }
  // Closing removes the player, which also stops the video
  igModal.addEventListener("close", () => { igModal.querySelector(".ig-modal-frame").replaceChildren(); igReturn && igReturn.focus(); });
  igModal.querySelector(".ig-close").addEventListener("click", () => igModal.close());
  igModal.addEventListener("click", e => { if (e.target === igModal) igModal.close(); });
  function igCard(url, i, kind) {
    const label = kind === "parent" ? "Parent review" : "Student experience";
    const src = igEmbedUrl(url);
    const card = document.createElement("article"); card.className = `ig-card ig-${kind} rv`;
    card.innerHTML = `
      <div class="ig-media ig-live">
        <iframe src="${src}" title="${label} video ${i + 1}" loading="lazy" scrolling="no" allowtransparency="true"
          allow="autoplay; encrypted-media; picture-in-picture; clipboard-write; fullscreen" allowfullscreen></iframe>
      </div>
      <div class="ig-foot">
        <span class="ig-kind">${label} · Video ${i + 1}</span>
        <a class="ig-open" href="${url}" target="_blank" rel="noopener">Open on Instagram ↗</a>
      </div>`;
    if (kind === "student") card.querySelector(".ig-foot").remove();  // student videos: no caption or Instagram link under the video
    else card.querySelector(".ig-open").addEventListener("click", () => track("instagram_open", { category: kind, video: i + 1 }));
    return card;
  }
  function textCard(r) {
    const card = document.createElement("figure"); card.className = "t-card rv";
    const body = document.createElement("blockquote"); body.className = "t-body"; if (r.lang) body.lang = r.lang;
    r.text.split(/\n\n+/).forEach(par => { const p = document.createElement("p"); p.textContent = par; body.append(p); });
    const more = document.createElement("button"); more.type = "button"; more.className = "t-more"; more.textContent = "Read more"; more.setAttribute("aria-expanded", "false");
    more.addEventListener("click", () => { const open = card.classList.toggle("open"); more.textContent = open ? "Show less" : "Read more"; more.setAttribute("aria-expanded", open); });
    const cap = document.createElement("figcaption");
    cap.innerHTML = '<span class="t-label">Parent Experience</span><b></b>'; cap.querySelector("b").textContent = r.who;
    card.append(body, more, cap); return card;
  }
  // Student videos, then parent written testimonials (longest first, three shown), then parent videos
  (() => {
    const grid = $('[data-ig="student"]'); if (!grid) return;
    const list = SETTINGS.instagram.student || [], FIRST = 3;
    list.forEach((u, i) => { const c = igCard(u, i, "student"); if (i >= FIRST) { c.hidden = true; c.classList.add("extra"); } grid.append(c); });
    const btn = $("#moreStudents"), extra = list.length - FIRST;
    if (extra > 0) {
      const label = `Show more student videos (${extra})`;
      btn.hidden = false; btn.textContent = label;
      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") !== "true";
        grid.querySelectorAll(".extra").forEach(c => { c.hidden = !open; if (open) c.classList.add("in"); });
        btn.setAttribute("aria-expanded", open); btn.textContent = open ? "Show fewer videos" : label;
        if (!open) grid.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    }
  })();
  (() => {
    const grid = $("[data-text]"); if (!grid) return;
    const list = SETTINGS.reviews.filter(r => r.show !== false).slice().sort((a, b) => b.text.length - a.text.length);
    const FIRST = 3;
    list.forEach((r, i) => { const c = textCard(r); if (i >= FIRST) { c.hidden = true; c.classList.add("extra"); } grid.append(c); });
    const btn = $("#moreReviews"), extra = list.length - FIRST;
    if (extra > 0) {
      const label = `Read more parent testimonials (${extra})`;
      btn.hidden = false; btn.textContent = label;
      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") !== "true";
        grid.querySelectorAll(".extra").forEach(c => { c.hidden = !open; if (open) c.classList.add("in"); });
        btn.setAttribute("aria-expanded", open); btn.textContent = open ? "Show fewer testimonials" : label;
        checkMore(); if (!open) grid.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    }
  })();
  $$('[data-ig="parent"]').forEach(grid => (SETTINGS.instagram.parent || []).forEach((u, i) => grid.append(igCard(u, i, "parent"))));
  function checkMore() { $$(".t-card").forEach(c => { if (c.classList.contains("open")) return; const b = c.querySelector(".t-body"); c.classList.toggle("long", b.scrollHeight > b.clientHeight + 4); }); }
  checkMore(); addEventListener("resize", checkMore); document.fonts && document.fonts.ready.then(checkMore);

  /* Contact links */
  const tel = "tel:" + SETTINGS.phone.replace(/\s/g, "");
  const support = `Questions? Connect on WhatsApp <a href="https://wa.me/${SETTINGS.registrationWhatsApp}" target="_blank" rel="noopener" style="color:var(--terra-text);font-weight:600">${SETTINGS.phone}</a> or email <a href="mailto:${SETTINGS.email}" style="color:var(--terra-text);font-weight:600">${SETTINGS.email}</a>.`;
  $("#sideSupport").innerHTML = support; $("#doneSupport").innerHTML = support;
  $("#footLinks").innerHTML = [[SETTINGS.phone, tel], [SETTINGS.email, "mailto:" + SETTINGS.email], ["Instagram", SETTINGS.social.instagram], ["YouTube", SETTINGS.social.youtube], ["Facebook", SETTINGS.social.facebook], ["WhatsApp", SETTINGS.whatsappGroupLink], ...(SETTINGS.privacyUrl ? [["Privacy Policy", SETTINGS.privacyUrl]] : [])]
    .map(([t, u]) => `<a href="${u}"${u.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`).join("");
  $$(".js-privacy").forEach(a => { if (SETTINGS.privacyUrl) { a.href = SETTINGS.privacyUrl; a.target = "_blank"; } else a.replaceWith(document.createTextNode("")); });
  const waGroup = $("#waGroup");
  if (SETTINGS.whatsappGroupLink) { waGroup.href = SETTINGS.whatsappGroupLink; waGroup.addEventListener("click", () => track("whatsapp_click", { location: "confirmation" })); } else waGroup.hidden = true;
  $$(".js-cta").forEach(a => a.addEventListener("click", () => { track("cta_click", { location: a.closest("section, header, .sticky")?.className || "" }); setTimeout(() => $("#pname").focus({ preventScroll: true }), 600); }));

  /* Registration */
  const form = $("#regForm"), statusEl = $("#regStatus");
  const qs = new URLSearchParams(location.search);
  ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(k => { const v = qs.get(k); if (v) form.elements[k].value = v; });
  const valid = inp => inp.type === "checkbox" ? inp.checked : inp.type === "radio" ? !!form.querySelector(`input[name="${inp.name}"]:checked`) : inp.value.trim() !== "" && inp.checkValidity();
  function validate() {
    let first = null;
    form.querySelectorAll("[required]").forEach(inp => { const ok = valid(inp); inp.closest(".field").classList.toggle("bad", !ok); inp.setAttribute("aria-invalid", !ok); if (!ok && !first) first = inp; });
    first?.focus(); return !first;
  }
  form.addEventListener("input", e => { const f = e.target.closest(".field"); if (f?.classList.contains("bad")) { const r = f.querySelector("[required]"); if (r && valid(r)) f.classList.remove("bad"); } });
  form.addEventListener("change", e => { const f = e.target.closest(".field"); if (f?.classList.contains("bad")) { const r = f.querySelector("[required]"); if (r && valid(r)) f.classList.remove("bad"); } });
  let lastWaUrl = "";
  form.addEventListener("submit", e => {
    e.preventDefault(); statusEl.className = "status"; statusEl.textContent = "";
    if (!validate()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    data.whatsapp_full = data.country_code + " " + data.whatsapp.replace(/\s/g, "");
    const utm = ["utm_source", "utm_campaign"].map(k => data[k] ? `${k.replace("utm_", "")}: ${data[k]}` : "").filter(Boolean).join(", ");
    const msg = [
      "Hello! I would like to register for the free BRAIN POWER 10X webinar.",
      "",
      `Parent name: ${data.parent_name.trim()}`,
      `WhatsApp number: ${data.whatsapp_full}`,
      `Email: ${data.email.trim()}`,
      `Child's age group: ${data.child_age_group}`,
      "",
      "I agree to receive communication about the Brain Power 10X webinar.",
      ...(utm ? ["", `(${utm})`] : [])
    ].join("\n");
    lastWaUrl = `https://wa.me/${SETTINGS.registrationWhatsApp}?text=${encodeURIComponent(msg)}`;

    // Open WhatsApp straight from the click so phones hand off to the app and browsers don't block it
    const win = window.open(lastWaUrl, "_blank");
    if (win) { try { win.opener = null; } catch {} }
    track("webinar_registration_whatsapp", { age_group: data.child_age_group, country_code: data.country_code });

    // Optional copy to a CRM / sheet, without holding up the WhatsApp step
    if (SETTINGS.registrationEndpoint) {
      data.consent = true; data.webinar = "Brain Power 10X"; data.submitted_at = new Date().toISOString(); data.page = location.href.split("#")[0];
      fetch(SETTINGS.registrationEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), keepalive: true }).catch(() => {});
    }
    $("#waResend").href = lastWaUrl;
    form.hidden = true; const d = $("#done"); d.classList.add("show"); d.scrollIntoView({ behavior: "smooth", block: "center" }); d.focus({ preventScroll: true });
    if (!win) $("#waBlocked").hidden = false;
  });
  $("#editDetails").addEventListener("click", () => { $("#done").classList.remove("show"); form.hidden = false; $("#pname").focus(); });

  /* Lotus infographics */
  function lotus(el, items, o) {
    const ns = "http://www.w3.org/2000/svg", n = items.length, svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 600 600"); svg.setAttribute("aria-hidden", "true");
    const g = document.createElementNS(ns, "g"); g.setAttribute("transform", "translate(300 300)"); svg.append(g);
    items.forEach((it, i) => {
      const a = i * 360 / n, pg = document.createElementNS(ns, "g"); pg.setAttribute("transform", `rotate(${a})`);
      const p = document.createElementNS(ns, "path"), r = o.r, w = o.w;
      p.setAttribute("d", `M0 -36 C ${w} -${r*.35}, ${w*.9} -${r*.8}, 0 -${r} C -${w*.9} -${r*.8}, -${w} -${r*.35}, 0 -36 Z`);
      p.setAttribute("class", "petal"); p.setAttribute("pathLength", "1"); p.style.setProperty("--i", i);
      p.setAttribute("fill", o.fills[i % o.fills.length]); p.setAttribute("stroke", o.stroke); p.setAttribute("stroke-width", "1.6");
      pg.append(p); g.append(pg);
      const rad = (a - 90) * Math.PI / 180, x = Math.cos(rad) * o.lr, y = Math.sin(rad) * o.lr;
      const t = document.createElementNS(ns, "text"); t.setAttribute("x", x); t.setAttribute("y", y); t.setAttribute("text-anchor", "middle"); t.setAttribute("font-size", o.fs); t.setAttribute("class", "lbl"); t.style.setProperty("--i", i); t.textContent = it[0]; g.append(t);
      const te = document.createElementNS(ns, "text"); te.setAttribute("x", x); te.setAttribute("y", y + Math.round(o.fs * 1.2)); te.setAttribute("text-anchor", "middle"); te.setAttribute("font-size", o.fs - 3); te.setAttribute("class", "tl lbl"); te.style.setProperty("--i", i); te.textContent = it[1]; g.append(te);
    });
    const c = document.createElementNS(ns, "circle"); c.setAttribute("r", 60); c.setAttribute("fill", o.center); c.setAttribute("stroke", o.stroke); c.setAttribute("stroke-width", "2"); g.append(c);
    o.label.forEach((l, i) => { const t = document.createElementNS(ns, "text"); t.setAttribute("y", (i - (o.label.length - 1) / 2) * 20 + 6); t.setAttribute("text-anchor", "middle"); t.setAttribute("font-size", i ? 12 : 20); t.style.fill = "#E5B323"; t.style.fontFamily = "Fraunces, Georgia, serif"; t.textContent = l; g.append(t); });
    el.append(svg);
    new IntersectionObserver(([e], ob) => { if (e.isIntersecting) { el.classList.add("go"); ob.disconnect(); } }, { threshold: .3 }).observe(el);
  }
  $("#lotus5") && lotus($("#lotus5"), [["Confidence","ఆత్మవిశ్వాసం"],["Calmness","ప్రశాంతత"],["Creativity","సృజనాత్మకత"],["Concentration","ఏకాగ్రత"],["Consistency","నిరంతర సాధన"]],
    { r: 262, w: 132, lr: 172, fs: 20, fills: ["#EBDDF8", "#DCE7FB"], stroke: "#6A0DAD", center: "#3B0757", label: ["5C", "FRAMEWORK"] });
  lotus($("#lotus8"), [["Yama","యమ"],["Niyama","నియమ"],["Asana","ఆసన"],["Pranayama","ప్రాణాయామ"],["Pratyahara","ప్రత్యాహార"],["Dharana","ధారణ"],["Dhyana","ధ్యాన"],["Samadhi","సమాధి"]],
    { r: 200, w: 62, lr: 250, fs: 17, fills: ["#F6E7B5", "#FFFCF7"], stroke: "#6A0DAD", center: "#3B0757", label: ["ASHTANGA", "SADHANA"] });

  /* Reveal + sticky CTA */
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".rv").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; ro.observe(el); });
  const sticky = $("#sticky"); let heroVis = true, regVis = false;
  const upd = () => sticky.classList.toggle("show", !heroVis && !regVis);
  new IntersectionObserver(([e]) => { heroVis = e.isIntersecting; upd(); }).observe($("#heroCta"));
  new IntersectionObserver(([e]) => { regVis = e.isIntersecting; upd(); }, { threshold: .15 }).observe($("#register"));
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- Section menu: smooth scroll, active link, mobile toggle ---------- */
  (() => {
    const nav = $("#siteNav"), toggle = $("#navToggle"), top = $(".top");
    const links = $$("#siteNav a");
    const setOpen = open => { top.classList.toggle("nav-open", open); toggle.setAttribute("aria-expanded", open); toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
    toggle.addEventListener("click", () => setOpen(!top.classList.contains("nav-open")));
    links.forEach(a => a.addEventListener("click", () => { setOpen(false); track("nav_click", { section: a.getAttribute("href").slice(1) }); }));
    document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    document.addEventListener("click", e => { if (top.classList.contains("nav-open") && !top.contains(e.target)) setOpen(false); });
    // highlight the section currently in view
    const map = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
    const so = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.removeAttribute("aria-current"));
      const a = map.get(e.target.id); if (a) a.setAttribute("aria-current", "true");
    }), { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((a, id) => { const sec = document.getElementById(id); if (sec) so.observe(sec); });
  })();

  /* ---------- Logo slot & signature blindfold video ---------- */
  (() => {
    if (SETTINGS.logo) {
      const a = $(".top .logo"); const img = new Image(); img.src = SETTINGS.logo; img.alt = "Brain Shakti Academy"; img.className = "logo-img";
      img.onload = () => { a.replaceChildren(img); a.classList.add("has-img"); };
    }
    if (SETTINGS.blindfoldVideo) { const m = $("[data-sig-media]"); m.replaceChildren(igCard(SETTINGS.blindfoldVideo, 0, "student")); m.classList.add("has-video"); }
  })();

  /* ---------- Language switch: English / Telugu (one language at a time) ---------- */
  (() => {
    const TXT = TE.text;
    const RICH = TE.rich;
    const PAT = TE.patterns.map(([r, t]) => [new RegExp(r), t]);
    const TITLE_TE = TE.title;
    const SKIP = "script,style,noscript,.t-body,[data-no-i18n]";
    const ATTRS = ["aria-label", "placeholder", "title", "alt"];
    const norm = t => t.replace(/\s+/g, " ").trim();
    const doneText = new Map(), doneAttr = new Map(), TITLE_EN = document.title;
    let LANG = "en";
    const te = v => { const k = norm(v); if (!k) return null; if (k in TXT) return TXT[k]; for (const [r, t] of PAT) if (r.test(k)) return k.replace(r, t); return null; };
    function trText(n) {
      const p = n.parentElement; if (!p || p.closest(SKIP) || p.closest("[data-i18n-orig]")) return;
      const t = te(n.nodeValue); if (t === null) return;
      if (!doneText.has(n)) doneText.set(n, n.nodeValue);
      n.nodeValue = n.nodeValue.match(/^\s*/)[0] + t + n.nodeValue.match(/\s*$/)[0];
    }
    function tr(root) {
      if (root.nodeType === 3) { trText(root); return; }
      if (root.nodeType !== 1 || root.closest(SKIP)) return;
      [root, ...root.querySelectorAll("*")].forEach(el => {
        if (!el.isConnected || el.closest(SKIP) || el.closest("[data-i18n-orig]")) return;
        if (el.children.length) { const k = norm(el.textContent); if (RICH[k]) { el.dataset.i18nOrig = el.innerHTML; el.innerHTML = RICH[k]; return; } }
        ATTRS.forEach(a => { const v = el.getAttribute(a); const t = v && te(v); if (t) { const o = doneAttr.get(el) || {}; if (!(a in o)) o[a] = v; doneAttr.set(el, o); el.setAttribute(a, t); } });
      });
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; const list = [];
      while ((n = w.nextNode())) list.push(n);
      list.forEach(trText);
    }
    function restore() {
      document.querySelectorAll("[data-i18n-orig]").forEach(el => { el.innerHTML = el.dataset.i18nOrig; delete el.dataset.i18nOrig; });
      doneText.forEach((v, n) => { n.nodeValue = v; }); doneText.clear();
      doneAttr.forEach((o, el) => Object.entries(o).forEach(([a, v]) => el.setAttribute(a, v))); doneAttr.clear();
    }
    function setLang(l) {
      if (l === LANG) return;
      LANG = l;
      document.documentElement.lang = l === "te" ? "te" : "en";
      document.documentElement.classList.toggle("lang-te", l === "te");
      if (l === "te") { tr(document.body); document.title = TITLE_TE; } else { restore(); document.title = TITLE_EN; }
      $$(".lang-switch button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
      try { localStorage.setItem("bsa-lang", l); } catch (e) {}
      if (typeof checkMore === "function") checkMore();
    }
    new MutationObserver(ms => { if (LANG !== "te") return; ms.forEach(m => m.type === "characterData" ? trText(m.target) : m.addedNodes.forEach(tr)); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    $$(".lang-switch button").forEach(b => b.addEventListener("click", () => { setLang(b.dataset.lang); if (typeof track === "function") track("language_switch", { lang: b.dataset.lang }); }));
    let saved = null; try { saved = localStorage.getItem("bsa-lang"); } catch (e) {}
    if (saved === "te") setLang("te");
  })();
}
