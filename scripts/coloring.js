(() => {
  "use strict";
  const cores = [
    ["Vermelho", "#ed6257"], ["Laranja", "#ff9545"], ["Amarelo", "#ffcf43"],
    ["Verde", "#53b879"], ["Azul", "#5aaff1"], ["Roxo", "#a384dd"], ["Marrom", "#ad704d"]
  ];
  const paleta = document.querySelector("#cores");
  const partes = [...document.querySelectorAll("#tela [data-part]")];
  const desfazer = document.querySelector("#desfazer");
  const limpar = document.querySelector("#limpar");
  const estado = document.querySelector("#estado");
  let escolha = 0;
  let pintura = partes.map(() => -1);
  const historico = [];

  function selecionar(indice) {
    escolha = indice;
    [...paleta.children].forEach((b, i) => b.setAttribute("aria-pressed", i === escolha));
    document.querySelector("#cor").textContent = cores[escolha][0];
  }

  cores.forEach(([nome, hex], indice) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.style.setProperty("--color", hex);
    botao.setAttribute("aria-label", nome);
    botao.title = nome;
    botao.addEventListener("click", () => selecionar(indice));
    paleta.append(botao);
  });

  function atualizar(mensagem) {
    partes.forEach((parte, i) => {
      const cor = cores[pintura[i]];
      parte.style.fill = cor ? cor[1] : "";
      parte.setAttribute("aria-label", parte.dataset.part + ", " + (cor ? cor[0] : "sem cor"));
    });
    limpar.disabled = pintura.every(n => n === -1);
    desfazer.disabled = historico.length === 0;
    estado.textContent = mensagem;
  }

  // Uma ação corresponde a uma cópia pequena do estado, inclusive ao limpar.
  function guardar() {
    historico.push(pintura.slice());
    if (historico.length > 100) historico.shift();
  }

  partes.forEach((parte, i) => {
    parte.setAttribute("tabindex", "0");
    parte.setAttribute("role", "button");
    function pintar() {
      if (pintura[i] === escolha) return;
      guardar();
      pintura[i] = escolha;
      atualizar(parte.dataset.part + " recebeu a cor " + cores[escolha][0]);
    }
    parte.addEventListener("click", pintar);
    parte.addEventListener("keydown", e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      pintar();
    });
  });

  desfazer.addEventListener("click", () => {
    if (!historico.length) return;
    pintura = historico.pop();
    atualizar("Última ação desfeita.");
  });
  limpar.addEventListener("click", () => {
    guardar();
    pintura.fill(-1);
    atualizar("Desenho limpo. Use Desfazer para recuperar as cores.");
  });
  selecionar(0);
  atualizar("");
})();
