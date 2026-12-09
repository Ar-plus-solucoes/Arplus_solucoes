/* Ar Plus - código compartilhado das páginas */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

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
  const HOURS = typeof CFG !== "undefined" && CFG.horario ? CFG.horario : "Seg a Sex, 8h às 18h";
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
    return `<div class="ph"><strong>${placeholder || "AR PLUS"}</strong></div>`;
  }

  function iconMarkup(name) {
    const icons = {
      cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.5 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 7H5.7"/>',
      moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
      menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
      whatsapp: '<path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20l1.3-5.3A8.4 8.4 0 1 1 21 11.5Z"/><path d="M8.3 8.2c.2-.5.5-.5.8-.5h.4c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.3.4-.1.7.4.8 1 1.5 1.8 2 .3.2.5.2.7-.1l.7-.8c.2-.2.4-.3.7-.2l1.6.8c.3.1.5.3.5.5 0 .3-.1 1.2-.7 1.7-.6.5-1.4.7-2.3.4-1-.3-2.3-.9-3.7-2.2-1.5-1.4-2.4-3-2.7-4-.3-.9 0-1.5.2-1.8Z"/>',
      instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
      sparkles: '<path d="m12 3-1.2 3.2a3 3 0 0 1-1.8 1.8L6 9l3.2 1.2a3 3 0 0 1 1.8 1.8L12 15l1.2-3.2a3 3 0 0 1 1.8-1.8L18 9l-3.2-1.2a3 3 0 0 1-1.8-1.8Z"/><path d="M5 3v4M3 5h4M19 16v4M17 18h4"/>',
      refresh: '<path d="M20 11a8.1 8.1 0 0 0-15.5-2M4 4v5h5M4 13a8.1 8.1 0 0 0 15.5 2M20 20v-5h-5"/>',
      wrench: '<path d="M14.7 6.3a4 4 0 0 0-5-5L12 3.6 9.6 6 7.3 3.7a4 4 0 0 0 5 5L3.6 17.4a2.1 2.1 0 0 0 3 3l8.7-8.7a4 4 0 0 0 5-5l-2.3 2.3-2.4-2.4Z"/>',
      droplets: '<path d="M12 2.7 8.4 7.4A5 5 0 1 0 15.6 7.4Z"/><path d="M19 14.5c-1.4 1.8-2.1 3-2.1 4a2.1 2.1 0 1 0 4.2 0c0-1-.7-2.2-2.1-4Z"/>',
      map: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.7 2.6a2 2 0 0 1-.4 2.1L8.1 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.8.4 1.7.6 2.6.7a2 2 0 0 1 1.9 2.2Z"/>',
      grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
      check: '<path d="m5 12 4 4L19 6"/>'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.sparkles}</svg>`;
  }

  function hydrateIcons() {
    const cart = document.querySelector('.ib[href="carrinho.html"]');
    if (cart) {
      const badge = cart.querySelector(".bdg");
      cart.innerHTML = iconMarkup("cart");
      if (badge) cart.appendChild(badge);
    }
    const theme = document.getElementById("themeToggle");
    if (theme) theme.innerHTML = iconMarkup(document.documentElement.dataset.theme === "dark" ? "sun" : "moon");
    const burger = document.querySelector(".burger");
    if (burger) burger.innerHTML = iconMarkup("menu");
    document.querySelectorAll('.soc a[aria-label="WhatsApp"]').forEach(link => { link.innerHTML = iconMarkup("whatsapp"); });
    document.querySelectorAll('.soc a[aria-label="Instagram"]').forEach(link => { link.innerHTML = iconMarkup("instagram"); });
    document.querySelectorAll("[data-icon]").forEach(element => { element.innerHTML = iconMarkup(element.dataset.icon); });
  }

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

  function formatReviewDate(iso) {
    const date = new Date(iso);
    return isNaN(date) ? "" : date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  }

  /* ===============================
     Layout compartilhado
  =============================== */
  function header() {
    const nav = document.querySelector(".nav");
    const burger = document.querySelector(".burger");
    const themeToggle = document.getElementById("themeToggle");
    hydrateIcons();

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
    const grid = document.querySelector("footer .g4");
    if (grid && !document.getElementById("footerHours")) {
      const hours = document.createElement("div");
      hours.id = "footerHours";
      hours.innerHTML = `<h4>Atendimento</h4><ul><li>${HOURS}</li><li><a href="https://www.google.com/maps/search/?api=1&query=Rua%20Jos%C3%A9%20Zacarias%2C%20100%20Cosm%C3%B3polis%2FSP" target="_blank" rel="noopener">Como chegar →</a></li></ul>`;
      grid.appendChild(hours);
    }
    if (document.querySelector(".fab")) return;
    const fab = document.createElement("a");
    fab.className = "fab";
    fab.href = waLink("Olá! Vim pelo site da Ar Plus.");
    fab.target = "_blank";
    fab.rel = "noopener";
    fab.setAttribute("aria-label", "Conversar no WhatsApp");
    fab.innerHTML = iconMarkup("whatsapp");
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
    const roomArea = product.area || (product.btu <= 9000 ? 12 : product.btu <= 12000 ? 18 : product.btu <= 18000 ? 25 : product.btu <= 24000 ? 35 : 45);
    return `<article class="card pc rv">
      <div class="pimg">${imageMarkup(product.image, product.name, product.brand)}</div>
      <h3>${product.name}</h3><p class="mut">${product.description}</p>
      <div class="tags"><span>${Number(product.btu).toLocaleString("pt-BR")} BTUs</span><span>${product.type || "Inverter"}</span><span>até ${roomArea} m²</span></div>
      <div class="acts"><button class="text-link add-cart" type="button" data-id="${product.id}">Adicionar ao orçamento →</button></div>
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
  function initHome() {
    const dest = document.getElementById("dest");
    if (dest) { dest.innerHTML = DATA.products.slice(0,3).map(productCard).join(""); bindCartButtons(dest); }

    const serv = document.getElementById("serv");
    if (serv) serv.innerHTML = DATA.services.map(service => `<article class="card rv"><span class="ci b">${iconMarkup(service.icon)}</span><h3>${service.title}</h3><p class="mut">${service.text}</p><a class="text-link" href="contato.html">Pedir orçamento →</a></article>`).join("");

    const rev = document.getElementById("rev");
    if (rev) rev.innerHTML = DATA.reviews.map(review => {
      const initials = review.nome.trim().split(/\s+/).map(part => part[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
      const date = formatReviewDate(review.criado_em);
      return `<article class="card rv"><div class="st">★ ${Number(review.nota).toFixed(1)}</div><p>“${review.texto}”</p><div class="review-person"><span class="review-avatar">${initials}</span><div><strong>${review.nome}</strong>${date ? `<small>${date}</small>` : ""}</div></div><a class="text-link" href="https://www.google.com/maps/search/?api=1&query=Ar%20Plus%20Solu%C3%A7%C3%B5es%20em%20Ar%20Condicionado%20Cosm%C3%B3polis" target="_blank" rel="noopener">Ver no Google →</a></article>`;
    }).join("");

    const trab = document.getElementById("trab");
    if (trab) trab.innerHTML = DATA.works.map(work => `<figure class="rv"><div class="pimg">${workMarkup(work)}</div><figcaption>${work.title}</figcaption></figure>`).join("");
  }

  function initProducts() {
    const app = document.getElementById("app");
    if (!app) return;
    app.innerHTML = `<div class="bar"><input id="searchProduct" type="search" placeholder="Buscar produtos..." aria-label="Buscar produtos"><select id="brandFilter" aria-label="Filtrar por marca"><option value="">Todas as marcas</option><option>Fujitsu</option><option>Samsung</option><option>LG</option></select><select id="btuFilter" aria-label="Filtrar por capacidade"><option value="">Todas as capacidades</option><option value="9000">Até 9.000 BTUs</option><option value="12000">12.000 BTUs</option><option value="18000">18.000 BTUs</option><option value="24000">24.000 BTUs ou mais</option></select></div><section class="calculator"><div><p class="eyebrow">Calculadora rápida</p><h2>Quantos BTUs seu ambiente precisa?</h2><p class="mut">Informe a área aproximada. Esta estimativa considera 600 BTUs por m².</p></div><form id="btuCalculator"><label for="roomArea">Área do ambiente (m²)</label><div class="calc-row"><input id="roomArea" name="area" type="number" min="1" max="100" required inputmode="decimal"><button class="btn btn-p" type="submit">Calcular</button></div><output id="btuResult" aria-live="polite"></output></form></section><div class="g3" id="productGrid"></div>`;

    const grid = document.getElementById("productGrid");
    const render = () => {
      const search = document.getElementById("searchProduct").value.toLowerCase();
      const brand = document.getElementById("brandFilter").value;
      const btu = document.getElementById("btuFilter").value;
      const items = DATA.products.filter(p => (!brand || p.brand === brand) && (!search || p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search)) && (!btu || p.btu >= Number(btu)));
      grid.innerHTML = items.length ? items.map(productCard).join("") : `<div class="card"><h3>Nenhum aparelho encontrado</h3><p class="mut">Tente alterar os filtros.</p></div>`;
      bindCartButtons(grid); reveal(grid);
    };
    ["searchProduct","brandFilter","btuFilter"].forEach(id => document.getElementById(id).addEventListener(id === "searchProduct" ? "input" : "change", render));
    document.getElementById("btuCalculator").addEventListener("submit", event => {
      event.preventDefault();
      const area = Number(new FormData(event.currentTarget).get("area"));
      const output = document.getElementById("btuResult");
      if (!Number.isFinite(area) || area < 1) {
        output.textContent = "Informe uma área válida.";
        return;
      }
      const estimated = Math.ceil(area * 600 / 1000) * 1000;
      const capacities = [9000, 12000, 18000, 24000, 30000];
      const recommended = capacities.find(value => value >= estimated);
      output.textContent = recommended
        ? `Estimativa: ${estimated.toLocaleString("pt-BR")} BTUs. Recomendação: ${recommended.toLocaleString("pt-BR")} BTUs.`
        : `Estimativa acima de 30.000 BTUs. Consulte-nos para um projeto adequado.`;
    });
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
      <aside><ul class="info"><li><span class="ci b">${iconMarkup("whatsapp")}</span><div><strong>WhatsApp</strong><small><a href="${waLink()}" target="_blank" rel="noopener">${DATA.phoneDisplay}</a></small></div></li><li><span class="ci">${iconMarkup("map")}</span><div><strong>Localização</strong><small>${DATA.address}<br>${DATA.city}</small></div></li><li><span class="ci m">${iconMarkup("mail")}</span><div><strong>E-mail</strong><small><a href="mailto:${DATA.email}">${DATA.email}</a></small></div></li><li><span class="ci">${iconMarkup("instagram")}</span><div><strong>Instagram</strong><small><a href="${DATA.instagram}" target="_blank" rel="noopener">${DATA.instagramDisplay}</a></small></div></li><li><span class="ci m">${iconMarkup("clock")}</span><div><strong>Atendimento</strong><small>${HOURS}</small></div></li></ul></aside></div>`;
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
    app.innerHTML = `<div class="g3 gal">${DATA.works.map((work, index) => `<figure data-index="${index}"><div class="pimg">${workMarkup(work)}</div><figcaption>${work.title}</figcaption></figure>`).join("")}</div><section class="sec alt" id="servicos"><div class="head"><p class="eyebrow">Serviços</p><h2>Instalação, manutenção e limpeza</h2><p class="lead">Escolha o serviço necessário e peça seu orçamento.</p></div><div class="g3">${DATA.services.map(service => `<article class="card rv"><span class="ci b">${iconMarkup(service.icon)}</span><h3>${service.title}</h3><p class="mut">${service.text}</p><a class="text-link" href="contato.html">Pedir orçamento →</a></article>`).join("")}</div></section><dialog id="mediaDialog"><button class="ib x" type="button" aria-label="Fechar">×</button><div id="dialogMedia"></div></dialog>`;
    const dialog = document.getElementById("mediaDialog");
    app.querySelectorAll("figure").forEach(figure => figure.addEventListener("click", () => {
      const work = DATA.works[Number(figure.dataset.index)];
      document.getElementById("dialogMedia").innerHTML = work.src && work.kind === "video" ? `<video src="${work.src}" controls autoplay playsinline></video>` : work.src ? `<img src="${work.src}" alt="${work.title}">` : `<div class="pimg"><div class="ph"><h2>${work.title}</h2></div></div>`;
      dialog.showModal();
    }));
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
      button.innerHTML = iconMarkup(dark ? "sun" : "moon");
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
