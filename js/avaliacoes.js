/* Avaliacoes - carrossel e formulario */
(function () {
  "use strict";

  const palco = document.getElementById("rvPalco");
  const pontos = document.getElementById("rvPontos");
  const form = document.getElementById("rvForm");
  const status = document.getElementById("rvStatus");
  const textoCampo = document.getElementById("rvTexto");
  const contador = document.getElementById("rvContador");
  const carrossel = document.querySelector(".rv-carrossel");

  if (!palco || !pontos || !form || !status || !textoCampo || !contador || !carrossel) return;

  const INTERVALO = 10000;
  const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let avaliacoes = [];
  let atual = 0;
  let timer = null;
  let cliente = null;

  function supa() {
    if (!window.supabase || typeof CFG === "undefined") throw new Error("Supabase nao configurado.");
    if (!cliente) cliente = window.supabase.createClient(CFG.url, CFG.key);
    return cliente;
  }

  function esc(txt) {
    return String(txt ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function iniciais(nome) {
    const partes = String(nome || "?").trim().split(/\s+/);
    return ((partes[0]?.[0] || "") + (partes.length > 1 ? partes[partes.length - 1][0] : "")).toUpperCase();
  }

  function formatarData(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  }

  function cardHTML(r, i) {
    const nota = Math.min(5, Math.max(1, Number(r.nota) || 5));
    const data = formatarData(r.criado_em);
    return `<article class="rv-card" data-i="${i}" aria-roledescription="slide" aria-label="Avaliação ${i + 1} de ${avaliacoes.length}">
      <span class="rv-aspas" aria-hidden="true">“</span>
      <div class="rv-nota" aria-label="Nota ${nota} de 5">★ ${nota.toFixed(1)}</div>
      <p class="rv-texto">“${esc(r.texto)}”</p>
      <div class="rv-pessoa">
        <span class="rv-avatar" aria-hidden="true">${esc(iniciais(r.nome))}</span>
        <span><span class="rv-nome">${esc(r.nome)}</span>${data ? `<span class="rv-data">${data}</span>` : ""}</span>
      </div>
      <a class="rv-google" href="https://www.google.com/maps/search/?api=1&query=Ar%20Plus%20Solu%C3%A7%C3%B5es%20em%20Ar%20Condicionado%20Cosm%C3%B3polis" target="_blank" rel="noopener">Ver no Google →</a>
    </article>`;
  }

  function renderizar() {
    if (!avaliacoes.length) {
      palco.innerHTML = '<p class="rv-vazio">Ainda não há avaliações. Seja o primeiro!</p>';
      pontos.innerHTML = "";
      return;
    }
    palco.innerHTML = avaliacoes.map(cardHTML).join("");
    pontos.innerHTML = avaliacoes.map((_, i) => `<button class="rv-ponto" type="button" data-i="${i}" aria-label="Ir para avaliação ${i + 1}"></button>`).join("");
    posicionar();
  }

  function posicionar() {
    const n = avaliacoes.length;
    palco.querySelectorAll(".rv-card").forEach(card => {
      const d = (Number(card.dataset.i) - atual + n) % n;
      let pos;
      if (d === 0) pos = "centro";
      else if (d === 1) pos = "dir";
      else if (d === n - 1) pos = "esq";
      else pos = d < n / 2 ? "fora-dir" : "fora-esq";
      card.dataset.pos = pos;
      card.setAttribute("aria-hidden", pos === "centro" ? "false" : "true");
    });
    pontos.querySelectorAll(".rv-ponto").forEach((p, i) => p.setAttribute("aria-current", i === atual ? "true" : "false"));
  }

  function ir(i) {
    const n = avaliacoes.length;
    if (!n) return;
    atual = (i + n) % n;
    posicionar();
  }

  function iniciarAuto() {
    pararAuto();
    if (reduzMovimento || avaliacoes.length < 2) return;
    timer = setInterval(() => ir(atual + 1), INTERVALO);
  }

  function pararAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  document.getElementById("rvAnt").addEventListener("click", () => { ir(atual - 1); iniciarAuto(); });
  document.getElementById("rvProx").addEventListener("click", () => { ir(atual + 1); iniciarAuto(); });
  pontos.addEventListener("click", e => {
    const b = e.target.closest(".rv-ponto");
    if (b) { ir(Number(b.dataset.i)); iniciarAuto(); }
  });

  palco.addEventListener("click", e => {
    const c = e.target.closest(".rv-card");
    if (c && c.dataset.pos !== "centro") { ir(Number(c.dataset.i)); iniciarAuto(); }
  });

  carrossel.addEventListener("mouseenter", pararAuto);
  carrossel.addEventListener("mouseleave", iniciarAuto);
  carrossel.addEventListener("focusin", pararAuto);
  carrossel.addEventListener("focusout", iniciarAuto);

  let toqueX = null;
  palco.addEventListener("touchstart", e => { toqueX = e.touches[0].clientX; pararAuto(); }, { passive: true });
  palco.addEventListener("touchend", e => {
    if (toqueX === null) return;
    const dx = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(dx) > 40) ir(atual + (dx < 0 ? 1 : -1));
    toqueX = null;
    iniciarAuto();
  });

  carrossel.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") ir(atual - 1);
    if (e.key === "ArrowRight") ir(atual + 1);
  });

  textoCampo.addEventListener("input", () => { contador.textContent = `${textoCampo.value.length}/600`; });

  async function carregar() {
    const fixas = (window.ARPLUS_DATA && window.ARPLUS_DATA.reviews) || [];
    let doBanco = [];
    try {
      const { data, error } = await supa().from("avaliacoes").select("nome,nota,texto,criado_em").eq("aprovada", true).order("criado_em", { ascending: false });
      if (error) throw error;
      doBanco = data || [];
    } catch (err) {
      console.warn("Nao foi possivel carregar avaliacoes do Supabase:", err);
    }
    avaliacoes = [...doBanco, ...fixas];
    atual = 0;
    renderizar();
    iniciarAuto();
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const botao = form.querySelector(".rv-enviar");
    const dados = new FormData(form);
    const r = {
      nome: String(dados.get("nome") || "").trim(),
      nota: Number(dados.get("nota")),
      texto: String(dados.get("texto") || "").trim()
    };

    status.className = "rv-status";
    if (!r.nome || r.nome.length > 60 || r.texto.length < 3 || r.texto.length > 600 || !Number.isFinite(r.nota) || r.nota < 1 || r.nota > 5 || Math.round(r.nota * 10) !== r.nota * 10) {
      status.textContent = "Preencha seu nome, uma nota entre 1 e 5 (com até uma casa decimal) e um comentário (mínimo 3 letras).";
      status.classList.add("erro");
      return;
    }

    botao.disabled = true;
    status.textContent = "Enviando...";
    try {
      const { error } = await supa().from("avaliacoes").insert({ ...r, user_id: null, aprovada: true });
      if (error) throw error;
      avaliacoes.unshift({ ...r, criado_em: new Date().toISOString() });
      atual = 0;
      renderizar();
      iniciarAuto();
      form.reset();
      contador.textContent = "0/600";
      status.textContent = "Obrigado! Sua avaliação foi publicada.";
      status.classList.add("ok");
      carrossel.scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth", block: "center" });
    } catch (err) {
      console.warn("Erro ao enviar avaliação:", err);
      status.textContent = "Não foi possível enviar agora. Tente novamente.";
      status.classList.add("erro");
    } finally {
      botao.disabled = false;
    }
  });

  carregar();
})();
