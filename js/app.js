/* Ar Plus - código compartilhado das páginas */
(function () {
  "use strict";

  /* ===============================
     Configuração
  =============================== */
  const DATA = window.ARPLUS_DATA || {
    whatsapp: "5519991874740", phoneDisplay: "(19) 99187-4740",
    instagram: "https://www.instagram.com/arplussolucoesarcondicionado",
    instagramDisplay: "@arplussolucoesarcondicionado", email: "Arplussolucoes34@gmail.com",
    address: "Rua José Zacarias, 100 — Cidade Alta", city: "Cosmópolis/SP",
    products: [], services: [], reviews: [], works: []
  };
  const HORARIO = (typeof CFG !== "undefined" && CFG.horario) || "Seg a Sex, 8h às 18h";
  const page = document.body.dataset.page || "home";

  /* Ícones SVG usados no site */
  const ICONS = {
    instalacao: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="9" rx="2"/><path d="M6 9h12M7 17v3M12 17v4M17 17v3"/></svg>`,
    manutencao: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18m-12 6 2 2 4-4"/></svg>`,
    conserto: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/></svg>`,
    higienizacao: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7s6 6.3 6 10.8a6 6 0 0 1-12 0C6 9 12 2.7 12 2.7z"/></svg>`,
    wa: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z"/></svg>`,
    ig: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>`,
    moon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`,
    menu: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    sun: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
    pin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    mail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
    star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>`,
    close: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    up: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>`,
    down: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    left: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    right: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    search: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>`,
    plus: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`,
    minus: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>`,
    trash: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg>`,
    play: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`,
    split: `<svg class="ac" viewBox="0 0 200 110" aria-hidden="true" focusable="false"><rect x="10" y="14" width="180" height="56" rx="14" fill="currentColor" opacity=".12"/><rect x="10" y="14" width="180" height="56" rx="14" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M26 54h148" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="168" cy="30" r="3" fill="currentColor"/><path d="M50 82c6 8 6 16 0 24M100 82c6 8 6 16 0 24M150 82c6 8 6 16 0 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity=".55"/></svg>`
  };
  window.ARPLUS_ICONS = ICONS;

  /* ===============================
     Utilitários
  =============================== */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = txt => String(txt ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const norm = txt => String(txt ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const digits = txt => String(txt ?? "").replace(/\D/g, "");
  const formatBtu = btu => Number(btu || 0).toLocaleString("pt-BR");
  const hasMedia = work => Boolean(work && work.src);
  const waLink = text => `https://wa.me/${DATA.whatsapp}?text=${encodeURIComponent(text || "Olá! Gostaria de mais informações.")}`;
  const mapQuery = () => encodeURIComponent(`${DATA.address}, ${DATA.city}`);

  function initials(name) {
    const parts = String(name || "?").trim().split(/\s+/);
    return ((parts[0]?.[0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }

  function toast(message, opts) {
    const o = typeof opts === "boolean" ? {error: opts} : (opts || {});
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.innerHTML = `<span>${esc(message)}</span>${o.action ? `<a href="${o.action.href}">${esc(o.action.label)}</a>` : ""}`;
    el.className = `${o.error ? "err " : ""}show`;
    clearTimeout(el.timer);
    el.timer = setTimeout(() => el.className = "", o.action ? 4500 : 3000);
  }

  function setLoading(button, on, label) {
    if (!button) return;
    if (on) {
      button.dataset.label = button.innerHTML;
      button.innerHTML = `<span class="spin" aria-hidden="true"></span>${esc(label || "Enviando...")}`;
      button.disabled = true; button.setAttribute("aria-busy", "true");
    } else {
      if (button.dataset.label) button.innerHTML = button.dataset.label;
      button.disabled = false; button.removeAttribute("aria-busy");
    }
  }

  /* ===============================
     Supabase (com tempo limite)
  =============================== */
  let supabaseClient;
  function getSupabaseClient() {
    if (!window.supabase || typeof CFG === "undefined") throw new Error("Supabase não está configurado.");
    if (!supabaseClient) supabaseClient = window.supabase.createClient(CFG.url, CFG.key);
    return supabaseClient;
  }

  async function saveRow(table, row) {
    try {
      const request = getSupabaseClient().from(table).insert(row);
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Tempo esgotado")), 8000));
      const {error} = await Promise.race([request, timeout]);
      if (error) throw error;
      return true;
    } catch (error) {
      console.warn(`Não foi possível salvar em "${table}":`, error);
      return false;
    }
  }

  /* Abre o WhatsApp mesmo que o Supabase falhe */
  async function sendViaWhatsApp({table, row, text, button}) {
    const win = window.open("about:blank", "_blank");
    setLoading(button, true);
    const saved = await saveRow(table, row);
    setLoading(button, false);
    const url = waLink(text);
    if (win) { win.opener = null; win.location.href = url; } else { window.location.assign(url); }
    toast(saved ? "Pedido registrado. Abrindo o WhatsApp." : "Abrimos o WhatsApp com sua mensagem. É só tocar em enviar.");
    return true;
  }

  /* ===============================
     Validação e máscaras de formulário
  =============================== */
  function maskPhone(value) {
    const d = digits(value).slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : "";
    if (d.length <= 6) return `(${d.slice(0,2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`;
    return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`;
  }
  const maskCep = value => { const d = digits(value).slice(0, 8); return d.length > 5 ? `${d.slice(0,5)}-${d.slice(5)}` : d; };

  function bindMasks(form) {
    $$('[data-mask="phone"]', form).forEach(i => i.addEventListener("input", () => i.value = maskPhone(i.value)));
    $$('[data-mask="cep"]', form).forEach(i => i.addEventListener("input", () => i.value = maskCep(i.value)));
  }

  function fieldError(input) {
    const v = input.value.trim();
    if (input.required && !v) return "Preencha este campo.";
    if (!v) return "";
    if (input.dataset.mask === "phone" && digits(v).length < 10) return "Informe o telefone com DDD.";
    if (input.dataset.mask === "cep" && digits(v).length !== 8) return "O CEP tem 8 números.";
    if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Confira o e-mail.";
    if (input.minLength > 0 && v.length < input.minLength) return `Escreva pelo menos ${input.minLength} caracteres.`;
    return "";
  }

  function showFieldError(input, message) {
    const fld = input.closest(".fld");
    if (!fld) return;
    let msg = $(".msg", fld);
    if (!msg) { msg = document.createElement("small"); msg.className = "msg"; msg.id = `${input.id}-msg`; fld.appendChild(msg); }
    msg.textContent = message;
    fld.classList.toggle("bad", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (message) input.setAttribute("aria-describedby", msg.id); else input.removeAttribute("aria-describedby");
  }

  function validateForm(form) {
    let first = null;
    $$("input, select, textarea", form).forEach(input => {
      if (input.type === "hidden" || input.name === "site") return;
      const message = fieldError(input);
      showFieldError(input, message);
      if (message && !first) first = input;
    });
    if (first) { first.focus(); toast("Confira os campos marcados.", true); }
    return !first;
  }

  function bindLiveValidation(form) {
    $$("input, select, textarea", form).forEach(input => {
      input.addEventListener("blur", () => { if (input.closest(".fld.bad") || input.value) showFieldError(input, fieldError(input)); });
      input.addEventListener("input", () => { if (input.closest(".fld.bad") && !fieldError(input)) showFieldError(input, ""); });
    });
  }

  /* ===============================
     Cabeçalho, menu e botões flutuantes
  =============================== */
  function header() {
    const nav = $(".nav");
    const burger = $(".burger");
    const head = $("header");
    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) themeToggle.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

    if (nav && burger) {
      const setOpen = open => {
        nav.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", String(open));
        burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
        burger.innerHTML = open ? ICONS.close : ICONS.menu;
      };
      burger.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
      $$(".links a", nav).forEach(a => a.addEventListener("click", () => setOpen(false)));
      document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); burger.focus(); } });
      document.addEventListener("click", e => { if (e.target.isConnected && nav.classList.contains("open") && !nav.contains(e.target)) setOpen(false); });
    }

    const onScroll = () => {
      if (head) head.classList.toggle("scrolled", window.scrollY > 8);
      const top = document.getElementById("toTop");
      if (top) top.classList.toggle("show", window.scrollY > 700);
    };
    window.addEventListener("scroll", onScroll, {passive: true});
    onScroll();
  }

  function floatingButtons() {
    if (!$(".fab")) {
      const fab = document.createElement("a");
      fab.className = "fab"; fab.href = waLink("Olá! Vim pelo site da Ar Plus."); fab.target = "_blank"; fab.rel = "noopener";
      fab.setAttribute("aria-label", "Conversar no WhatsApp"); fab.title = "Conversar no WhatsApp";
      fab.innerHTML = ICONS.wa;
      document.body.appendChild(fab);
    }
    if (!document.getElementById("toTop")) {
      const top = document.createElement("button");
      top.id = "toTop"; top.type = "button"; top.className = "totop";
      top.setAttribute("aria-label", "Voltar ao topo"); top.title = "Voltar ao topo";
      top.innerHTML = ICONS.up;
      top.addEventListener("click", () => window.scrollTo({top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}));
      document.body.appendChild(top);
    }
  }

  /* ===============================
     Carrinho (lista de orçamento)
  =============================== */
  const getCart = () => {
    try {
      const cart = JSON.parse(localStorage.getItem("arplus_cart") || "[]");
      if (!Array.isArray(cart)) return [];
      return cart.filter(item => item && item.id).map(item => ({id: item.id, name: item.name, qty: Math.max(1, Number(item.qty) || 1)}));
    } catch (_) { return []; }
  };
  const setCart = cart => { try { localStorage.setItem("arplus_cart", JSON.stringify(cart)); } catch (_) {} updateCartBadge(); };
  const cartCount = () => getCart().reduce((sum, item) => sum + item.qty, 0);

  function updateCartBadge() {
    const badge = document.getElementById("cartBadge");
    const count = cartCount();
    if (badge) badge.textContent = count ? String(count) : "";
    const link = badge && badge.closest("a");
    if (link) link.setAttribute("aria-label", count ? `Seu orçamento: ${count} ${count > 1 ? "itens" : "item"}` : "Seu orçamento");
  }

  function addToCart(product, button) {
    const cart = getCart();
    const found = cart.find(item => item.id === product.id);
    if (found) found.qty += 1; else cart.push({id: product.id, name: product.name, qty: 1});
    setCart(cart);
    toast(`${product.name} foi adicionado ao orçamento.`, {action: {label: "Ver orçamento", href: "carrinho.html"}});
    if (button) {
      clearTimeout(button.doneTimer);
      button.classList.add("done");
      button.innerHTML = `${ICONS.check}Adicionado`;
      button.doneTimer = setTimeout(() => { button.classList.remove("done"); button.innerHTML = "Adicionar ao orçamento"; }, 1800);
    }
  }

  /* ===============================
     Produtos
  =============================== */
  const findProduct = id => DATA.products.find(item => item.id === id);

  function productImage(product) {
    if (product.image) return `<img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy" width="400" height="300">`;
    return `<div class="ph">${ICONS.split}<strong>${esc(product.brand || "AR PLUS")}</strong></div>`;
  }

  function productTags(product) {
    return `<ul class="tags"><li>${esc(product.brand)}</li>${product.btu ? `<li>${formatBtu(product.btu)} BTUs</li>` : ""}${product.type ? `<li>${esc(product.type)}</li>` : ""}</ul>`;
  }

  function productCard(product) {
    return `<article class="card pc rv">
      <button class="pimg pbtn" type="button" data-detail="${esc(product.id)}" aria-label="Ver detalhes de ${esc(product.name)}">${productImage(product)}${product.promo ? `<span class="promo">${esc(product.promo)}</span>` : ""}</button>
      ${productTags(product)}
      <h3><button class="ptitle" type="button" data-detail="${esc(product.id)}">${esc(product.name)}</button></h3>
      <p class="mut">${esc(product.description)}</p>
      <div class="acts"><button class="btn btn-p sm add-cart" type="button" data-id="${esc(product.id)}">Adicionar ao orçamento</button><button class="lnk" type="button" data-detail="${esc(product.id)}">Ver detalhes</button></div>
    </article>`;
  }

  function productDialog(product) {
    let dialog = document.getElementById("productDialog");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "productDialog"; dialog.className = "pdlg";
      dialog.setAttribute("aria-labelledby", "pdTitle");
      document.body.appendChild(dialog);
      dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
    }
    const specs = (product.specs || []).filter(Boolean);
    dialog.innerHTML = `<button class="ib x" type="button" aria-label="Fechar">${ICONS.close}</button>
      <div class="pd">
        <div class="pimg">${productImage(product)}${product.promo ? `<span class="promo">${esc(product.promo)}</span>` : ""}</div>
        <div>
          ${productTags(product)}
          <h2 id="pdTitle">${esc(product.name)}</h2>
          <p class="mut">${esc(product.description)}</p>
          <dl class="specs">
            <div><dt>Marca</dt><dd>${esc(product.brand)}</dd></div>
            ${product.btu ? `<div><dt>Capacidade</dt><dd>${formatBtu(product.btu)} BTUs</dd></div>` : ""}
            ${product.type ? `<div><dt>Tecnologia</dt><dd>${esc(product.type)}</dd></div>` : ""}
          </dl>
          ${specs.length ? `<ul class="checks">${specs.map(s => `<li>${ICONS.check}${esc(s)}</li>`).join("")}</ul>` : ""}
          <div class="acts">
            <button class="btn btn-p add-cart" type="button" data-id="${esc(product.id)}">Adicionar ao orçamento</button>
            <a class="btn btn-o" href="${waLink(`Olá! Tenho interesse no ${product.name}. Pode me passar mais informações?`)}" target="_blank" rel="noopener">${ICONS.wa}Perguntar no WhatsApp</a>
          </div>
        </div>
      </div>`;
    $(".x", dialog).addEventListener("click", () => dialog.close());
    bindProductButtons(dialog);
    dialog.showModal();
  }

  function bindProductButtons(root) {
    $$(".add-cart", root).forEach(button => button.addEventListener("click", () => {
      const product = findProduct(button.dataset.id);
      if (product) addToCart(product, button);
    }));
    $$("[data-detail]", root).forEach(button => button.addEventListener("click", () => {
      const product = findProduct(button.dataset.detail);
      if (product) productDialog(product);
    }));
  }

  function matchBtu(value, filter) {
    if (!filter) return true;
    if (filter === "ate9") return value <= 9000;
    if (filter === "24mais") return value >= 24000;
    return value === Number(filter);
  }

  function initProducts() {
    const app = document.getElementById("app");
    if (!app) return;
    const unique = list => [...new Set(list.filter(Boolean))];
    const brands = unique(DATA.products.map(p => p.brand)).sort();
    const types = unique(DATA.products.map(p => p.type)).sort();
    const btus = unique(DATA.products.map(p => p.btu)).sort((a, b) => a - b);
    const btuOptions = [`<option value="ate9">Até 9.000 BTUs</option>`]
      .concat(btus.filter(b => b > 9000 && b < 24000).map(b => `<option value="${b}">${formatBtu(b)} BTUs</option>`))
      .concat(btus.some(b => b >= 24000) ? [`<option value="24mais">24.000 BTUs ou mais</option>`] : []);

    app.innerHTML = `<div class="bar" role="search">
        <label class="srch"><span class="sr">Buscar aparelhos</span>${ICONS.search}<input id="searchProduct" type="search" placeholder="Buscar por nome, marca ou BTUs" autocomplete="off"></label>
        <select id="brandFilter" aria-label="Filtrar por marca"><option value="">Todas as marcas</option>${brands.map(b => `<option>${esc(b)}</option>`).join("")}</select>
        <select id="btuFilter" aria-label="Filtrar por capacidade"><option value="">Todas as capacidades</option>${btuOptions.join("")}</select>
        ${types.length > 1 ? `<select id="typeFilter" aria-label="Filtrar por tecnologia"><option value="">Todas as tecnologias</option>${types.map(t => `<option>${esc(t)}</option>`).join("")}</select>` : ""}
      </div>
      <div class="bar-info"><p id="resultCount" class="mut" aria-live="polite"></p><button class="lnk" id="clearFilters" type="button" hidden>Limpar filtros</button></div>
      <div class="g3" id="productGrid"></div>`;

    const grid = document.getElementById("productGrid");
    const ids = ["searchProduct", "brandFilter", "btuFilter", "typeFilter"];
    const val = id => { const el = document.getElementById(id); return el ? el.value : ""; };

    const render = () => {
      const terms = norm(val("searchProduct")).split(/\s+/).filter(Boolean);
      const brand = val("brandFilter"), btu = val("btuFilter"), type = val("typeFilter");
      const items = DATA.products.filter(p => {
        const hay = norm(`${p.name} ${p.brand} ${p.type} ${p.btu} ${formatBtu(p.btu)} ${p.description}`);
        return (!brand || p.brand === brand) && (!type || p.type === type) && matchBtu(p.btu, btu) && terms.every(t => hay.includes(t));
      });
      const filtered = Boolean(terms.length || brand || btu || type);
      document.getElementById("resultCount").textContent = `${items.length} ${items.length === 1 ? "aparelho encontrado" : "aparelhos encontrados"}`;
      document.getElementById("clearFilters").hidden = !filtered;
      grid.innerHTML = items.length ? items.map(productCard).join("") :
        `<div class="card empty"><h3>Nenhum aparelho com esses filtros</h3><p class="mut">Tente outra marca ou capacidade. Também temos modelos na loja que não estão no site.</p><div class="acts"><button class="btn btn-o" type="button" id="clearEmpty">Limpar filtros</button><a class="btn btn-z" href="${waLink("Olá! Estou procurando um ar condicionado e não encontrei no site.")}" target="_blank" rel="noopener">${ICONS.wa}Perguntar no WhatsApp</a></div></div>`;
      bindProductButtons(grid); reveal(grid);
      const clearEmpty = document.getElementById("clearEmpty");
      if (clearEmpty) clearEmpty.addEventListener("click", clear);
    };
    const clear = () => { ids.forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; }); render(); document.getElementById("searchProduct").focus(); };
    ids.forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener(id === "searchProduct" ? "input" : "change", render); });
    document.getElementById("clearFilters").addEventListener("click", clear);
    render();
  }

  /* ===============================
     Página inicial
  =============================== */
  function stars(nota) {
    const n = Math.min(5, Math.max(1, Number(nota) || 5));
    const estrelas = ICONS.star.repeat(5);
    const largura = `${n / 5 * 100}%`;
    const valor = n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
    return `<div class="st" role="img" aria-label="Nota ${valor} de 5"><span class="st-base">${estrelas}</span><span class="st-fill" style="width:${largura}">${estrelas}</span></div>`;
  }

  function reviewCard(review) {
    const date = review.criado_em ? new Date(review.criado_em) : null;
    const when = date && !isNaN(date) ? date.toLocaleDateString("pt-BR", {month: "long", year: "numeric"}) : "";
    return `<article class="card rvw">${stars(review.nota)}<p>“${esc(review.texto)}”</p><div class="who"><span class="av" aria-hidden="true">${esc(initials(review.nome))}</span><span><strong>${esc(review.nome)}</strong>${when ? `<small>${when}</small>` : ""}</span></div></article>`;
  }

  function serviceCard(service) {
    return `<article class="card"><span class="ci b">${ICONS[service.icon] || ""}</span><h3>${esc(service.title)}</h3><p class="mut">${esc(service.text)}</p><a class="lnk" href="contato.html?assunto=${encodeURIComponent(service.title)}">Pedir orçamento</a></article>`;
  }

  function workFigure(work, index) {
    const media = work.kind === "video"
      ? `<video src="${esc(work.src)}" muted loop playsinline preload="metadata" aria-hidden="true"></video><span class="play" aria-hidden="true">${ICONS.play}</span>`
      : `<img src="${esc(work.src)}" alt="${esc(work.title)}" loading="lazy">`;
    return `<figure data-index="${index}" data-cat="${esc(work.category || "")}" tabindex="0" role="button" aria-label="Ampliar: ${esc(work.title)}">
      <div class="pimg">${media}</div>
      <figcaption><strong>${esc(work.title)}</strong>${work.category ? `<small>${esc(work.category)}</small>` : ""}</figcaption></figure>`;
  }

  function initHome() {
    const dest = document.getElementById("dest");
    if (dest) {
      const featured = DATA.products.filter(p => p.promo).concat(DATA.products.filter(p => !p.promo)).slice(0, 3);
      dest.innerHTML = featured.map(productCard).join("");
      bindProductButtons(dest);
    }
    const serv = document.getElementById("serv");
    if (serv) serv.innerHTML = DATA.services.map(serviceCard).join("");
    const rev = document.getElementById("rev");
    if (rev) rev.innerHTML = DATA.reviews.slice(0, 3).map(reviewCard).join("");
    const revSec = document.getElementById("revSec");
    if (revSec) revSec.hidden = !DATA.reviews.length;

    const trab = document.getElementById("trab");
    const trabSec = document.getElementById("trabSec");
    const works = DATA.works.filter(hasMedia).slice(0, 3);
    if (trab) {
      trab.innerHTML = works.map((w, i) => workFigure(w, i)).join("");
      bindGallery(trab, works);
    }
    if (trabSec) trabSec.hidden = !works.length;
  }

  /* ===============================
     Galeria de trabalhos
  =============================== */
  function bindGallery(root, works) {
    let dialog = document.getElementById("mediaDialog");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "mediaDialog"; dialog.className = "mdlg";
      document.body.appendChild(dialog);
      dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => { const v = $("video", dialog); if (v) v.pause(); });
    }
    let current = 0;
    const show = index => {
      current = (index + works.length) % works.length;
      const work = works[current];
      const media = work.kind === "video" ? `<video src="${esc(work.src)}" controls autoplay playsinline></video>` : `<img src="${esc(work.src)}" alt="${esc(work.title)}">`;
      dialog.innerHTML = `<button class="ib x" type="button" aria-label="Fechar">${ICONS.close}</button>${media}
        <div class="mcap"><div><strong>${esc(work.title)}</strong>${work.category ? ` <span class="mut">· ${esc(work.category)}</span>` : ""}${work.description ? `<p class="mut">${esc(work.description)}</p>` : ""}</div>
        ${works.length > 1 ? `<div class="mnav"><button class="ib" type="button" data-step="-1" aria-label="Anterior">${ICONS.left}</button><span>${current + 1} de ${works.length}</span><button class="ib" type="button" data-step="1" aria-label="Próximo">${ICONS.right}</button></div>` : ""}</div>`;
      $(".x", dialog).addEventListener("click", () => dialog.close());
      $$("[data-step]", dialog).forEach(b => b.addEventListener("click", () => show(current + Number(b.dataset.step))));
      if (!dialog.open) dialog.showModal();
    };
    dialog.onkeydown = e => {
      if (works.length < 2) return;
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    };
    $$("figure", root).forEach(figure => {
      const open = () => show(Number(figure.dataset.index));
      figure.addEventListener("click", open);
      figure.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }

  function initWorks() {
    const app = document.getElementById("app");
    if (!app) return;
    const works = DATA.works.filter(hasMedia);
    const cats = [...new Set(works.map(w => w.category).filter(Boolean))];
    const lead = $(".pt .lead");
    if (lead && !works.length) lead.textContent = "Instalações residenciais, comerciais e em escritórios em Cosmópolis e região.";

    const gallery = works.length
      ? `${cats.length > 1 ? `<div class="chips" role="group" aria-label="Filtrar por categoria"><button type="button" class="chip" aria-pressed="true" data-cat="">Todos</button>${cats.map(c => `<button type="button" class="chip" aria-pressed="false" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>` : ""}<div class="g3 gal" id="gallery"></div>`
      : `<div class="card empty"><h2>As fotos das instalações estão chegando</h2><p class="mut">Enquanto isso, veja nossos trabalhos mais recentes no Instagram.</p><div class="acts"><a class="btn btn-p" href="${esc(DATA.instagram)}" target="_blank" rel="noopener">${ICONS.ig}Ver no Instagram</a></div></div>`;

    app.innerHTML = `${gallery}<section class="sec alt" id="servicos"><div class="head"><p class="eyebrow">Serviços</p><h2>Instalação, manutenção e limpeza</h2><p class="lead">Escolha o serviço e peça seu orçamento.</p></div><div class="g4 serv">${DATA.services.map(serviceCard).join("")}</div></section>`;

    const grid = document.getElementById("gallery");
    if (!grid) return;
    const render = cat => {
      const list = works.filter(w => !cat || w.category === cat);
      grid.innerHTML = list.map((w, i) => workFigure(w, i)).join("");
      bindGallery(grid, list);
    };
    $$(".chip", app).forEach(chip => chip.addEventListener("click", () => {
      $$(".chip", app).forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
      render(chip.dataset.cat);
    }));
    render("");
  }

  /* ===============================
     Contato
  =============================== */
  function initContact() {
    const app = document.getElementById("app");
    if (!app) return;
    const subject = new URLSearchParams(location.search).get("assunto") || "";
    const options = ["Orçamento de instalação", "Manutenção ou conserto", "Higienização", "Compra de aparelho", "Outro assunto"];
    const pre = norm(subject).includes("instal") ? options[0] : norm(subject).match(/manut|consert/) ? options[1] : norm(subject).includes("higien") ? options[2] : "";

    app.innerHTML = `<div class="two">
      <div class="card"><h2>Envie sua mensagem</h2><p class="mut">Os campos com * são obrigatórios. A mensagem abre no WhatsApp para você enviar.</p>
        <form id="contactForm" novalidate>
          <div class="fg">
            <div class="fld"><label for="name">Nome *</label><input id="name" name="nome" required autocomplete="name" maxlength="80"></div>
            <div class="fld"><label for="phone">Telefone *</label><input id="phone" name="telefone" required type="tel" inputmode="tel" autocomplete="tel" data-mask="phone" placeholder="(19) 99999-9999"></div>
            <div class="fld full"><label for="email">E-mail</label><input id="email" name="email" type="email" autocomplete="email"></div>
            <div class="fld full"><label for="subject">Assunto</label><select id="subject" name="assunto">${options.map(o => `<option${o === pre ? " selected" : ""}>${o}</option>`).join("")}</select></div>
            <div class="fld full"><label for="message">Mensagem *</label><textarea id="message" name="mensagem" required minlength="5" maxlength="1000" placeholder="Conte o que precisa: tipo de serviço, cômodo, problema do aparelho..."></textarea></div>
            <div class="hp" aria-hidden="true"><label for="site">Deixe em branco</label><input id="site" name="site" tabindex="-1" autocomplete="off"></div>
          </div>
          <button class="btn btn-z" type="submit">${ICONS.wa}Enviar pelo WhatsApp</button>
        </form>
      </div>
      <aside>
        <ul class="info">
          <li><span class="ci b">${ICONS.wa}</span><div><strong>WhatsApp</strong><small><a href="${waLink()}" target="_blank" rel="noopener">${esc(DATA.phoneDisplay)}</a></small></div></li>
          <li><span class="ci">${ICONS.pin}</span><div><strong>Endereço</strong><small>${esc(DATA.address)}<br>${esc(DATA.city)}</small></div></li>
          <li><span class="ci m">${ICONS.clock}</span><div><strong>Atendimento</strong><small>${esc(HORARIO)}</small></div></li>
          <li><span class="ci m">${ICONS.mail}</span><div><strong>E-mail</strong><small><a href="mailto:${esc(DATA.email)}">${esc(DATA.email)}</a></small></div></li>
          <li><span class="ci">${ICONS.ig}</span><div><strong>Instagram</strong><small><a href="${esc(DATA.instagram)}" target="_blank" rel="noopener">${esc(DATA.instagramDisplay)}</a></small></div></li>
        </ul>
        <div class="map">
          <iframe title="Mapa da loja Ar Plus" src="https://www.google.com/maps?q=${mapQuery()}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          <a class="btn btn-o sm" href="https://www.google.com/maps/dir/?api=1&destination=${mapQuery()}" target="_blank" rel="noopener">${ICONS.pin}Como chegar</a>
        </div>
      </aside>
    </div>`;

    const form = document.getElementById("contactForm");
    bindMasks(form); bindLiveValidation(form);
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (form.site.value) return;
      if (!validateForm(form)) return;
      const f = new FormData(form);
      const text = `Olá! Sou ${f.get("nome")}.\nTelefone: ${f.get("telefone")}\nAssunto: ${f.get("assunto")}\nMensagem: ${f.get("mensagem")}`;
      await sendViaWhatsApp({
        table: "mensagens", text, button: $('button[type="submit"]', form),
        row: {nome: f.get("nome").trim(), email: f.get("email").trim() || null, telefone: f.get("telefone").trim(), assunto: f.get("assunto"), mensagem: f.get("mensagem").trim()}
      });
      form.reset();
    });
  }

  /* ===============================
     Carrinho e checkout
  =============================== */
  function initCart() {
    const app = document.getElementById("app");
    if (!app) return;
    const render = () => {
      const cart = getCart();
      if (!cart.length) {
        app.innerHTML = `<div class="card empty"><h2>Sua lista de orçamento está vazia</h2><p class="mut">Escolha os aparelhos na loja e peça o orçamento de uma vez só.</p><div class="acts"><a class="btn btn-p" href="produtos.html">Ver aparelhos</a></div></div>`;
        return;
      }
      const total = cartCount();
      app.innerHTML = `<div class="cartgrid">
        <div>
          <ul class="rows" id="cartRows">${cart.map(item => {
            const p = findProduct(item.id) || {name: item.name};
            return `<li class="row" data-id="${esc(item.id)}">
              <div class="pimg">${productImage(p)}</div>
              <div><h3>${esc(item.name)}</h3>${p.btu ? `<p class="mut">${esc(p.brand)} · ${formatBtu(p.btu)} BTUs${p.type ? ` · ${esc(p.type)}` : ""}</p>` : ""}</div>
              <div class="qty" role="group" aria-label="Quantidade de ${esc(item.name)}"><button type="button" data-action="minus" aria-label="Diminuir">${ICONS.minus}</button><span aria-live="polite">${item.qty}</span><button type="button" data-action="plus" aria-label="Aumentar">${ICONS.plus}</button></div>
              <button class="ib rm" type="button" data-action="remove" aria-label="Remover ${esc(item.name)}" title="Remover">${ICONS.trash}</button>
            </li>`;
          }).join("")}</ul>
          <div class="acts"><a class="btn btn-o sm" href="produtos.html">Adicionar mais aparelhos</a><button class="lnk danger" type="button" id="clearCart">Esvaziar lista</button></div>
        </div>
        <aside class="card sum">
          <h2>Resumo</h2>
          <dl class="specs"><div><dt>Aparelhos</dt><dd>${total}</dd></div><div><dt>Modelos diferentes</dt><dd>${cart.length}</dd></div><div><dt>Valores</dt><dd>Enviados no orçamento</dd></div></dl>
          <p class="mut">Os valores dependem do modelo e da instalação. A equipe responde com o orçamento completo pelo WhatsApp.</p>
          <a class="btn btn-p" href="checkout.html">Continuar para o pedido</a>
        </aside>
      </div>`;
      $$("[data-action]", app).forEach(button => button.addEventListener("click", () => {
        const id = button.closest(".row").dataset.id;
        const current = getCart(); const item = current.find(p => p.id === id); if (!item) return;
        const action = button.dataset.action;
        if (action === "plus") item.qty++;
        if (action === "minus") { item.qty--; if (item.qty < 1) current.splice(current.indexOf(item), 1); }
        if (action === "remove") { current.splice(current.indexOf(item), 1); toast(`${item.name} foi removido.`); }
        setCart(current); render();
        const again = $(`.row[data-id="${CSS.escape(id)}"] [data-action="${action}"]`, app);
        if (again) again.focus();
      }));
      document.getElementById("clearCart").addEventListener("click", () => {
        const btn = document.getElementById("clearCart");
        if (btn.dataset.confirm) { setCart([]); render(); toast("Lista esvaziada."); return; }
        btn.dataset.confirm = "1"; btn.textContent = "Toque de novo para confirmar";
        setTimeout(() => { if (btn.isConnected) { delete btn.dataset.confirm; btn.textContent = "Esvaziar lista"; } }, 3500);
      });
    };
    render();
  }

  function initCheckout() {
    const app = document.getElementById("app");
    if (!app) return;
    const cart = getCart();
    if (!cart.length) {
      app.innerHTML = `<div class="card empty"><h2>Não há itens no orçamento</h2><p class="mut">Escolha os aparelhos antes de enviar o pedido.</p><div class="acts"><a class="btn btn-p" href="produtos.html">Escolher aparelhos</a></div></div>`;
      return;
    }
    app.innerHTML = `<form id="checkoutForm" class="cartgrid" novalidate>
      <div class="card">
        <h2>Seus dados</h2><p class="mut">Campos com * são obrigatórios.</p>
        <fieldset><legend>Contato</legend><div class="fg">
          <div class="fld full"><label for="ckNome">Nome completo *</label><input id="ckNome" name="nome" required autocomplete="name" maxlength="80"></div>
          <div class="fld"><label for="ckTel">Telefone *</label><input id="ckTel" name="telefone" required type="tel" inputmode="tel" autocomplete="tel" data-mask="phone" placeholder="(19) 99999-9999"></div>
          <div class="fld"><label for="ckEmail">E-mail</label><input id="ckEmail" name="email" type="email" autocomplete="email"></div>
        </div></fieldset>
        <fieldset><legend>Endereço da instalação</legend><div class="fg">
          <div class="fld"><label for="ckCep">CEP *</label><input id="ckCep" name="cep" required inputmode="numeric" autocomplete="postal-code" data-mask="cep" placeholder="13150-000"><small class="hint" id="cepHint">Preenchemos cidade e rua pelo CEP.</small></div>
          <div class="fld"><label for="ckCidade">Cidade *</label><input id="ckCidade" name="cidade" required autocomplete="address-level2"></div>
          <div class="fld full"><label for="ckEnd">Endereço com número *</label><input id="ckEnd" name="endereco" required autocomplete="street-address"></div>
          <div class="fld full"><label for="ckObs">Observações</label><textarea id="ckObs" name="observacao" maxlength="600" placeholder="Ex.: andar, melhor horário, cômodo da instalação"></textarea></div>
          <div class="hp" aria-hidden="true"><label for="ckSite">Deixe em branco</label><input id="ckSite" name="site" tabindex="-1" autocomplete="off"></div>
        </div></fieldset>
      </div>
      <aside class="card sum">
        <h2>Itens do orçamento</h2>
        <ul class="lst">${cart.map(item => `<li><span>${esc(item.name)}</span><strong>${item.qty}x</strong></li>`).join("")}</ul>
        <a class="lnk" href="carrinho.html">Alterar itens</a>
        <button class="btn btn-z" type="submit">${ICONS.wa}Enviar pedido pelo WhatsApp</button>
      </aside>
    </form>`;

    const form = document.getElementById("checkoutForm");
    bindMasks(form); bindLiveValidation(form);

    const cep = document.getElementById("ckCep");
    cep.addEventListener("input", async () => {
      const d = digits(cep.value);
      if (d.length !== 8) return;
      const hint = document.getElementById("cepHint");
      hint.textContent = "Buscando endereço...";
      try {
        const res = await fetch(`https://viacep.com.br/ws/${d}/json/`);
        const info = await res.json();
        if (info.erro) throw new Error("CEP não encontrado");
        if (!form.cidade.value) form.cidade.value = `${info.localidade}/${info.uf}`;
        if (!form.endereco.value && info.logradouro) form.endereco.value = `${info.logradouro}${info.bairro ? ` - ${info.bairro}` : ""}, nº `;
        hint.textContent = "Endereço encontrado. Confira e informe o número.";
        form.endereco.focus();
      } catch (_) {
        hint.textContent = "Não achamos esse CEP. Preencha cidade e endereço.";
      }
    });

    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (form.site.value) return;
      if (!validateForm(form)) return;
      const f = new FormData(form);
      const lines = cart.map(item => `• ${item.qty}x ${item.name}`).join("\n");
      const text = `Olá! Gostaria de solicitar um orçamento:\n${lines}\n\nNome: ${f.get("nome")}\nTelefone: ${f.get("telefone")}\nEndereço: ${f.get("endereco")}, ${f.get("cidade")} - CEP ${f.get("cep")}\nObservação: ${f.get("observacao") || "Nenhuma"}`;
      await sendViaWhatsApp({
        table: "pedidos", text, button: $('button[type="submit"]', form),
        row: {
          itens: cart.map(item => ({produto_id: item.id, nome: item.name, quantidade: item.qty})),
          cliente: {nome: f.get("nome").trim(), telefone: f.get("telefone").trim(), email: f.get("email").trim() || null},
          endereco: {endereco: f.get("endereco").trim(), cidade: f.get("cidade").trim(), cep: f.get("cep").trim()},
          observacao: f.get("observacao").trim() || null
        }
      });
      setCart([]);
      app.innerHTML = `<div class="card empty"><span class="ci b big">${ICONS.check}</span><h2>Pedido enviado</h2><p class="mut">Se o WhatsApp não abriu, toque no botão abaixo. Respondemos em ${esc(HORARIO.toLowerCase())}.</p><div class="acts"><a class="btn btn-z" href="${waLink(text)}" target="_blank" rel="noopener">${ICONS.wa}Abrir WhatsApp</a><a class="btn btn-o" href="index.html">Voltar ao início</a></div></div>`;
      window.scrollTo({top: 0});
    });
  }

  /* ===============================
     Tema, animações e dados do Supabase
  =============================== */
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("arplus_theme", theme); } catch (_) {}
    document.documentElement.style.colorScheme = theme;
    const themeColor = $('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#101827" : "#eef6fb");
    const button = document.getElementById("themeToggle");
    if (button) {
      const dark = theme === "dark";
      button.innerHTML = dark ? ICONS.sun : ICONS.moon;
      button.setAttribute("aria-label", dark ? "Ativar modo claro" : "Ativar modo escuro");
      button.setAttribute("title", dark ? "Modo claro" : "Modo escuro");
    }
  }

  function initTheme() {
    let saved = "";
    try { saved = localStorage.getItem("arplus_theme") || ""; } catch (_) {}
    const preferred = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(saved === "dark" || saved === "light" ? saved : preferred);
  }

  function reveal(root) {
    const items = $$(".rv:not(.on)", root);
    if (!("IntersectionObserver" in window)) { items.forEach(item => item.classList.add("on")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("on"); observer.unobserve(entry.target); }
    }), {threshold: .12});
    items.forEach(item => observer.observe(item));
  }

  async function loadSupabaseMedia() {
    if (!window.supabase || typeof CFG === "undefined") return;
    if (!["home", "produtos", "trabalhos", "carrinho"].includes(page)) return;
    try {
      const client = getSupabaseClient();
      const [productsResult, worksResult] = await Promise.all([
        client.from("produtos").select("*").eq("ativo", true).order("criado_em", {ascending: false}),
        client.from("trabalhos").select("*").eq("ativo", true).order("criado_em", {ascending: false})
      ]);
      let changed = false;
      if (!productsResult.error && productsResult.data && productsResult.data.length) {
        DATA.products = productsResult.data.map(item => {
          const local = DATA.products.find(p => p.id === item.id) || {};
          return {
            id: item.id, name: item.nome, brand: item.marca, btu: Number(item.btu || 0), type: item.tipo || "",
            image: item.image_url || local.image || "", description: item.descricao || "",
            promo: item.promo || local.promo || "", specs: local.specs || []
          };
        });
        changed = true;
      }
      if (!worksResult.error && worksResult.data && worksResult.data.length) {
        DATA.works = worksResult.data.map(item => ({
          title: item.titulo, kind: item.tipo || "photo", src: item.media_url || "",
          category: item.categoria || "", description: item.descricao || ""
        }));
        changed = true;
      }
      if (!changed) return;
      if (page === "home") initHome();
      if (page === "produtos") initProducts();
      if (page === "trabalhos") initWorks();
      if (page === "carrinho") initCart();
      reveal();
    } catch (error) {
      console.warn("Não foi possível carregar dados do Supabase:", error);
    }
  }

  /* ===============================
     Inicialização
  =============================== */
  initTheme();
  header();
  floatingButtons();
  const initializers = {
    home: initHome, produtos: initProducts, contato: initContact, carrinho: initCart,
    checkout: initCheckout, trabalhos: initWorks
  };
  if (initializers[page]) initializers[page]();
  reveal();
  updateCartBadge();
  loadSupabaseMedia();
})();