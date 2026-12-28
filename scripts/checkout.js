(() => {
  "use strict";

  // Configuração da venda. Use o endereço HTTPS completo da página de pagamento.
  const CHECKOUT_URL = "https://pay.cakto.com.br/h2k54ee_1568550";
  const OPEN_IN_NEW_TAB = true;
  const PRESERVE_UTM = true;

  function destino() {
    if (!CHECKOUT_URL.trim()) return null;
    try {
      const url = new URL(CHECKOUT_URL.trim());
      if (url.protocol !== "https:" || url.username || url.password) return null;
      if (PRESERVE_UTM) {
        // Não envia outros parâmetros do visitante nem sobrescreve UTMs já configuradas.
        const keys = new Set([...url.searchParams.keys()].map(k => k.toLowerCase()));
        for (const [name, value] of new URLSearchParams(location.search)) {
          const key = name.toLowerCase();
          if (/^utm_[a-z0-9_]+$/.test(key) && value && !keys.has(key)) {
            url.searchParams.append(key, value);
            keys.add(key);
          }
        }
      }
      return url.href;
    } catch {
      return null;
    }
  }

  const href = destino();
  const aviso = document.querySelector("#aviso");
  const previa = document.querySelector("#previa");
  aviso.hidden = Boolean(href);
  for (const link of document.querySelectorAll("[data-buy]")) {
    if (!href) {
      link.href = "#aviso";
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", event => {
        if (!previa.showModal) return;
        event.preventDefault();
        previa.showModal();
      });
      continue;
    }
    link.href = href;
    if (OPEN_IN_NEW_TAB) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", link.textContent.trim() + " (abre em nova aba)");
    }
  }
})();
