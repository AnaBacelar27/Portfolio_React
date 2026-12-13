// Todo o conteúdo do portfólio vem do arquivo do Figma "Tech X - Ana Beatriz Bacelar".
// As imagens ficam em public/img.
//
// Para editar o site, normalmente basta mexer aqui:
// - menu: ids das seções (viram âncoras #id)
// - bio: parágrafos; cada um é uma lista de textos e { destaque } (em verde)
// - hardSkills: { nome, nivel (0-100), icone (chave em IconeSkill) }
// - contatos: { nome (chave do ícone no Cta), url }
// - softSkills: textos dos bilhetes
// - projetos: { slug (vira /projetos/slug e a pasta public/img/slug), nome,
//   fundo (cor da página), cartao (classes dos cartões), descricao: [parágrafos],
//   secoes: [{ titulo, area (colunas na grade de 12), grade? (colunas internas),
//             pecas: [{ src, alt }] }] }

export const menu = ['intro', 'skills', 'projetos', 'cta']

export const bio = [
  [
    'Me chamo Ana Beatriz Bacelar, tenho 21 anos e nasci e cresci em SLz. Sou apaixonada por tecnologia desde o ensino fundamental, onde, nas aulas de informática, fazia buscas diversas na internet e jogava Kogama nos intervalos das aulas de word.',
  ],
  [
    'No início da minha adolescência descobri uma paixão que faria eu decidir minha futura carreira: ',
    { destaque: 'o design gráfico.' },
    ' Rapidamente descobri uma forma de baixar (não da forma mais moralmente correta) o photoshop no meu computador e, com tutoriais no youtube, aprendi a mexer no software aos 13 anos. No meu tempo livre fazia capas para fanfics do spirit e wattpad sob encomenda, e desenvolvi vários designs legais.',
  ],
  [
    'No ensino médio, decidi que cursaria Publicidade e me tornaria designer, ideia que foi prontamente barrada pelos meus pais sob o argumento de "você vai passar fome". Para disfarçar o descontentamento, coloquei na cabeça que meu sonho era ser arquiteta, então ao final do terceiro ano, passei para o curso de ',
    { destaque: 'Arquitetura e Urbanismo' },
    ' da UEMA, onde cursei 3 períodos.',
  ],
  [
    'A decisão de largar arquitetura e migrar para computação só veio ao perceber que, na verdade mesmo, meu sonho era poder trabalhar remotamente em uma profissão bem remunerada e que me permitisse ',
    { destaque: 'trabalhar de um computador.' },
  ],
  [
    'Foi somente depois de entrar em Engenharia da Computação, mais especificamente o Incode Tech School, onde fiz 2 módulos, que eu descobri a área de ',
    { destaque: 'UI/Ux e o Frontend' },
    ', e eu me toquei que conseguiria, sim, me tornar designer. :)',
  ],
  [
    'No momento, fui eleita ',
    { destaque: 'presidente' },
    ' da Empresa Júnior (agora Software House) do Oxygeni, a ',
    { destaque: 'Seeds Tecnologia' },
    '. Tento meu máximo conciliar o cargo de liderança e coordenação da equipe com o setor de design da Ej, em que eu sou a única membro ativo e me responsabilizo por todos os designs da Seeds.',
  ],
  [
    'Meu objetivo é me tornar uma ',
    { destaque: 'dev full stack' },
    ', mas no momento, meu foco é crescer e me especializar por ora dentro do ',
    { destaque: 'UI/Ux e da prototipação.' },
  ],
]

export const hardSkills = [
  { nome: 'Figma', nivel: 80, icone: 'figma' },
  { nome: 'Photoshop', nivel: 80, icone: 'photoshop' },
  { nome: 'HTML5', nivel: 80, icone: 'html' },
  { nome: 'CSS3', nivel: 60, icone: 'css' },
  { nome: 'JavaScript', nivel: 60, icone: 'js' },
  { nome: 'React', nivel: 50, icone: 'react' },
  { nome: 'Python', nivel: 60, icone: 'python' },
]

