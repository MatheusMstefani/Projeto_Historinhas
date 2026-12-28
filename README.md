# Sementinhas da Fé

Vitrine estática em português. Abra `index.html` ou sirva a pasta por HTTP. Não há instalação ou compilação.

## 1. Ativar a compra

1. Abra `scripts/checkout.js` e cole o endereço HTTPS completo entre as aspas de `CHECKOUT_URL`. Mantenha as aspas.
2. Use `OPEN_IN_NEW_TAB = true` para abrir outra aba ou `false` para continuar na mesma. A nova aba usa `noopener noreferrer`.
3. Com `PRESERVE_UTM = true`, a página repassa os parâmetros `utm_*` da visita e preserva os já definidos no checkout. Use `false` para enviar apenas o endereço configurado.

Com o link vazio ou inválido, os quatro botões mostram o aviso de prévia. A página externa deve cuidar do pagamento, do envio do PDF por e-mail e dos reembolsos. Confirme no provedor o preço de R$ 19,90, a cobrança única e a garantia de 7 dias.

## 2. Imagens e catálogo

- Em `assets/previews/`, substitua os PNGs mantendo os nomes. O kit atual usa `capa.png` (p. 1), `leitura.png` (p. 9), `colorir.png` (p. 10), `brincar.png` (p. 11), `cartao.png` (detalhe da p. 11) e `certificado.png` (p. 63). Se mudar as páginas, ajuste o texto, o atributo `alt` e a numeração no HTML. O arquivo `indisponivel.svg` cobre falhas de imagem.
- `assets/kit.webp` é a montagem ilustrativa. `assets/cenas.webp` reúne Noé e Davi em cima, Jonas e Daniel embaixo. Preserve a grade 2 × 2 ao trocar essa prancha.
- Para editar o catálogo publicado, use `data/stories.json`. Os blocos e fases organizam a navegação. O campo `preview` traz a instrução da atividade. A cópia `data/stories.local.js` só é lida ao abrir o HTML pelo disco. Para atualizá-la, copie a lista JSON depois de `window.historiasLocais =` e mantenha o ponto e vírgula final.
- As fontes locais Baloo 2 e Nunito acompanham as respectivas licenças em `assets/fonts/`.

## 3. Publicar

1. Para conferir por HTTP, abra um terminal na pasta do projeto e execute `python -m http.server 8000 --bind 127.0.0.1`. Visite `http://127.0.0.1:8000/?utm_source=teste`. Esse passo é opcional.
2. Envie `index.html`, `styles/`, `scripts/`, `data/` e `assets/` para a raiz de uma hospedagem estática com HTTPS. Mantenha o PDF completo na entrega protegida do provedor de venda.
3. Abra o endereço publicado no computador e no celular. Confira a galeria e o destino dos botões do menu, da abertura, da oferta e da barra móvel antes de divulgar.
