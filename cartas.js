/* ───────────────────────────────────────────────────────────────
   TEXTOS DAS CARTAS. Edite aqui. Nada mais precisa ser mexido.
   "nome"  = título que aparece (o mesmo da arte)
   "verso" = frase curta de efeito, estilo tarô
   "texto" = o que a pessoa lê sobre a matéria (2 a 3 frases)
   "temas" = os assuntos da ementa, separados por " · "
   A ordem desta lista é a ordem do baralho (que é embaralhado a cada abertura).
   ─────────────────────────────────────────────────────────────── */
const CARTAS = [
  {
    id: "historia-da-comunicacao",
    nome: "História da Comunicação",
    verso: "Da fogueira ao feed.",
    texto: "Nenhum meio aparece do nada: cada um nasce de um contexto e muda a sociedade que o criou. A matéria percorre essa trajetória e as relações políticas, econômicas e culturais que a atravessam, com foco em como os veículos se desenvolveram no Brasil.",
    temas: "Comunicação e transformação social · Tecnologias e meios · Mídia e sociedade · A história da comunicação no Brasil"
  },
  {
    id: "teoria-da-comunicacao",
    nome: "Teoria da Comunicação",
    verso: "As lentes com que o mundo se lê.",
    texto: "A comunicação tratada como ciência, não como palpite. Você percorre os paradigmas que fundaram a área e o que as perspectivas funcionalista e crítica têm a dizer sobre a comunicação organizacional, como campo de conhecimento e como profissão.",
    temas: "A comunicação como ciência · Paradigmas precursores · Perspectiva funcionalista · Perspectiva crítica"
  },
  {
    id: "producao-textual",
    nome: "Produção Textual",
    verso: "Toda ideia começa numa frase bem colocada.",
    texto: "Escrever para organizações em todos os formatos que elas exigem: informativo, argumentativo, institucional, administrativo, publicitário, cerimonial. E, principalmente, rever o próprio texto: analisar, criticar e reescrever até ele funcionar.",
    temas: "Texto informativo e opinativo · Linguagem persuasiva · Gêneros da comunicação organizacional · Produtos baseados em texto"
  },
  {
    id: "producao-visual",
    nome: "Produção Visual",
    verso: "Ver é a primeira forma de convencer.",
    texto: "Fotografia como linguagem, da pesquisa temática e dos testes técnicos até a edição, o tratamento e a difusão. Investigando fotógrafos da comunicação e da arte, você descobre a própria poética e sai com ensaios e projetos visuais prontos.",
    temas: "Processos de produção de imagem · Poéticas e técnicas criativas · Edição e tratamento · Difusão e consumo · Ensaio visual"
  },
  {
    id: "producao-audiovisual",
    nome: "Produção Audiovisual",
    verso: "Quem conta a história escolhe o enquadramento.",
    texto: "Um projeto audiovisual inteiro, da ideia à publicação: roteiro, pré-produção, gravação, captação de imagem e som, edição e montagem. Tudo discutindo as linguagens que o ambiente digital abriu para quem produz hoje.",
    temas: "Concepção de projeto · Roteiro e narrativa · Captação de imagem e som · Edição e montagem · Público e mercado"
  },
  {
    id: "producao-sonora",
    nome: "Produção Sonora",
    verso: "O que se ouve, fica.",
    texto: "Como o som é produzido e como ele é ouvido, fisicamente e como sentido. A matéria trabalha o ouvido crítico e a prática de organizar, captar e editar som para construir narrativas que seguram quem está de fone.",
    temas: "Física da produção e da recepção · Processos sonoros de sentido · Captação e edição · Narrativa sonora"
  },
  {
    id: "linguagem-multimidia",
    nome: "Linguagem Multimídia",
    verso: "Imagem, som e texto na mesma frase.",
    texto: "O que muda quando uma história é contada em vários meios ao mesmo tempo. Teoria sobre convergência e narrativa transmídia, pensamento crítico sobre as mídias digitais e prática de roteiro, hipertexto, imagem, vídeo, áudio e animação.",
    temas: "Convergência e multimidialidade · Narrativa transmidiática · Estética contemporânea · Roteiro para produtos multimídia"
  },
  {
    id: "processos-criativos",
    nome: "Processos Criativos",
    verso: "Inspiração é consequência de método.",
    texto: "Criar é resolver problema, e isso se treina. A matéria trabalha observação, repertório de arte e cultura, arquétipos e criação publicitária. Mostra também o que destrava e o que mata uma atitude criativa, inclusive coletivamente.",
    temas: "Criatividade como solução de problemas · Observação · Arte e cultura como matéria-prima · Arquétipos · Criação publicitária"
  },
  {
    id: "campanhas-de-comunicacao",
    nome: "Campanhas de Comunicação",
    verso: "A hora em que tudo vira estratégia.",
    texto: "O que é uma campanha, como ela funciona e como se faz uma do zero. Tipos, apelos, técnicas e cada fase do desenvolvimento, lidos pelas abordagens funcionalista, crítica e culturalista da comunicação persuasiva nas organizações.",
    temas: "Comunicação persuasiva · Tipos de campanha e apelos · Técnicas e aplicações · Fases do desenvolvimento"
  },
  {
    id: "fundamentos-marketing",
    nome: "Fundamentos de Marketing",
    verso: "Entender o desejo antes dele virar palavra.",
    texto: "Decisão de mercado baseada em conceito, não em achismo. Você aprende a ler o ambiente em que a organização está, medir a concorrência e entender o que move o consumidor antes de propor qualquer coisa.",
    temas: "Gestão mercadológica · Análise do ambiente · Análise da concorrência · Análise do consumidor"
  },
  {
    id: "comunicacao-publica",
    nome: "Comunicação Pública",
    verso: "Falar com a sociedade, não com o mercado.",
    texto: "Comunicação de interesse público e os valores democráticos que a sustentam: cidadania, debate público, participação, transparência e ação coletiva. Da comunicação de Estado aos movimentos sociais e ao terceiro setor, analisando iniciativas e propondo soluções.",
    temas: "Interesse público · Transparência e participação · Comunicação governamental · Mobilização e movimentos sociais · Terceiro setor"
  },
  {
    id: "politicas-publicas",
    nome: "Políticas Públicas",
    verso: "Comunicação também é coisa de Estado.",
    texto: "Como o Estado formula respostas às demandas públicas num mundo globalizado, e como sociedade, empresas e organizações sociais entram nessa construção. Política pública lida também como prática cultural, e não só como norma.",
    temas: "Estado, governo e sociedade · Sociedade em rede · Cidadania · Arranjos e parcerias institucionais"
  },
  {
    id: "pesquisa-em-comunicacao",
    nome: "Pesquisa em Comunicação",
    verso: "Opinião é barata. Evidência é poder.",
    texto: "Planejar, executar, controlar e apresentar pesquisa e diagnóstico organizacional. Público-alvo, fontes de dados, método quantitativo, qualitativo e misto, construção do instrumento, análise de resultados e relatório. É a base de qualquer decisão que se sustenta.",
    temas: "Diagnóstico organizacional · Perfil de consumo · Métodos quanti, quali e misto · Instrumentos de pesquisa · Plano de ação e relatório"
  },
  {
    id: "processos-culturais",
    nome: "Processos Culturais",
    verso: "Cultura é território em disputa.",
    texto: "O que a palavra “cultura” faz dentro de uma organização, e o que ela esconde. A matéria percorre a trajetória do conceito, as críticas ao uso de “cultura organizacional” e etnografias do mundo dos negócios, do poder e das elites.",
    temas: "Trajetória do conceito de cultura · Crítica à cultura organizacional · Antropologia das organizações · Etnografia do poder"
  },
  {
    id: "historia-das-ideias",
    nome: "História das Ideias",
    verso: "Nada do que pensamos nasceu hoje.",
    texto: "De onde vêm as ideias que formaram o Brasil, e quem ficou de fora delas. Clássicos do pensamento sociológico brasileiro, formação do povo, questões raciais, sociais e ambientais, lidos de frente e aplicados à comunicação de hoje.",
    temas: "Formação do povo brasileiro · O negro e o indígena · Clássicos do pensamento brasileiro · Ideias políticas · Temas sociais e ambientais"
  },
  {
    id: "danca-e-tecnologia",
    nome: "Dança e Tecnologia",
    verso: "O corpo também é mídia.",
    texto: "Tecnologia vista pela dança, e o corpo lido como território. Histórico dessa relação, experimentação em processos de criação e produção cênica, com pensamento crítico construído a partir de epistemologias decoloniais.",
    temas: "Dança e técnica · Corpo-território e ecoperformance · Processos de criação · Produção cênica"
  }
];

/* Para onde vai o botão da tela final.
   >>> TROQUE pelo Instagram ou pela página do curso antes de imprimir o QR. */
const LINK_CURSO  = "https://www.utfpr.edu.br";
const LINK_ROTULO = "Conhecer o curso";
