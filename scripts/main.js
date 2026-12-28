(() => {
  "use strict";
  const menu = document.querySelector("#menu");
  const toggle = document.querySelector(".toggle");
  function mostrarMenu(aberto) {
    toggle.setAttribute("aria-expanded", aberto);
    menu.classList.toggle("open", aberto);
  }
  toggle.addEventListener("click", () => {
    const abrir = !menu.classList.contains("open");
    mostrarMenu(abrir);
    if (abrir) menu.querySelector("a").focus({ preventScroll: true });
  });
  document.addEventListener("click", e => {
    if (!toggle.contains(e.target)) mostrarMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      mostrarMenu(false);
      toggle.focus();
    }
  });

  // As folhas reais permanecem em elementos img. Falhas usam o mesmo SVG local.
  const abas = [...document.querySelectorAll(&#x27;[role="tab"]&#x27;)];
  const folhas = abas.map(a => document.getElementById(a.getAttribute("aria-controls")));
  const legenda = document.querySelector("#legenda");
  let atual = abas.findIndex(a => a.getAttribute("aria-selected") === "true");
  function exibir(indice, focar = false) {
    atual = (indice + abas.length) % abas.length;
    abas.forEach((aba, i) => {
      aba.setAttribute("aria-selected", i === atual);
      aba.tabIndex = i === atual ? 0 : -1;
      folhas[i].hidden = i !== atual;
    });
    legenda.textContent = folhas[atual].dataset.text;
    if (focar) abas[atual].focus();
  }

  abas.forEach((aba, i) => {
    aba.addEventListener("click", () => exibir(i));
    aba.addEventListener("keydown", e => {
      const destino = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: abas.length - 1 };
      if (!Object.hasOwn(destino, e.key)) return;
      e.preventDefault();
      exibir(destino[e.key], true);
    });
  });
  document.querySelector(".prev").addEventListener("click", () => exibir(atual - 1));
  document.querySelector(".next").addEventListener("click", () => exibir(atual + 1));

  const modal = document.querySelector("#amostra");
  const visor = modal.querySelector(".viewport");
  const imagem = visor.querySelector("img");
  const zoom = document.querySelector("#zoom");
  function ampliar(ativo) {
    visor.classList.toggle("zoomed", ativo);
    zoom.setAttribute("aria-pressed", ativo);
    zoom.textContent = ativo ? "Reduzir" : "Ampliar mais";
    visor.scrollTo(0, 0);
  }
  zoom.addEventListener("click", () => ampliar(!visor.classList.contains("zoomed")));
  function fallback(img) {
    function substituir() {
      if (img.dataset.erro) return;
      img.dataset.erro = "1";
      img.alt = "Amostra temporariamente indisponível.";
      img.src = "assets/previews/indisponivel.svg";
    }
    img.addEventListener("error", substituir);
    if (img.hasAttribute("src") && img.complete && !img.naturalWidth) substituir();
  }
  fallback(imagem);
  folhas.forEach((folha, i) => {
    const miniatura = folha.querySelector("img");
    fallback(miniatura);
    folha.querySelector("button").addEventListener("click", () => {
      modal.querySelector("strong").textContent = abas[i].textContent;
      delete imagem.dataset.erro;
      imagem.alt = miniatura.alt;
      imagem.src = miniatura.src;
      modal.showModal();
      ampliar(false);
    });
  });
  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  // Evita dois botões de compra sobrepostos no celular.
  const barra = document.querySelector(".bar");
  const oferta = document.querySelector("#oferta");
  const inicio = document.querySelector(".hero");
  const busca = document.querySelector("#busca");
  function atualizarBarra() {
    const inicioVisivel = inicio.getBoundingClientRect().bottom > 0;
    const area = oferta.getBoundingClientRect();
    const naOferta = area.top < innerHeight && area.bottom > 0;
    barra.hidden = inicioVisivel || naOferta || document.activeElement === busca;
  }
  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(atualizarBarra);
    [inicio, oferta].forEach(el => observador.observe(el));
  } else {
    addEventListener("scroll", atualizarBarra, { passive: true });
  }
  addEventListener("resize", atualizarBarra);
  busca.addEventListener("focus", atualizarBarra);
  busca.addEventListener("blur", atualizarBarra);
  atualizarBarra();
})();
