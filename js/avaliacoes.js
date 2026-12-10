/* Avaliacoes - lista e formulario */
(function () {
  "use strict";

  const palco = document.getElementById("rvPalco");
  const form = document.getElementById("rvForm");
  const status = document.getElementById("rvStatus");
  const textoCampo = document.getElementById("rvTexto");
  const contador = document.getElementById("rvContador");
  const notaCampo = document.getElementById("rvNota");
  const notaValor = document.getElementById("rvNotaValor");

  if (!palco || !form || !status || !textoCampo || !contador || !notaCampo || !notaValor) return;

  let avaliacoes = [];
  let cliente = null;
  const abertoEm = Date.now();
  palco.innerHTML = '<p class="rv-vazio"><span class="spin" aria-hidden="true"></span>Carregando avaliações...</p>';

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

  function formatarNota(nota) {
    return Number(nota).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }

  function atualizarNota() {
    const nota = Number(notaCampo.value);
    const texto = `${formatarNota(nota)} de 5`;
    notaValor.textContent = texto;
    notaCampo.setAttribute("aria-valuetext", texto);
  }

  function cardHTML(r, i) {
    const nota = Math.min(5, Math.max(1, Number(r.nota) || 5));
    const data = formatarData(r.criado_em);
    return `<article class="rv-card" aria-label="Avaliação ${i + 1} de ${avaliacoes.length}">
      <span class="rv-aspas" aria-hidden="true">“</span>
      <div class="rv-nota" role="img" aria-label="Nota ${formatarNota(nota)} de 5"><span class="rv-estrela" aria-hidden="true">★</span><span class="rv-nota-num">${formatarNota(nota)} de 5</span></div>
      <p class="rv-texto">“${esc(r.texto)}”</p>
      <div class="rv-pessoa">
        <span class="rv-avatar" aria-hidden="true">${esc(iniciais(r.nome))}</span>
        <span><span class="rv-nome">${esc(r.nome)}</span>${data ? `<span class="rv-data">${data}</span>` : ""}</span>
      </div>
    </article>`;
  }

  function renderizar() {
    if (!avaliacoes.length) {
      palco.innerHTML = '<p class="rv-vazio">Ainda não há avaliações. Seja o primeiro!</p>';
      return;
    }
    palco.innerHTML = avaliacoes.map(cardHTML).join("");
  }

  textoCampo.addEventListener("input", () => { contador.textContent = `${textoCampo.value.length}/600`; });
  notaCampo.addEventListener("input", atualizarNota);
  atualizarNota();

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
    renderizar();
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

    /* Proteção contra spam */
    if (dados.get("site")) return;
    if (Date.now() - abertoEm < 4000) {
      status.textContent = "Aguarde alguns segundos e tente de novo.";
      status.classList.add("erro");
      return;
    }
    if (/(https?:\/\/|www\.|\.com\b)/i.test(r.texto)) {
      status.textContent = "Por segurança, o comentário não pode ter links.";
      status.classList.add("erro");
      return;
    }

    if (!r.nome || r.nome.length > 60 || r.texto.length < 3 || r.texto.length > 600 || !Number.isFinite(r.nota) || r.nota < 1 || r.nota > 5 || !Number.isInteger(r.nota * 10)) {
      status.textContent = "Preencha seu nome, escolha uma nota de 1 a 5 e escreva um comentário com pelo menos 3 letras.";
      status.classList.add("erro");
      return;
    }

    botao.disabled = true;
    botao.setAttribute("aria-busy", "true");
    status.textContent = "Enviando...";
    try {
      const { error } = await supa().from("avaliacoes").insert({ ...r, user_id: null, aprovada: true });
      if (error) throw error;
      avaliacoes.unshift({ ...r, criado_em: new Date().toISOString() });
      renderizar();
      form.reset();
      atualizarNota();
      contador.textContent = "0/600";
      status.textContent = "Obrigado! Sua avaliação foi publicada.";
      status.classList.add("ok");
    } catch (err) {
      console.warn("Erro ao enviar avaliação:", err);
      status.textContent = "Não foi possível enviar agora. Tente novamente.";
      status.classList.add("erro");
    } finally {
      botao.disabled = false;
      botao.removeAttribute("aria-busy");
    }
  });

  carregar();
})();