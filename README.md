# Tarô do Curso de Comunicação — UTFPR

Web app mobile para QR codes espalhados pelo câmpus. A pessoa escaneia, abre um
leque de 16 cartas de tarô, desliza o dedo, escolhe uma, e a carta vira revelando
uma matéria do curso. Cada carta só pode ser tirada uma vez: as já lidas descem
para a bandeja no rodapé (e podem ser relidas tocando nelas).

Sem framework, sem build, sem dependência. É HTML, CSS e JS puro.

## Como editar os textos

Tudo que a Duda precisa mexer está em **`cartas.js`**:

- `nome` — título da carta (tem que bater com a arte)
- `verso` — a frase curta de efeito, em itálico dourado
- `texto` — o parágrafo sobre a matéria
- `LINK_CURSO` — para onde vai o botão da tela final. **Trocar pelo Instagram
  ou pela página do curso** (hoje está só no site da UTFPR).

A ordem da lista é a ordem do baralho, mas as cartas são embaralhadas a cada
abertura.

Para trocar o título da home, editar o `<h1>` no `index.html`.

## Arquivos

```
index.html          página + todo o CSS
app.js              leque, voo da carta, virada, bandeja
cartas.js           TEXTOS (é aqui que se mexe)
assets/fundo.webp   fundo roxo
assets/cartas/      as 16 frentes + verso.webp, recortadas do PDF original
```

## Rodar local

```bash
python3 -m http.server 8000
```

Depois abrir `http://localhost:8000` (no celular, usar o IP da máquina).

## Publicar

É site estático: serve em qualquer lugar. O caminho mais curto é
[Netlify Drop](https://app.netlify.com/drop) — arrasta a pasta inteira e sai
um link na hora. GitHub Pages e Vercel também funcionam sem nenhuma configuração.

Com o link na mão, gerar o QR code apontando para ele. Dica: imprimir o QR já
com a chamada ("Tire uma carta e descubra o que se aprende em Comunicação"),
senão ninguém escaneia.

## Detalhes que importam

- Mobile first, funciona de 320px pra cima; testado de 320×568 a desktop.
- As frentes das cartas só baixam quando precisam (a primeira tela carrega ~130 KB).
- Respeita `prefers-reduced-motion`.
- Fonte Cinzel vem do Google Fonts; se o wi-fi do câmpus falhar, cai para uma
  serifada do sistema sem quebrar o layout.
