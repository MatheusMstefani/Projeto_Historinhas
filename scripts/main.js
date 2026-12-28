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

  // Se a prancha faltar ou for uma imagem de 1 pixel, os cartões ficam só com o texto.
  const cena = document.querySelector(".art img");
  function verificarCenas() {
    if (cena.naturalWidth <= 1 || cena.naturalHeight <= 1) {
      document.querySelectorAll(".art").forEach(area => { area.hidden = true; });
    }
  }
  if (cena.complete) verificarCenas();
  else {
    cena.addEventListener("load", verificarCenas);
    cena.addEventListener("error", verificarCenas);
  }

  const abas = [...document.querySelectorAll('.guide [role="tab"]')];
  const paineis = abas.map(aba => document.getElementById(aba.getAttribute("aria-controls")));
  let atual = abas.findIndex(a => a.getAttribute("aria-selected") === "true");
  function exibir(indice, focar = false) {
    atual = (indice + abas.length) % abas.length;
    abas.forEach((aba, i) => {
      aba.setAttribute("aria-selected", i === atual);
      aba.tabIndex = i === atual ? 0 : -1;
      paineis[i].hidden = i !== atual;
    });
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