export const contatos = [
  { nome: 'GitHub', url: 'https://github.com/AnaBacelar27' },
  { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/anabeatrizbacelar/' },
  { nome: 'Email', url: 'mailto:abeatrizbac@gmail.com' },
]

export const softSkills = ['Inglês C1', 'Proatividade', 'Comunicação']

export const projetos = [
  {
    slug: 'oxycamp',
    nome: 'Oxycamp',
    fundo: 'bg-oxy',
    cartao: '',
    descricao: [
      'Oxycamp é um bootcamp de programação FrontEnd realizado pela Seeds em setembro de 2026.',
      'Fiz toda a identidade visual, desde o moodboard, a paleta de cores e a logo. Também fiz o design das postagens, sticks e pins para o evento.',
    ],
    secoes: [
      { titulo: 'Perfil', area: 'md:col-span-3', pecas: [{ src: '/img/oxycamp/perfil.png', alt: 'Foto de perfil do Oxycamp' }] },
      { titulo: 'Pins', area: 'md:col-span-3', pecas: [{ src: '/img/oxycamp/pins.png', alt: 'Pins de Figma, CSS, HTML e JS do Oxycamp' }] },
      { titulo: 'Ícones', area: 'md:col-span-3', pecas: [{ src: '/img/oxycamp/icones.png', alt: 'Ícones do Oxycamp: cesta, carrinho, código, arquivo, sacola e caixa' }] },
      { titulo: 'Stickers', area: 'md:col-span-3', pecas: [{ src: '/img/oxycamp/stickers.png', alt: 'Stickers com a logo do Oxycamp' }] },
      { titulo: 'Banner Evento', area: 'md:col-span-6', pecas: [{ src: '/img/oxycamp/banner.png', alt: 'Banner do evento Oxycamp, de 31/08 a 04/09 no Oxygeni Hub' }] },
      { titulo: 'Flyer', area: 'md:col-span-6 md:row-span-2', pecas: [{ src: '/img/oxycamp/flyer.png', alt: 'Flyer do Oxycamp: Quer criar seu primeiro e-commerce?' }] },
      { titulo: 'Carrossel', area: 'md:col-span-6', pecas: [{ src: '/img/oxycamp/carrossel.png', alt: 'Carrossel de postagens do Oxycamp' }] },
    ],
  },
  {
    slug: 'seeds',
    nome: 'Seeds',
    fundo: 'bg-seeds',
    cartao: 'bg-white text-seeds shadow-lg',
    descricao: [
      'A seeds é a Software House do Oxygeni Hub. Fundada em 2024, já possuiu diversas logos e identidades. Em 2026, com o objetivo de trazer mais identidade e modernidade para a marca, decidimos mudar mais uma vez.',
      'Fiz um trabalho de pesquisa de marca com o auxílio do Bononi Brandão e criei uma nova identidade: contendo logo, tipografia, moodboard e paleta de cores. Agora me responsabilizo por criar os posts e produtos da Seeds a partir dessa nova identidade.',
    ],
    secoes: [
      { titulo: 'Marca', area: 'md:col-span-4', pecas: [{ src: '/img/seeds/marca.png', alt: 'Variações da marca Seeds e tipografia' }] },
      { titulo: 'Crachá', area: 'md:col-span-4', pecas: [{ src: '/img/seeds/cracha.png', alt: 'Crachá da Seeds de Ana Beatriz Bacelar' }] },
      { titulo: 'Material para a feira do empreendedor', area: 'md:col-span-4 md:row-span-2', pecas: [{ src: '/img/seeds/feira.png', alt: 'Material da Seeds para a feira do empreendedor' }] },
      { titulo: 'Post do processo seletivo', area: 'md:col-span-8', pecas: [{ src: '/img/seeds/processo-seletivo.png', alt: 'Post do processo seletivo da Seeds: Nossos times' }] },
    ],
  },
  {
    slug: 'zelo',
    nome: 'Zelo',
    fundo: 'bg-zelo',
    cartao: 'bg-white text-zelo shadow-lg',
    descricao: [
      'A Zelo é a startup da minha equipe criada para o Sebrae Supernova de 2026.',
      'A ideia é criar um sistema de monitoramento via câmeras que utiliza de visão computacional para identificar sinais e movimentos que indiquem mal súbito ou reconhecer cenários de acidentes domésticos para emitir um alerta para uma terceira pessoa.',
      'Como responsável pelo design da marca, criei a logo e escolhi uma paleta de cores, mas o projeto tanto do design quanto da startup em si ainda estão em fase de produção e aprimoramento.',
    ],
    secoes: [
      { titulo: 'Cartão de visitas', area: 'md:col-span-12', grade: 'grid-cols-2', pecas: [{ src: '/img/zelo/cartao-frente.png', alt: 'Frente do cartão de visitas da Zelo' }, { src: '/img/zelo/cartao-verso.png', alt: 'Verso do cartão de visitas da Zelo' }] },
      { titulo: 'Apresentação de pitch', area: 'md:col-span-12', grade: 'grid-cols-2 sm:grid-cols-4', pecas: [['capa', 'capa'], ['problema', 'Problema'], ['nossa-solucao', 'Nossa solução'], ['mercado', 'Mercado'], ['nosso-negocio', 'Nosso negócio'], ['nossa-equipe', 'Nossa equipe'], ['venha-zelar-conosco', 'Venha zelar conosco']].map(([s, t]) => ({ src: `/img/zelo/pitch-${s}.png`, alt: `Slide ${t} do pitch da Zelo` })) },
    ],
  },
]
