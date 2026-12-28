(() => {
  "use strict";
  const busca = document.querySelector("#busca");
  const lista = document.querySelector("#catalogo");
  const modelo = document.querySelector("#historia");
  const status = document.querySelector("#resultado");
  const filtros = [...document.querySelectorAll("[data-block]")];
  const reset = document.querySelector("#reset");
  let bloco = "";
  let historias = [];

  const normalizar = texto => texto.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

  // Em hospedagem, a única fonte de dados é stories.json.
  async function carregar() {
    if (location.protocol === "file:") {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "data/stories.local.js";
        script.onload = () => resolve(window.historiasLocais);
        script.onerror = reject;
        document.head.append(script);
      });
    }
    const resposta = await fetch("data/stories.json");
    if (!resposta.ok) throw new Error("Catálogo indisponível");
    return resposta.json();
  }

  function renderizar() {
    const termos = normalizar(busca.value).split(/\s+/);
    const resultados = historias.filter(h => {
      const texto = normalizar([h.titulo, h.valor, h.referencia, h.fase, h.bloco].join(" "));
      return (!bloco || bloco === h.bloco) && termos.every(t => texto.includes(t));
    });
    const itens = document.createDocumentFragment();
    for (const h of resultados) {
      const item = modelo.content.cloneNode(true);
      const preencher = (seletor, texto) => { item.querySelector(seletor).textContent = texto; };
      preencher(".number", h.id);
      preencher(".title", h.titulo);
      preencher(".value", h.valor);
      preencher(".info strong", h.referencia + " · Páginas " + h.pagina + " a " + (h.pagina + 2));
      preencher(".phase", h.bloco + " · " + h.fase);
      preencher(".info span", h.preview);
      itens.append(item);
    }
    lista.replaceChildren(itens);
    const total = resultados.length;
    status.textContent = total ? total + " de " + historias.length + " histórias" :
      "Nenhuma história encontrada. Tente outro nome ou valor.";
    reset.hidden = total !== 0;
    filtros.forEach(b => b.setAttribute("aria-pressed", b.dataset.block === bloco));
  }

  carregar().then(dados => {
    if (!Array.isArray(dados) || !dados.length) throw new Error("Catálogo vazio");
    historias = dados;
    renderizar();
    busca.addEventListener("input", renderizar);
    filtros.forEach(b => b.addEventListener("click", () => {
      bloco = b.dataset.block;
      renderizar();
    }));
    reset.addEventListener("click", () => {
      bloco = busca.value = "";
      renderizar();
      busca.focus();
    });
  }).catch(() => {
    status.textContent = "Não foi possível abrir a lista de histórias. Recarregue a página para tentar novamente.";
    busca.disabled = true;
    filtros.forEach(b => { b.disabled = true; });
  });
})();
