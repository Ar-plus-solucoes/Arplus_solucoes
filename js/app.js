/* Ar Plus - código compartilhado das páginas */
(function () {
  "use strict";

  /* ===============================
     Configuração e utilitários
  =============================== */

  const DATA = window.ARPLUS_DATA || {
    whatsapp: "5519991874740",
    phoneDisplay: "(19) 99187-4740",
    instagram: "https://www.instagram.com/arplussolucoesarcondicionado",
    instagramDisplay: "@arplussolucoesarcondicionado",
    email: "Arplussolucoes34@gmail.com",
    address: "Rua José Zacarias, 100 — Cidade Alta",
    city: "Cosmópolis/SP",
    products: [], services: [], reviews: [], works: []
  };
  /* Ícones SVG usados no site */
  const ICONS = {
    instalacao: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="9" rx="2"/><path d="M6 9h12M7 17v3M12 17v4M17 17v3"/></svg>`,
    manutencao: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18m-12 6 2 2 4-4"/></svg>`,
    conserto: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/></svg>`,
    higienizacao: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7s6 6.3 6 10.8a6 6 0 0 1-12 0C6 9 12 2.7 12 2.7z"/></svg>`,
    wa: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z"/></svg>`,
    ig: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>`,
    moon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`,
    sun: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
    pin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    mail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
    star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>`
  };
  window.ARPLUS_ICONS = ICONS;
  const icon = name => ICONS[name] || name || "";
  const page = document.body.dataset.page || "home";
  let supabaseClient;

  function getSupabaseClient() {
    if (!window.supabase || typeof CFG === "undefined") {
      throw new Error("Supabase não está configurado.");
    }
    if (!supabaseClient) supabaseClient = window.supabase.createClient(CFG.url, CFG.key);
    return supabaseClient;
  }

  function imageMarkup(src, alt, placeholder) {
    if (src) return `<img src="${src}" alt="${alt || "Imagem"}" loading="lazy">`;
    return `<div class="ph"><svg class="ac" viewBox="0 0 200 110" aria-hidden="true"><rect x="10" y="14" width="180" height="56" rx="14" fill="currentColor" opacity=".12"/><rect x="10" y="14" width="180" height="56" rx="14" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M26 54h148" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="168" cy="30" r="3" fill="currentColor"/><path d="M50 82c6 8 6 16 0 24M100 82c6 8 6 16 0 24M150 82c6 8 6 16 0 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity=".55"/></svg><strong>${placeholder || "AR PLUS"}</strong></div>`;
  }

  function esc(txt) {
    return String(txt ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }

  function initials(name) {
    const parts = String(name || "?").trim().split(/\s+/);
    return ((parts[0]?.[0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }

  function stars(nota) {
    const n = Math.round(Math.min(5, Math.max(1, Number(nota) || 5)));
    return `<div class="st" role="img" aria-label="Nota ${n} de 5">${ICONS.star.repeat(n)}</div>`;
  }

  function reviewCard(review) {
    const date = review.criado_em ? new Date(review.criado_em) : null;
    const when = date && !isNaN(date) ? date.toLocaleDateString("pt-BR", {month:"long", year:"numeric"}) : "";
    return `<article class="card rvw">${stars(review.nota)}<p>“${esc(review.texto)}”</p><div class="who"><span class="av" aria-hidden="true">${esc(initials(review.nome))}</span><span><strong>${esc(review.nome)}</strong>${when ? `<small>${when}</small>` : ""}</span></div></article>`;
  }

  const hasMedia = work => Boolean(work && work.src);
  const formatBtu = btu => Number(btu || 0).toLocaleString("pt-BR");

  function workMarkup(work) {
    if (work.src && work.kind === "video") {
      return `<video src="${work.src}" muted loop playsinline preload="metadata" aria-label="${work.title}"></video>`;
    }
    if (work.src) return `<img src="${work.src}" alt="${work.title}" loading="lazy">`;
    return `<div class="ph"><strong>AR PLUS</strong></div>`;
  }

  const getCart = () => {
    try {
      const cart = JSON.parse(localStorage.getItem("arplus_cart") || "[]");
      if (!Array.isArray(cart)) return [];
      const cleanCart = cart.map(item => ({id:item.id, name:item.name, qty:Number(item.qty) || 1}));
      if (cart.some(item => item && Object.prototype.hasOwnProperty.call(item, "price"))) {
        localStorage.setItem("arplus_cart", JSON.stringify(cleanCart));
      }
      return cleanCart;
    } catch (_) { return []; }
  };
  const setCart = cart => { localStorage.setItem("arplus_cart", JSON.stringify(cart)); updateCartBadge(); };
  const cartCount = () => getCart().reduce((sum, item) => sum + Number(item.qty || 1), 0);

  function toast(message, error) {
    let el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; document.body.appendChild(el); }
    el.textContent = message;
    el.className = error ? "err show" : "show";
    clearTimeout(el.timer);
    el.timer = setTimeout(() => el.className = "", 2800);
  }

  function waLink(text) {
    return `https://wa.me/${DATA.whatsapp}?text=${encodeURIComponent(text || "Olá! Gostaria de mais informações.")}`;
  }

  /* ===============================
     Layout compartilhado
  =============================== */
  function header() {
    const nav = document.querySelector(".nav");
    const burger = document.querySelector(".burger");
    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
      });
    }

    if (nav && burger) {
      burger.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        burger.setAttribute("aria-expanded", String(open));
      });
    }
  }

  function footer() {
    if (document.querySelector(".fab")) return;
    const fab = document.createElement("a");
    fab.className = "fab";
    fab.href = waLink("Olá! Vim pelo site da Ar Plus.");
    fab.target = "_blank";
    fab.rel = "noopener";
    fab.setAttribute("aria-label", "Conversar no WhatsApp");
    fab.innerHTML = ICONS.wa;
    document.body.appendChild(fab);
  }

  function updateCartBadge() {
    const badge = document.getElementById("cartBadge");
    if (badge) badge.textContent = cartCount() ? String(cartCount()) : "";
  }

  function addToCart(product) {
    const cart = getCart();
    const found = cart.find(item => item.id === product.id);
    if (found) found.qty = Number(found.qty || 1) + 1;
    else cart.push({id:product.id, name:product.name, qty:1});
    setCart(cart); toast(`${product.name} foi adicionado ao orçamento.`);
  }

  function productCard(product) {
    return `<article class="card pc rv">
      <div class="pimg">${imageMarkup(product.image, product.name, product.brand)}</div>
      <ul class="tags"><li>${esc(product.brand)}</li>${product.btu ? `<li>${formatBtu(product.btu)} BTUs</li>` : ""}${product.type ? `<li>${esc(product.type)}</li>` : ""}</ul>
      <h3>${esc(product.name)}</h3><p class="mut">${esc(product.description)}</p>
      <div class="acts"><button class="btn btn-p sm add-cart" type="button" data-id="${product.id}">Adicionar ao orçamento</button></div>
    </article>`;
  }

  function bindCartButtons(root) {
    (root || document).querySelectorAll(".add-cart").forEach(button => {
      button.addEventListener("click", () => {
        const product = DATA.products.find(item => item.id === button.dataset.id);
        if (product) addToCart(product);
      });
    });
  }

  /* ===============================
     Inicialização das páginas
  =============================== */
  function serviceCard(service, cta) {
    return `<article class="card"><span class="ci b">${icon(service.icon)}</span><h3>${esc(service.title)}</h3><p class="mut">${esc(service.text)}</p><a class="lnk" href="contato.html">${cta || "Pedir orçamento"}</a></article>`;
  }

  function initHome() {
    const dest = document.getElementById("dest");
    if (dest) { dest.innerHTML = DATA.products.slice(0,3).map(productCard).join(""); bindCartButtons(dest); }

    const serv = document.getElementById("serv");
    if (serv) serv.innerHTML = DATA.services.map(s => serviceCard(s)).join("");

    const rev = document.getElementById("rev");
    if (rev) rev.innerHTML = DATA.reviews.slice(0,3).map(reviewCard).join("");

    const trab = document.getElementById("trab");
    const trabSec = document.getElementById("trabSec");
    const works = DATA.works.filter(hasMedia).slice(0,3);
    if (trab) trab.innerHTML = works.map(work => `<figure><div class="pimg">${workMarkup(work)}</div><figcaption>${esc(work.title)}</figcaption></figure>`).join("");
    if (trabSec) trabSec.hidden = !works.length;
  }

  function matchBtu(value, filter) {
    if (!filter) return true;
    const f = Number(filter);
    if (f === 9000) return value <= 9000;
    if (f === 24000) return value >= 24000;
    return value === f;
  }

  function initProducts() {
    const app = document.getElementById("app");
    if (!app) return;
    app.innerHTML = `<div class="bar"><input id="searchProduct" type="search" placeholder="Buscar produtos..." aria-label="Buscar produtos"><select id="brandFilter" aria-label="Filtrar por marca"><option value="">Todas as marcas</option><option>Fujitsu</option><option>Samsung</option><option>LG</option></select><select id="btuFilter" aria-label="Filtrar por capacidade"><option value="">Todas as capacidades</option><option value="9000">Até 9.000 BTUs</option><option value="12000">12.000 BTUs</option><option value="18000">18.000 BTUs</option><option value="24000">24.000 BTUs ou mais</option></select></div><div class="g3" id="productGrid"></div>`;

    const grid = document.getElementById("productGrid");
    const render = () => {
      const search = document.getElementById("searchProduct").value.toLowerCase();
      const brand = document.getElementById("brandFilter").value;
      const btu = document.getElementById("btuFilter").value;
      const items = DATA.products.filter(p => (!brand || p.brand === brand) && (!search || p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search)) && matchBtu(p.btu, btu));
      grid.innerHTML = items.length ? items.map(productCard).join("") : `<div class="card"><h3>Nenhum aparelho encontrado</h3><p class="mut">Tente outra marca ou capacidade, ou pergunte pelo WhatsApp: temos outros modelos na loja.</p></div>`;
      bindCartButtons(grid); reveal(grid);
    };
    ["searchProduct","brandFilter","btuFilter"].forEach(id => document.getElementById(id).addEventListener(id === "searchProduct" ? "input" : "change", render));
    render();
  }

  function initServices() {
    window.location.replace("trabalhos.html#servicos");
  }

  function initContact() {
    const app = document.getElementById("app");
    if (!app) return;
    app.innerHTML = `<div class="two"><div><div class="card"><h2>Envie sua mensagem</h2><form id="contactForm">
      <div class="fg"><div class="fld"><label for="name">Nome</label><input id="name" name="nome" required></div><div class="fld"><label for="phone">Telefone</label><input id="phone" name="telefone" required></div><div class="fld full"><label for="email">E-mail</label><input id="email" name="email" type="email"></div><div class="fld full"><label for="subject">Assunto</label><select id="subject" name="assunto"><option>Orçamento de instalação</option><option>Manutenção ou conserto</option><option>Compra de aparelho</option><option>Outro assunto</option></select></div><div class="fld full"><label for="message">Mensagem</label><textarea id="message" name="mensagem" required></textarea></div></div>
      <button class="btn btn-p" type="submit">Enviar pelo WhatsApp</button></form></div></div>
      <aside><ul class="info"><li><span class="ci b">${ICONS.wa}</span><div><strong>WhatsApp</strong><small><a href="${waLink()}" target="_blank" rel="noopener">${DATA.phoneDisplay}</a></small></div></li><li><span class="ci">${ICONS.pin}</span><div><strong>Localização</strong><small>${DATA.address}<br>${DATA.city}</small></div></li><li><span class="ci m">${ICONS.mail}</span><div><strong>E-mail</strong><small><a href="mailto:${DATA.email}">${DATA.email}</a></small></div></li><li><span class="ci">${ICONS.ig}</span><div><strong>Instagram</strong><small><a href="${DATA.instagram}" target="_blank" rel="noopener">${DATA.instagramDisplay}</a></small></div></li><li><span class="ci m">${ICONS.clock}</span><div><strong>Atendimento</strong><small>${(typeof CFG !== "undefined" && CFG.horario) || "Seg a Sex, 8h às 18h"}</small></div></li></ul></aside></div>`;
    document.getElementById("contactForm").addEventListener("submit", async event => {
      event.preventDefault();
      const contactForm = event.currentTarget;
      const form = new FormData(contactForm);
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const text = `Olá! Sou ${form.get("nome")}.\nTelefone: ${form.get("telefone")}\nAssunto: ${form.get("assunto")}\nMensagem: ${form.get("mensagem")}`;
      let whatsappWindow;
      submitButton.disabled = true;
      try {
        whatsappWindow = window.open("about:blank", "_blank");
        const {error} = await getSupabaseClient().from("mensagens").insert({
          nome: form.get("nome").trim(),
          email: form.get("email").trim() || null,
          telefone: form.get("telefone").trim(),
          assunto: form.get("assunto"),
          mensagem: form.get("mensagem").trim()
        });
        if (error) throw error;
        if (whatsappWindow) {
          whatsappWindow.opener = null;
          whatsappWindow.location.href = waLink(text);
        } else {
          window.location.assign(waLink(text));
        }
        toast("Solicitação registrada. Abrindo o WhatsApp.");
      } catch (error) {
        if (whatsappWindow) whatsappWindow.close();
        console.warn("Não foi possível registrar a solicitação no Supabase:", error);
        toast("Não foi possível registrar sua solicitação. Tente novamente.", true);
      } finally {
        submitButton.disabled = false;
      }
    });
  }

  function initCart() {
    const app = document.getElementById("app");
    if (!app) return;
    const render = () => {
      const cart = getCart();
      if (!cart.length) { app.innerHTML = `<div class="card c"><h2>Sua lista de orçamento está vazia</h2><p class="mut">Escolha um aparelho na loja.</p><div class="acts"><a class="btn btn-p" href="produtos.html">Ver produtos</a></div></div>`; return; }
      app.innerHTML = `<div class="cartgrid"><div id="cartRows">${cart.map(item => `<article class="row" data-id="${item.id}"><div class="pimg"><div class="ph">AR PLUS</div></div><div><h3>${item.name}</h3><p class="mut">Quantidade: ${item.qty || 1}</p></div><div class="qty"><button type="button" data-action="minus" aria-label="Diminuir">−</button><span>${item.qty || 1}</span><button type="button" data-action="plus" aria-label="Aumentar">+</button></div><button class="ib" type="button" data-action="remove" aria-label="Remover">×</button></article>`).join("")}</div><aside class="card sum"><h2>Solicite seu orçamento</h2><p class="mut">A equipe informará os valores após analisar seu pedido.</p><a class="btn btn-p" href="checkout.html">Continuar</a></aside></div>`;
      app.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", () => {
        const row = button.closest(".row"); const id = row.dataset.id; const current = getCart(); const item = current.find(p => p.id === id); if (!item) return;
        if (button.dataset.action === "plus") item.qty++;
        if (button.dataset.action === "minus") { item.qty--; if (item.qty < 1) current.splice(current.indexOf(item), 1); }
        if (button.dataset.action === "remove") current.splice(current.indexOf(item), 1);
        setCart(current); render();
      }));
    };
    render();
  }

  function initCheckout() {
    const app = document.getElementById("app");
    if (!app) return;
    const cart = getCart();
    if (!cart.length) { app.innerHTML = `<div class="card c"><h2>Não há itens no orçamento</h2><a class="btn btn-p" href="produtos.html">Escolher produtos</a></div>`; return; }
    app.innerHTML = `<form id="checkoutForm" class="cartgrid"><div class="card"><h2>Seus dados</h2><div class="fg"><div class="fld"><label>Nome completo</label><input name="nome" required></div><div class="fld"><label>Telefone</label><input name="telefone" required></div><div class="fld full"><label>E-mail</label><input name="email" type="email"></div><div class="fld"><label>CEP</label><input name="cep" required></div><div class="fld"><label>Cidade</label><input name="cidade" required></div><div class="fld full"><label>Endereço</label><input name="endereco" required></div><div class="fld full"><label>Observações</label><textarea name="observacao"></textarea></div></div></div><aside class="card sum"><h2>Itens do orçamento</h2><ul>${cart.map(item => `<li>${item.qty || 1}x ${item.name}</li>`).join("")}</ul><button class="btn btn-p" type="submit">Solicitar orçamento</button></aside></form>`;
    document.getElementById("checkoutForm").addEventListener("submit", async event => {
      event.preventDefault();
      const checkoutForm = event.currentTarget;
      const form = new FormData(checkoutForm);
      const submitButton = checkoutForm.querySelector('button[type="submit"]');
      const lines = cart.map(item => `• ${item.qty || 1}x ${item.name}`).join("\n");
      const text = `Olá! Gostaria de solicitar um orçamento:\n${lines}\n\nNome: ${form.get("nome")}\nTelefone: ${form.get("telefone")}\nEndereço: ${form.get("endereco")}, ${form.get("cidade")} - CEP ${form.get("cep")}\nObservação: ${form.get("observacao") || "Nenhuma"}`;
      const customer = {
        nome: form.get("nome").trim(),
        telefone: form.get("telefone").trim(),
        email: form.get("email").trim() || null
      };
      const address = {
        endereco: form.get("endereco").trim(),
        cidade: form.get("cidade").trim(),
        cep: form.get("cep").trim()
      };
      let whatsappWindow;
      submitButton.disabled = true;
      try {
        whatsappWindow = window.open("about:blank", "_blank");
        const {error} = await getSupabaseClient().from("pedidos").insert({
          itens: cart.map(item => ({
            produto_id: item.id,
            nome: item.name,
            quantidade: Number(item.qty)
          })),
          cliente: customer,
          endereco: address,
          observacao: form.get("observacao").trim() || null
        });
        if (error) throw error;
        setCart([]);
        if (whatsappWindow) {
          whatsappWindow.opener = null;
          whatsappWindow.location.href = waLink(text);
        } else {
          window.location.assign(waLink(text));
        }
        toast("Solicitação registrada. Abrindo o WhatsApp.");
      } catch (error) {
        if (whatsappWindow) whatsappWindow.close();
        console.warn("Não foi possível registrar o pedido no Supabase:", error);
        toast("Não foi possível registrar o pedido. Tente novamente.", true);
      } finally {
        submitButton.disabled = false;
      }
    });
  }

  function initWorks() {
    const app = document.getElementById("app"); if (!app) return;
    const works = DATA.works.filter(hasMedia);
    const gallery = works.length
      ? `<div class="g3 gal">${works.map((work, index) => `<figure data-index="${index}" tabindex="0" role="button" aria-label="Ampliar: ${esc(work.title)}"><div class="pimg">${workMarkup(work)}</div><figcaption>${esc(work.title)}</figcaption></figure>`).join("")}</div>`
      : `<div class="card empty"><h2>As fotos das instalações estão chegando</h2><p class="mut">Enquanto isso, veja nossos trabalhos mais recentes no Instagram.</p><div class="acts"><a class="btn btn-p" href="${DATA.instagram}" target="_blank" rel="noopener">${ICONS.ig}Ver no Instagram</a></div></div>`;
    app.innerHTML = `${gallery}<section class="sec alt" id="servicos"><div class="head"><p class="eyebrow">Serviços</p><h2>Instalação, manutenção e limpeza</h2><p class="lead">Escolha o serviço necessário e peça seu orçamento.</p></div><div class="g4 serv">${DATA.services.map(s => serviceCard(s)).join("")}</div></section><dialog id="mediaDialog"><button class="ib x" type="button" aria-label="Fechar">×</button><div id="dialogMedia"></div></dialog>`;
    const dialog = document.getElementById("mediaDialog");
    const openWork = figure => {
      const work = works[Number(figure.dataset.index)];
      document.getElementById("dialogMedia").innerHTML = work.src && work.kind === "video" ? `<video src="${work.src}" controls autoplay playsinline></video>` : work.src ? `<img src="${work.src}" alt="${work.title}">` : `<div class="pimg"><div class="ph"><h2>${work.title}</h2></div></div>`;
      dialog.showModal();
    };
    app.querySelectorAll("figure").forEach(figure => {
      figure.addEventListener("click", () => openWork(figure));
      figure.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openWork(figure); } });
    });
    dialog.querySelector(".x").addEventListener("click", () => dialog.close());
  }

  async function initReviews() {
    const app = document.getElementById("app"); if (!app) return;
    app.innerHTML = `<div class="two"><div><h2>Avaliações de clientes</h2><div class="g2" id="reviewList"></div></div><div class="card"><h2>Deixe sua avaliação</h2><form id="reviewForm"><div class="fld"><label for="reviewNota">Sua nota (1 a 5)</label><input id="reviewNota" name="nota" type="number" min="1" max="5" step="0.1" value="5" required inputmode="decimal"></div><div class="fld"><label>Comentário</label><textarea name="texto" required minlength="3" maxlength="600"></textarea></div><button class="btn btn-p" type="submit">Enviar avaliação</button></form></div></div>`;
    let savedReviews = [];
    let submittedReviews = [];
    try {
      savedReviews = JSON.parse(localStorage.getItem("arplus_reviews") || "[]");
    } catch (error) {
      console.warn("Não foi possível ler avaliações salvas neste dispositivo:", error);
    }
    const render = () => {
      document.getElementById("reviewList").innerHTML = [...DATA.reviews, ...submittedReviews, ...savedReviews].map(review => `<article class="card"><div class="st">★ ${Number(review.nota).toFixed(1)}</div><p>“${review.texto}”</p><div class="who"><strong>${review.nome}</strong></div></article>`).join("");
    };
    try {
      const {data, error} = await getSupabaseClient().from("avaliacoes").select("nome,nota,texto").eq("aprovada", true).order("criado_em", {ascending:false});
      if (error) throw error;
      submittedReviews = data || [];
    } catch (error) {
      console.warn("Não foi possível carregar avaliações do Supabase:", error);
      toast("Não foi possível carregar as avaliações do servidor.", true);
    }
    render();
    document.getElementById("reviewForm").addEventListener("submit", async event => {
      event.preventDefault();
      const reviewForm = event.currentTarget;
      const submitButton = reviewForm.querySelector('button[type="submit"]');
      const form = new FormData(reviewForm);
      const review = {nome:form.get("nome").trim(), nota:Number(form.get("nota")), texto:form.get("texto").trim()};
      if (!review.nome || review.nome.length > 60 || review.texto.length < 3 || review.texto.length > 600 || !Number.isFinite(review.nota) || review.nota < 1 || review.nota > 5 || Math.round(review.nota * 10) !== review.nota * 10) {
        toast("Preencha seu nome, comentário e uma nota entre 1 e 5 com até uma casa decimal.", true);
        return;
      }
      submitButton.disabled = true;
      try {
        const {error} = await getSupabaseClient().from("avaliacoes").insert({...review, user_id:null, aprovada:true});
        if (error) throw error;
        submittedReviews.unshift(review);
        reviewForm.reset();
        render();
        toast("Avaliação publicada.");
      } catch (error) {
        console.warn("Não foi possível registrar a avaliação no Supabase:", error);
        toast("Não foi possível enviar sua avaliação. Tente novamente.", true);
      } finally {
        submitButton.disabled = false;
      }
    });
  }

  /* ===============================
     Tema e animações
  =============================== */
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("arplus_theme", theme);
    } catch (_) {}
    document.documentElement.style.colorScheme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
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
    try {
      saved = localStorage.getItem("arplus_theme") || "";
    } catch (_) {}
    const preferred = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    applyTheme(saved === "dark" || saved === "light" ? saved : preferred);
  }

  async function loadSupabaseMedia() {
    if (!window.supabase || typeof CFG === "undefined") return;

    try {
      const client = getSupabaseClient();

      const productsResult = await client
        .from("produtos")
        .select("id,nome,marca,btu,tipo,descricao,image_url,ativo,criado_em")
        .eq("ativo", true)
        .order("criado_em", {ascending:false});

      if (!productsResult.error && productsResult.data.length) {
        DATA.products = productsResult.data.map(item => ({
          id: item.id,
          name: item.nome,
          brand: item.marca,
          btu: Number(item.btu || 0),
          type: item.tipo || "",
          image: item.image_url || "",
          description: item.descricao || ""
        }));
      }

      const worksResult = await client
        .from("trabalhos")
        .select("*")
        .eq("ativo", true)
        .order("criado_em", {ascending:false});

      if (!worksResult.error && worksResult.data.length) {
        DATA.works = worksResult.data.map(item => ({
          title: item.titulo,
          kind: item.tipo || "photo",
          src: item.media_url || ""
        }));
      }

      if (page === "home") initHome();
      if (page === "produtos") initProducts();
      if (page === "trabalhos") initWorks();
      reveal();
    } catch (error) {
      console.warn("Não foi possível carregar fotos do Supabase:", error);
    }
  }

  function reveal(root) {
    const items = (root || document).querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) { items.forEach(item => item.classList.add("on")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("on"); observer.unobserve(entry.target); } }), {threshold:.12});
    items.forEach(item => observer.observe(item));
  }

  initTheme();
  header(); footer();

  const initializers = {
    home:initHome, produtos:initProducts, servicos:initServices, contato:initContact,
    carrinho:initCart, checkout:initCheckout, trabalhos:initWorks, avaliacoes:initReviews
  };
  if (initializers[page]) initializers[page]();
  reveal(); updateCartBadge();
  loadSupabaseMedia();
})();