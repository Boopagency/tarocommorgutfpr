/* ───────────────────────────────────────────────────────────────
   TEXTOS DAS CARTAS — edite aqui. Nada mais precisa ser mexido.
   "nome"    = título que aparece (o mesmo da arte)
   "verso"   = frase curta de efeito, estilo tarô
   "texto"   = o que a pessoa lê sobre a matéria (2 a 4 frases)
   A ordem desta lista é a ordem do baralho.
   ─────────────────────────────────────────────────────────────── */
const CARTAS = [
  {
    id: "historia-da-comunicacao",
    nome: "História da Comunicação",
    verso: "Da fogueira ao feed.",
    texto: "Da pintura na caverna ao algoritmo que escolhe o que você vê: aqui você entende como cada tecnologia de comunicação reorganizou o poder, o trabalho e a vida em comum. Quem conhece essa linha do tempo não cai na conversa de que tudo começou na internet."
  },
  {
    id: "teoria-da-comunicacao",
    nome: "Teoria da Comunicação",
    verso: "As lentes com que o mundo se lê.",
    texto: "As escolas que explicam por que uma mensagem funciona — ou fracassa. Você sai com repertório para analisar discurso, mídia e audiência sem achismo, e com argumento para defender uma escolha criativa numa reunião."
  },
  {
    id: "producao-textual",
    nome: "Produção Textual",
    verso: "Toda ideia começa numa frase bem colocada.",
    texto: "Escrever claro é a competência mais rara do mercado. Aqui se treina release, roteiro, post, relatório e carta institucional — texto que informa, convence e aguenta ser lido por quem decide."
  },
  {
    id: "producao-visual",
    nome: "Produção Visual",
    verso: "Ver é a primeira forma de convencer.",
    texto: "Composição, cor, tipografia e identidade visual aplicadas à comunicação. Você aprende a projetar peças que comunicam antes da primeira palavra ser lida — e a dialogar de igual para igual com designers."
  },
  {
    id: "producao-audiovisual",
    nome: "Produção Audiovisual",
    verso: "Quem conta a história controla o enquadramento.",
    texto: "Roteiro, direção, captação e edição: do briefing ao corte final. Prática de câmera, luz e montagem para produzir vídeo institucional, documental e conteúdo de rede com acabamento profissional."
  },
  {
    id: "producao-sonora",
    nome: "Produção Sonora",
    verso: "O que se ouve, fica.",
    texto: "Podcast, rádio, trilha, locução e sound design. O som é o meio mais íntimo que existe: você aprende a gravar, editar e mixar peças que acompanham a pessoa no ônibus, na academia e no fone."
  },
  {
    id: "linguagem-multimidia",
    nome: "Linguagem Multimídia",
    verso: "Imagem, som e texto na mesma frase.",
    texto: "Como as linguagens se combinam em narrativas interativas, transmídia e digitais. Aqui se aprende a pensar um projeto que vive em vários formatos sem repetir a mesma coisa em todos eles."
  },
  {
    id: "processos-criativos",
    nome: "Processos Criativos",
    verso: "Criatividade é método, não milagre.",
    texto: "Técnicas de ideação, referência e repertório para gerar ideias sob prazo. Você descobre que inspiração é consequência de processo — e passa a entregar conceito mesmo nos dias em que a musa não aparece."
  },
  {
    id: "campanhas-de-comunicacao",
    nome: "Campanhas de Comunicação",
    verso: "A hora em que tudo vira estratégia.",
    texto: "Diagnóstico, conceito, planejamento, peças e métricas: a campanha inteira, do problema ao resultado. É a matéria em que tudo o que você aprendeu nas outras entra junto numa entrega só."
  },
  {
    id: "fundamentos-marketing",
    nome: "Fundamentos de Marketing",
    verso: "Entender o desejo antes dele virar palavra.",
    texto: "Mercado, posicionamento, público e valor. Comunicação organizacional não vive fora da lógica econômica: aqui você aprende a ler o negócio do cliente e a transformar objetivo comercial em estratégia de comunicação."
  },
  {
    id: "comunicacao-publica",
    nome: "Comunicação Pública",
    verso: "Falar com a sociedade, não com o mercado.",
    texto: "Comunicação de interesse coletivo: Estado, instituições, universidades, movimentos. Transparência, acesso à informação e escuta — a comunicação como direito, e não só como venda."
  },
  {
    id: "politicas-publicas",
    nome: "Políticas Públicas",
    verso: "Comunicação também é coisa de Estado.",
    texto: "Como se formulam, se disputam e se comunicam as políticas que organizam a vida pública. Prepara para atuar em órgãos públicos, terceiro setor e assessoria institucional com leitura de cenário."
  },
  {
    id: "pesquisa-em-comunicacao",
    nome: "Pesquisa em Comunicação",
    verso: "Opinião é barata. Evidência é poder.",
    texto: "Métodos para investigar público, discurso e mídia: entrevista, análise de conteúdo, dados. É o que separa o profissional que acha do profissional que mostra — e a base de qualquer decisão estratégica séria."
  },
  {
    id: "processos-culturais",
    nome: "Processos Culturais",
    verso: "Cultura não é enfeite: é disputa.",
    texto: "Identidade, consumo, representação e indústria cultural. Entender a cultura em que a mensagem circula é o que evita a campanha que ofende sem perceber — e o que permite falar com um país inteiro."
  },
  {
    id: "historia-das-ideias",
    nome: "História das Ideias",
    verso: "Nada do que pensamos nasceu hoje.",
    texto: "As correntes de pensamento que moldaram o mundo moderno e as nossas formas de dizer. Serve para enxergar o que está por trás de um discurso — e para não confundir novidade com verdade."
  },
  {
    id: "danca-e-tecnologia",
    nome: "Dança e Tecnologia",
    verso: "O corpo também é mídia.",
    texto: "Corpo, movimento, performance e tecnologia como linguagem expressiva. A matéria mais inesperada do curso: amplia o repertório estético de quem vai dirigir, criar e ocupar palco, câmera e tela."
  }
];

/* Para onde o botão final leva. Troque pelo Instagram do curso. */
const LINK_CURSO = "https://www.utfpr.edu.br";   // << TROQUE pelo link/Instagram do curso
const LINK_ROTULO = "Conhecer o curso";
