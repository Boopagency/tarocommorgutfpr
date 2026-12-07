# Tarô do Curso de Comunicação UTFPR

Web app mobile para QR codes espalhados pelo câmpus. A pessoa escaneia, abre um
leque de 16 cartas de tarô (dois arcos), desliza o dedo a carta sob o dedo sobe
, solta, e ela voa pro centro e vira revelando uma matéria do curso. Cada carta
só sai uma vez: as já lidas descem para a bandeja no rodapé, viradas pra cima, e
podem ser relidas tocando nelas.

Sem framework, sem build, sem dependência. É HTML, CSS e JS puro.

## Como editar os textos

Tudo que a Duda precisa mexer está em **`cartas.js`**:

- `nome` título da carta (tem que bater com a arte)
- `verso` a frase curta de efeito, em itálico dourado
- `texto` o parágrafo sobre a matéria
- `temas` os assuntos da ementa, separados por ` · ` (aparecem em dourado, menores)
- `LINK_CURSO` para onde vai o botão da tela final. **Trocar pelo Instagram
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
[Netlify Drop](https://app.netlify.com/drop) arrasta a pasta inteira e sai
um link na hora. GitHub Pages e Vercel também funcionam sem nenhuma configuração.

Com o link na mão, gerar o QR code apontando para ele. Dica: imprimir o QR já
com a chamada ("Tire uma carta e descubra o que se aprende em Comunicação"),
senão ninguém escaneia.

## Detalhes que importam

- Mobile first, de 320px pra cima; testado de 320×568 a desktop.
- A carta aberta encolhe sozinha o quanto for preciso pro texto daquela carta
  caber sem rolagem então dá pra escrever textos mais longos sem quebrar nada
  (até um certo ponto: acima de ~6 linhas em tela pequena, o painel rola).
- As frentes das cartas só baixam quando precisam (a primeira tela carrega ~130 KB).
- Respeita `prefers-reduced-motion`.
- Tipografia: **Rye** nos títulos (tipo de madeira vitoriano, a mesma família
  de letra das cartas), **Spectral** no corpo e nos rótulos em caixa-alta, e
  **Cormorant Infant** itálico nas frases de efeito. Vêm do Google Fonts; se o
  wi-fi do câmpus falhar, caem para serifadas do sistema sem quebrar o layout.
- Nenhum travessão em texto visível.
