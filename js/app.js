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
  const money = value => new Intl.NumberFormat("pt-BR", {style:"currency", currency:"BRL"}).format(value);
  const page = document.body.dataset.page || "home";
  let supabaseClient;

  function getSupabaseClient() {
    if (!window.supabase || typeof CFG === "undefined") {
      throw new Error("Supabase não está configurado.");
    }
    if (!supabaseClient) supabaseClient = window.supabase.createClient(CFG.url, CFG.key);
    return supabaseClient;
  }

  async function getCouponPercent(code) {
    const {data, error} = await getSupabaseClient().rpc("validar_cupom", {p_codigo:code});
    if (error) throw error;
    if (data === null) return null;
    const percent = Number(data);
    if (!Number.isInteger(percent) || percent < 1 || percent > 100) {
      throw new Error("O Supabase retornou um percentual de cupom inválido.");
    }
    return percent;
  }

  function imageMarkup(src, alt, placeholder) {
    if (src) return `<img src="${src}" alt="${alt || "Imagem"}" loading="lazy">`;
    return `<div class="ph"><strong>${placeholder || "AR PLUS"}</strong></div>`;
  }

  function workMarkup(work) {
    if (work.src && work.kind === "video") {
      return `<video src="${work.src}" muted loop playsinline preload="metadata" aria-label="${work.title}"></video>`;
    }
    if (work.src) return `<img src="${work.src}" alt="${work.title}" loading="lazy">`;
    return `<div class="ph"><strong>AR PLUS</strong></div>`;
  }

  const getCart = () => { try { return JSON.parse(localStorage.getItem("arplus_cart") || "[]"); } catch (_) { return []; } };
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
    fab.textContent = "WA";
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
    else cart.push({id:product.id, name:product.name, price:product.price, qty:1});
    setCart(cart); toast(`${product.name} foi adicionado ao carrinho.`);
  }

  function productCard(product) {
    return `<article class="card pc rv">
      <div class="pimg">${imageMarkup(product.image, product.name, product.brand)}</div>
      <h3>${product.name}</h3><p class="mut">${product.description}</p>
      <div class="price">${money(product.price)}</div>
      <div class="acts"><button class="btn btn-p sm add-cart" type="button" data-id="${product.id}">Adicionar ao carrinho</button></div>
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
    if (serv) serv.innerHTML = DATA.services.map(service => `<article class="card rv"><span class="ci b">${service.icon}</span><h3>${service.title}</h3><p class="mut">${service.text}</p><a class="btn btn-p sm" href="contato.html">Solicitar orçamento</a></article>`).join("");

    const rev = document.getElementById("rev");
    if (rev) rev.innerHTML = DATA.reviews.map(review => `<article class="card rv"><div class="st">${"★".repeat(review.nota)}</div><p>“${review.texto}”</p><div class="who"><strong>${review.nome}</strong></div></article>`).join("");

    const trab = document.getElementById("trab");
    if (trab) trab.innerHTML = DATA.works.map(work => `<figure class="rv"><div class="pimg">${workMarkup(work)}</div><figcaption>${work.title}</figcaption></figure>`).join("");
  }

  function initProducts() {
    const app = document.getElementById("app");
    if (!app) return;
    app.innerHTML = `<div class="bar"><input id="searchProduct" type="search" placeholder="Buscar produto ou serviço..." aria-label="Buscar produtos"><select id="brandFilter" aria-label="Filtrar por marca"><option value="">Todas as marcas</option><option>Fujitsu</option><option>Samsung</option><option>LG</option></select><select id="btuFilter" aria-label="Filtrar por capacidade"><option value="">Todas as capacidades</option><option value="9000">Até 9.000 BTUs</option><option value="12000">12.000 BTUs</option><option value="18000">18.000 BTUs</option><option value="24000">24.000 BTUs ou mais</option></select></div><div class="g3" id="productGrid"></div><section class="sec" id="servicos"><div class="head"><p class="eyebrow">Serviços</p><h2>Instalação, manutenção e limpeza</h2><p class="lead">Escolha o serviço necessário e peça seu orçamento.</p></div><div class="g3">${DATA.services.map(service => `<article class="card rv"><span class="ci b">${service.icon}</span><h3>${service.title}</h3><p class="mut">${service.text}</p><a class="btn btn-p sm" href="contato.html">Pedir orçamento</a></article>`).join("")}</div></section>`;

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
    render();
  }

  function initServices() {
    window.location.replace("produtos.html#servicos");
  }

  function initContact() {
    const app = document.getElementById("app");
    if (!app) return;
    app.innerHTML = `<div class="two"><div><div class="card"><h2>Envie sua mensagem</h2><form id="contactForm">
      <div class="fg"><div class="fld"><label for="name">Nome</label><input id="name" name="nome" required></div><div class="fld"><label for="phone">Telefone</label><input id="phone" name="telefone" required></div><div class="fld full"><label for="email">E-mail</label><input id="email" name="email" type="email"></div><div class="fld full"><label for="subject">Assunto</label><select id="subject" name="assunto"><option>Orçamento de instalação</option><option>Manutenção ou conserto</option><option>Compra de aparelho</option><option>Outro assunto</option></select></div><div class="fld full"><label for="message">Mensagem</label><textarea id="message" name="mensagem" required></textarea></div></div>
      <button class="btn btn-p" type="submit">Enviar pelo WhatsApp</button></form></div></div>
      <aside><ul class="info"><li><span class="ci b">●</span><div><strong>WhatsApp</strong><small><a href="${waLink()}" target="_blank" rel="noopener">${DATA.phoneDisplay}</a></small></div></li><li><span class="ci">⌖</span><div><strong>Localização</strong><small>${DATA.address}<br>${DATA.city}</small></div></li><li><span class="ci m">✉</span><div><strong>E-mail</strong><small><a href="mailto:${DATA.email}">${DATA.email}</a></small></div></li><li><span class="ci">IG</span><div><strong>Instagram</strong><small><a href="${DATA.instagram}" target="_blank" rel="noopener">${DATA.instagramDisplay}</a></small></div></li><li><span class="ci m">◷</span><div><strong>Atendimento</strong><small>Seg a Sex, 8h às 18h</small></div></li></ul></aside></div>`;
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
      if (!cart.length) { app.innerHTML = `<div class="card c"><h2>Seu carrinho está vazio</h2><p class="mut">Escolha um aparelho na loja.</p><div class="acts"><a class="btn btn-p" href="produtos.html">Ver produtos</a></div></div>`; return; }
      const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      app.innerHTML = `<div class="cartgrid"><div id="cartRows">${cart.map(item => `<article class="row" data-id="${item.id}"><div class="pimg"><div class="ph">AR PLUS</div></div><div><h3>${item.name}</h3><p class="mut">${money(item.price)}</p></div><strong>${money(item.price * item.qty)}</strong><div class="qty"><button type="button" data-action="minus" aria-label="Diminuir">−</button><span>${item.qty}</span><button type="button" data-action="plus" aria-label="Aumentar">+</button></div><button class="ib" type="button" data-action="remove" aria-label="Remover">×</button></article>`).join("")}</div><aside class="card sum"><h2>Resumo</h2><dl><dt>Subtotal</dt><dd>${money(subtotal)}</dd></dl><div class="tot"><span>Total</span> <span>${money(subtotal)}</span></div><div class="cup"><input id="coupon" placeholder="Cupom"><button class="btn btn-o sm" id="applyCoupon" type="button">Aplicar</button></div><a class="btn btn-p" href="checkout.html">Finalizar pedido</a></aside></div>`;
      document.getElementById("coupon").value = localStorage.getItem("arplus_coupon") || "";
      app.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", () => {
        const row = button.closest(".row"); const id = row.dataset.id; const current = getCart(); const item = current.find(p => p.id === id); if (!item) return;
        if (button.dataset.action === "plus") item.qty++;
        if (button.dataset.action === "minus") { item.qty--; if (item.qty < 1) current.splice(current.indexOf(item), 1); }
        if (button.dataset.action === "remove") current.splice(current.indexOf(item), 1);
        setCart(current); render();
      }));
      document.getElementById("applyCoupon").addEventListener("click", async event => {
        const code = document.getElementById("coupon").value.trim().toUpperCase();
        if (!code) {
          localStorage.removeItem("arplus_coupon");
          toast("Informe um cupom.", true);
          return;
        }
        localStorage.removeItem("arplus_coupon");
        const button = event.currentTarget;
        button.disabled = true;
        try {
          const percent = await getCouponPercent(code);
          if (percent === null) { toast("Cupom inválido ou inativo.", true); return; }
          localStorage.setItem("arplus_coupon", code);
          toast(`Cupom aplicado: ${percent}% de desconto!`);
        } catch (error) {
          console.warn("Não foi possível validar o cupom no Supabase:", error);
          toast("Não foi possível validar o cupom. Tente novamente.", true);
        } finally {
          button.disabled = false;
        }
      });
    };
    render();
  }

  async function initCheckout() {
    const app = document.getElementById("app");
    if (!app) return;
    const cart = getCart();
    if (!cart.length) { app.innerHTML = `<div class="card c"><h2>Não há itens no pedido</h2><a class="btn btn-p" href="produtos.html">Escolher produtos</a></div>`; return; }
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    let couponPercent = 0;
    const couponCode = localStorage.getItem("arplus_coupon");
    if (couponCode) {
      try {
        couponPercent = await getCouponPercent(couponCode) || 0;
        if (!couponPercent) {
          localStorage.removeItem("arplus_coupon");
          toast("O cupom não existe ou está inativo.", true);
        }
      } catch (error) {
        console.warn("Não foi possível validar o cupom no Supabase:", error);
        localStorage.removeItem("arplus_coupon");
        toast("Não foi possível validar o cupom. O pedido seguirá sem desconto.", true);
      }
    }
    const discount = subtotal * couponPercent / 100;
    app.innerHTML = `<form id="checkoutForm" class="cartgrid"><div class="card"><h2>Dados do cliente</h2><div class="fg"><div class="fld"><label>Nome completo</label><input name="nome" required></div><div class="fld"><label>Telefone</label><input name="telefone" required></div><div class="fld full"><label>E-mail</label><input name="email" type="email"></div><div class="fld"><label>CEP</label><input name="cep" required></div><div class="fld"><label>Cidade</label><input name="cidade" required></div><div class="fld full"><label>Endereço</label><input name="endereco" required></div><div class="fld full"><label>Observações</label><textarea name="observacao"></textarea></div></div><h3>Pagamento</h3><div class="pay"><label><input type="radio" name="pagamento" value="Pix" checked> Pix</label><label><input type="radio" name="pagamento" value="Cartão"> Cartão</label><label><input type="radio" name="pagamento" value="Dinheiro"> Dinheiro</label></div></div><aside class="card sum"><h2>Resumo</h2><dl><dt>Subtotal</dt><dd>${money(subtotal)}</dd></dl>${discount ? `<dl><dt>Desconto (${couponPercent}%)</dt><dd>−${money(discount)}</dd></dl>` : ""}<div class="tot"><span>Total</span><span>${money(subtotal-discount)}</span></div><button class="btn btn-p" type="submit">Confirmar pedido</button></aside></form>`;
    document.getElementById("checkoutForm").addEventListener("submit", async event => {
      event.preventDefault();
      const checkoutForm = event.currentTarget;
      const form = new FormData(checkoutForm);
      const submitButton = checkoutForm.querySelector('button[type="submit"]');
      const lines = cart.map(item => `• ${item.qty}x ${item.name} — ${money(item.price * item.qty)}`).join("\n");
      const text = `Olá! Gostaria de confirmar um pedido:\n${lines}\n\nNome: ${form.get("nome")}\nTelefone: ${form.get("telefone")}\nEndereço: ${form.get("endereco")}, ${form.get("cidade")} - CEP ${form.get("cep")}\nPagamento: ${form.get("pagamento")}\nTotal: ${money(subtotal-discount)}\nObservação: ${form.get("observacao") || "Nenhuma"}`;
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
            preco: Number(item.price),
            quantidade: Number(item.qty)
          })),
          subtotal,
          desconto: discount,
          total: subtotal - discount,
          cupom: couponCode || null,
          pagamento: form.get("pagamento"),
          cliente: customer,
          endereco: address,
          observacao: form.get("observacao").trim() || null
        });
        if (error) throw error;
        setCart([]);
        localStorage.removeItem("arplus_coupon");
        if (whatsappWindow) {
          whatsappWindow.opener = null;
          whatsappWindow.location.href = waLink(text);
        } else {
          window.location.assign(waLink(text));
        }
        toast("Pedido registrado. Abrindo o WhatsApp.");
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
    app.innerHTML = `<div class="g3 gal">${DATA.works.map((work, index) => `<figure data-index="${index}"><div class="pimg">${workMarkup(work)}</div><figcaption>${work.title}</figcaption></figure>`).join("")}</div><dialog id="mediaDialog"><button class="ib x" type="button" aria-label="Fechar">×</button><div id="dialogMedia"></div></dialog>`;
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
    app.innerHTML = `<div class="two"><div><h2>Avaliações de clientes</h2><div class="g2" id="reviewList"></div></div><div class="card"><h2>Deixe sua avaliação</h2><form id="reviewForm"><div class="fld"><label>Seu nome</label><input name="nome" required maxlength="60"></div><div class="stars" aria-label="Nota"><input type="radio" id="s5" name="nota" value="5" checked><label for="s5">★</label><input type="radio" id="s4" name="nota" value="4"><label for="s4">★</label><input type="radio" id="s3" name="nota" value="3"><label for="s3">★</label><input type="radio" id="s2" name="nota" value="2"><label for="s2">★</label><input type="radio" id="s1" name="nota" value="1"><label for="s1">★</label></div><div class="fld"><label>Comentário</label><textarea name="texto" required minlength="3" maxlength="600"></textarea></div><button class="btn btn-p" type="submit">Enviar avaliação</button></form></div></div>`;
    let savedReviews = [];
    let submittedReviews = [];
    try {
      savedReviews = JSON.parse(localStorage.getItem("arplus_reviews") || "[]");
    } catch (error) {
      console.warn("Não foi possível ler avaliações salvas neste dispositivo:", error);
    }
    const render = () => {
      document.getElementById("reviewList").innerHTML = [...DATA.reviews, ...submittedReviews, ...savedReviews].map(review => `<article class="card"><div class="st">${"★".repeat(Number(review.nota))}</div><p>“${review.texto}”</p><div class="who"><strong>${review.nome}</strong></div></article>`).join("");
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
      if (!review.nome || review.nome.length > 60 || review.texto.length < 3 || review.texto.length > 600 || !Number.isInteger(review.nota) || review.nota < 1 || review.nota > 5) {
        toast("Preencha seu nome, comentário e uma nota válida.", true);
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
    localStorage.setItem("arplus_theme", theme);
    const button = document.getElementById("themeToggle");
    if (button) {
      const dark = theme === "dark";
      button.textContent = dark ? "☀" : "☾";
      button.setAttribute("aria-label", dark ? "Ativar modo claro" : "Ativar modo escuro");
      button.setAttribute("title", dark ? "Modo claro" : "Modo escuro");
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("arplus_theme");
    applyTheme(saved === "dark" ? "dark" : "light");
  }

  async function loadSupabaseMedia() {
    if (!window.supabase || typeof CFG === "undefined") return;

    try {
      const client = getSupabaseClient();

      const productsResult = await client
        .from("produtos")
        .select("*")
        .eq("ativo", true)
        .order("criado_em", {ascending:false});

      if (!productsResult.error && productsResult.data.length) {
        DATA.products = productsResult.data.map(item => ({
          id: item.id,
          name: item.nome,
          brand: item.marca,
          btu: Number(item.btu || 0),
          price: Number(item.preco || 0),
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
