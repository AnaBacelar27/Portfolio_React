# Documentação técnica

Guia do código do portfólio: como ele está organizado, o que cada parte faz e como mudar o conteúdo. Para rodar o projeto, veja o [README](README.md).

Cada componente e hook também tem um comentário JSDoc no próprio arquivo, com a descrição das props.

## Sumário

1. [Tecnologias](#1-tecnologias)
2. [Estrutura de pastas](#2-estrutura-de-pastas)
3. [Como a página é montada](#3-como-a-página-é-montada)
4. [Conteúdo (`data/conteudo.js`)](#4-conteúdo-dataconteudojs)
5. [Componentes](#5-componentes)
6. [Páginas](#6-páginas)
7. [Hook `useEntrada`](#7-hook-useentrada)
8. [Animações](#8-animações)
9. [Estilos e tema](#9-estilos-e-tema)
10. [Acessibilidade](#10-acessibilidade)
11. [Receitas: tarefas comuns](#11-receitas-tarefas-comuns)
12. [Decisões e cuidados](#12-decisões-e-cuidados)

## 1. Tecnologias

| Ferramenta | Para quê |
| --- | --- |
| React 19 | componentes, estado (`useState`), efeitos (`useEffect`), refs (`useRef`) |
| React Router 7 | rotas `/` e `/projetos/:slug`, `Link`, `useParams`, `useLocation`, `Navigate` |
| Vite | servidor de desenvolvimento e build |
| Tailwind CSS 3 | todo o estilo, com cores, fontes, animações e a variante `ativo:` próprias |
| oxlint | verificação do código (`npm run lint`) |

O projeto não tem API nem dependências de execução além de `react`, `react-dom` e `react-router-dom`.

## 2. Estrutura de pastas

```
portfolio/
├── index.html              página base, fontes do Google e título
├── tailwind.config.js      cores, fontes, animações e a variante ativo:
├── vercel.json             fallback de SPA na Vercel
├── public/
│   ├── _redirects          fallback de SPA na Netlify
│   ├── favicon.svg
│   └── img/                imagens exportadas do Figma
│       ├── ana-hero.png, cabine.jpg, ana-crianca.png, macbook.png
│       ├── oxycamp/        logo.png + peças do projeto
│       ├── seeds/          logo.png + peças do projeto
│       └── zelo/           logo.png + peças do projeto
└── src/
    ├── main.jsx            monta o <App /> em #root
    ├── App.jsx             rotas
    ├── index.css           Tailwind + classes de textura e janelas
    ├── data/
    │   └── conteudo.js     TODO o texto e a lista de imagens do site
    ├── hooks/
    │   └── useEntrada.js   animação de entrada ao rolar
    ├── pages/
    │   ├── Home.jsx        página principal
    │   └── Projeto.jsx     página de cada projeto
    └── components/
        ├── Hero.jsx        topo com título e foto animada
        ├── Menu.jsx        menu em pílula
        ├── QuemSou.jsx     colagem de fotos + janela do Paint com a bio
        ├── Skills.jsx      hard skills e soft skills
        ├── Projetos.jsx    janela "Recente" com as pastas
        ├── Cta.jsx         "Vamos construir juntos?" + rodapé
        ├── TituloSecao.jsx título padrão das seções
        ├── Lightbox.jsx    peça ampliada em tela cheia
        ├── IconeSkill.jsx  logos das ferramentas (SVG)
        ├── Estrela.jsx     estrela decorativa (SVG)
        └── CursorPixel.jsx cursor em pixel art (SVG)
```

## 3. Como a página é montada

```
main.jsx
└── App (BrowserRouter)
    ├── "/"                → Home
    │   ├── Hero           (Menu, Estrela)
    │   ├── QuemSou        (CursorPixel)
    │   ├── Skills         (TituloSecao, IconeSkill)
    │   ├── Projetos       (TituloSecao)
    │   └── Cta
    ├── "/projetos/:slug"  → Projeto (Abertura, Lightbox)
    └── "*"                → redireciona para "/"
```

Os componentes não buscam nada de fora: todo o conteúdo vem de `src/data/conteudo.js`. Mudar texto, skills, contatos ou projetos não exige mexer nos componentes.

## 4. Conteúdo (`data/conteudo.js`)

| Export | Formato | Usado em |
| --- | --- | --- |
| `menu` | lista de ids de seção (`'intro'`, `'skills'`…) | `Menu` (vira `#id`) |
| `bio` | lista de parágrafos; cada parágrafo é uma lista de textos e `{ destaque: '...' }` | `QuemSou` (destaques em verde) |
| `hardSkills` | `{ nome, nivel, icone }` | `Skills` |
| `contatos` | `{ nome, url }` | `Cta` (rodapé) |
| `softSkills` | lista de textos | `Skills` (bilhetes) |
| `projetos` | ver abaixo | `Projetos`, `Projeto` |

### Formato de um projeto

```js
{
  slug: 'seeds',                       // rota /projetos/seeds e pasta public/img/seeds
  nome: 'Seeds',                       // nome na pasta e no título da aba
  fundo: 'bg-seeds',                   // cor de fundo da página
  cartao: 'bg-white text-seeds shadow-lg', // classes dos cartões das seções ('' = sem cartão)
  descricao: ['parágrafo 1', 'parágrafo 2'],
  secoes: [
    {
      titulo: 'Marca',
      area: 'md:col-span-4',           // largura na grade de 12 colunas (pode ter md:row-span-2)
      grade: 'grid-cols-2',            // opcional: colunas para várias peças na mesma seção
      pecas: [{ src: '/img/seeds/marca.png', alt: 'descrição da imagem' }],
    },
  ],
}
```

O logo de cada projeto precisa estar em `public/img/<slug>/logo.png`.

## 5. Componentes

### `Hero`
Topo da página principal: menu, título "MEU Portfolio 2026" e a foto.
- O título chega da esquerda e a foto da direita.
- A foto tem quatro camadas: mancha marrom, foto, estrelas e círculo verde. Cada uma tem uma animação de entrada (ver [Animações](#8-animações)).
- **Profundidade com o mouse:** `onMouseMove` grava a posição do mouse nas variáveis CSS `--x` e `--y` do elemento, usando um `useRef`. Cada camada usa `camada(forca)`, que transforma essas variáveis em `translate`. Forças diferentes dão a sensação de profundidade, e a mancha usa força negativa para ir no sentido contrário. Como não usa estado, o movimento do mouse não re-renderiza o componente.
- Com "reduzir movimento" ligado, o efeito do mouse é ignorado.

### `Menu`
Lista de âncoras (`#intro`, `#skills`…) dentro de uma pílula. A rolagem suave vem do `scroll-behavior: smooth` no `index.css`.

### `QuemSou`
- **Colagem:** três imagens posicionadas com `absolute` dentro de uma caixa; chega da esquerda.
- **Título "QUEM EU SOU":** chega da direita.
- **`JanelaPaint`:** imita a janela do Paint do Windows 95 (barra de título, menu, ferramentas e paleta). A área de texto tem altura fixa e `overflow-y-auto overscroll-contain`, então a bio rola só ali dentro. No desktop, `md:-mb-72` faz a janela passar por cima da seção de skills, e a seção fica com `z-20` para ficar na frente.
- **`CursorPixel`:** decoração flutuante (só no desktop).

### `Skills`
- **`CartaoSkill`:** botão com o logo. A variante `ativo:` (hover ou foco) endireita o cartão, sobe um pouco e abre a porcentagem e a barra. A largura da barra vem da variável CSS `--nivel`.
- **Inclinação:** `giro(i)` alterna entre -2,5°, 0° e 2,5°.
- **Onda:** no desktop, `md:even:mt-10` deixa os cartões pares mais baixos.
- **Bilhetes de soft skills:** cada um tem uma cor de `coresSoft` e uma "fita" decorativa.
- **Entrada:** cada lista usa uma `useEntrada` só. Os itens recebem a mesma classe com atrasos diferentes (`animationDelay`), por isso chegam um depois do outro.

### `Projetos`
Janela no estilo do Finder com uma pasta (SVG) por projeto; cada pasta é um `Link` para `/projetos/:slug`. A janela chega da esquerda.

### `Cta`
- Aviso "Achievement Made! The End?" (chega da esquerda).
- Título "Vamos CONSTRUIR juntos?" (sobe de baixo).
- Rodapé com os `contatos`. Links `http` abrem em nova aba; o email usa `mailto:`. Os ícones ficam no objeto `icones`, indexado pelo `nome` do contato.

### `TituloSecao`
Título padrão das seções: palavra pesada em caixa alta e palavra cursiva sobreposta. A palavra cursiva tem `aria-hidden` e é repetida em `sr-only` para o leitor de tela ler o título inteiro. Props: `id`, `forte`, `cursiva`, `className`, `cursivaClassName` e `lado` (de onde chega).

### `Lightbox`
Mostra uma peça em tela cheia. É controlado pelo pai: recebe `pecas`, `indice` (`null` = fechado) e `setIndice`.
- **Teclado:** Esc fecha; ← e → navegam com `girar`, dando a volta no fim e no início da lista.
- **Clique:** clicar no fundo fecha; o clique na imagem não fecha (`stopPropagation`).
- **Enquanto aberto:** trava a rolagem do `body` e põe o foco no botão ×. O `useEffect` desfaz isso quando fecha.

### `IconeSkill`, `Estrela`, `CursorPixel`
SVGs feitos em código, sem arquivos de imagem.
- **`IconeSkill`:** escolhe o logo pelo `nome`; devolve `null` se o nome não existir.
- **`Estrela`:** repassa as props ao `<svg>`.
- **`CursorPixel`:** desenha cada caractere da matriz `linhas` como um quadradinho.

## 6. Páginas

### `Home`
Junta as seções na ordem do protótipo. Se veio de um projeto com `state.secao` (o botão de voltar manda `{ secao: 'projetos' }`), rola até essa seção; senão, volta ao topo.

### `Projeto`
1. Lê o `slug` da URL (`useParams`) e procura o projeto. Se não existir, usa `<Navigate to="/" />`.
2. Ao abrir, rola para o topo e troca o título da aba do navegador; ao sair, restaura o título.
3. **`Abertura`:** tela preta com o logo. Some no fim da animação (`onAnimationEnd`) ou com um clique.
4. **Aside:** botão de voltar, logo, descrição e links para os outros projetos.
5. **Grade:** as seções ficam numa grade de 12 colunas e cada peça é um botão que abre o `Lightbox`.
6. **Estado `aberta`:** guarda o índice da peça aberta. `pecas` junta as peças de todas as seções em sequência, por isso o lightbox navega entre seções.
7. **`key={slug}` no `<main>`:** ao trocar de projeto, a página é recriada e a abertura toca de novo.

## 7. Hook `useEntrada`

```js
const [ref, entrada] = useEntrada(lado = 'esquerda', threshold = 0.3)
```

- Cria um `IntersectionObserver` que observa o elemento da `ref`.
- Antes de aparecer, `entrada` vale `opacity-0`.
- Quando `threshold` (de 0 a 1) do elemento fica visível, `entrada` vira a classe da animação e o observador é desligado, então a animação toca uma vez só.

| `lado` | Classe | Movimento |
| --- | --- | --- |
| `'esquerda'` | `animate-da-esquerda` | da esquerda para a direita |
| `'direita'` | `animate-da-direita` | da direita para a esquerda |
| `'baixo'` | `animate-de-baixo` | de baixo para cima |

Regra usada no site: o elemento chega do lado em que está; o que é centralizado sobe de baixo. Títulos usam `threshold` 0,5, e fotos e componentes usam 0,3.

## 8. Animações

Todas estão em `tailwind.config.js` (`keyframes` + `animation`) e são usadas como classes `animate-*`.

| Classe | Onde | Efeito |
| --- | --- | --- |
| `animate-da-esquerda` / `-da-direita` / `-de-baixo` | títulos, fotos, componentes | entrada deslizando (via `useEntrada`) |
| `animate-mancha` | mancha marrom e círculo verde do topo | cresce girando; a mancha passa de círculo para o formato final |
| `animate-emerge` | foto do topo | sobe de trás da mancha, passa um pouco do ponto e assenta |
| `animate-estrela` | estrelas do topo | entram crescendo e girando, depois giram devagar sem parar |
| `animate-flutua` | cursor de pixel | sobe e desce |
| `animate-surge` | página de projeto, lightbox | aparece com um leve zoom |
| `animate-some` / `animate-logo` | abertura do projeto | fundo preto some e o logo surge |

**Por que as entradas usam `translate` e não `transform`:** várias peças já usam `transform`, como a inclinação do Paint, a inclinação dos cartões e o hover que sobe o cartão. Se a entrada animasse `transform`, apagaria esses efeitos. A propriedade `translate` é independente e se soma a eles. Além disso, as entradas usam preenchimento `backwards`: depois que terminam, deixam de agir no elemento.

**Movimento reduzido:** o `index.css` zera a duração de animações e transições quando o sistema pede "reduzir movimento", e o `Hero` ignora o efeito do mouse.

## 9. Estilos e tema

### Cores (`tailwind.config.js`)

| Nome | Hex | Uso |
| --- | --- | --- |
| `creme` | #F4F0DE | fundo geral, bilhete |
| `cafe` | #3A1F0F | texto principal, títulos |
| `broto` | #B9DA8F | verde claro (título "Quem sou", estrelas, bilhete) |
| `folha` | #A9C982 | fundo do CTA |
| `musgo` | #82A05E | verde dos destaques e das barras |
| `ceu` | #9DC1D8 | bilhete azul |
| `oxy` / `seeds` / `zelo` | #85B2CF / #075056 / #155273 | fundo de cada projeto (cores do Figma) |

### Fontes
Carregadas do Google Fonts no `index.html`: `font-display` (Archivo Black), `font-script` (Pinyon Script), `font-serif` (Playfair Display), `font-rounded` (Sniglet, usada na bio), `font-sans` (Inter) e `font-pixel` (VT323, usada no aviso de conquista).

### Variante `ativo:`
Criada por um plugin no `tailwind.config.js`:

```js
addVariant('ativo', '.group:is(:hover,:focus-within) &')
```

Ela vale quando o mouse está sobre um elemento com a classe `group` ou quando algo dentro dele tem foco. Assim, uma classe só cobre mouse, teclado e toque.

### Classes próprias (`index.css`)

| Classe | O que faz |
| --- | --- |
| `.pautado` | folha de caderno com linhas azuis |
| `.granulado` | textura de ruído por cima da seção |
| `.ceu-nuvens` | céu com nuvens em gradientes |
| `.janela-95` | borda em relevo do Windows 95 |
| `.rolagem-95` | barra de rolagem do Windows 95 (Chrome, Edge e Safari) |
| `.camada` | transição suave das camadas da foto que seguem o mouse |

## 10. Acessibilidade

- **Estrutura:** HTML semântico (`header`, `main`, `section`, `nav`, `footer`) e cada seção ligada ao seu título por `aria-labelledby`.
- **Elementos decorativos:** textos duplicados (palavra cursiva dos títulos) e SVGs decorativos têm `aria-hidden`; o texto completo fica em `sr-only`.
- **Rótulos:** os cartões de skill têm `aria-label` com nome e porcentagem; botões só com ícone (voltar, ampliar, fechar, setas) também têm rótulo.
- **Teclado:** tudo funciona pelo teclado, e o hover das skills também abre com foco.
- **Foco visível:** contorno marrom definido em `:focus-visible`.
- **Lightbox:** é um `dialog` com `aria-modal`, foco no botão de fechar e Esc para sair.
- **Movimento reduzido:** respeitado (ver [Animações](#8-animações)).

## 11. Receitas: tarefas comuns

**Adicionar uma hard skill**
1. Em `conteudo.js`, adicione `{ nome: 'Vue', nivel: 40, icone: 'vue' }` em `hardSkills`.
2. Em `IconeSkill.jsx`, crie um `case 'vue':` que devolve o SVG do logo.

**Adicionar um contato no rodapé**
1. Adicione `{ nome: 'Behance', url: 'https://...' }` em `contatos`.
2. Em `Cta.jsx`, adicione o caminho do ícone no objeto `icones` com a mesma chave (`Behance`), num `viewBox` de 0 0 16 16.

**Adicionar um projeto**
1. Crie a pasta `public/img/<slug>/` com `logo.png` e as peças.
2. Adicione o objeto em `projetos` (formato na [seção 4](#formato-de-um-projeto)).
3. Se quiser uma cor de fundo nova, crie a cor em `tailwind.config.js` e use em `fundo`.

A pasta aparece sozinha na janela "Recente" e a rota `/projetos/<slug>` passa a existir.

**Mudar a bio**
Edite `bio` em `conteudo.js`. Para destacar um trecho em verde, troque o texto por `{ destaque: 'trecho' }` dentro do parágrafo.

**Animar um novo elemento ao rolar**
```jsx
const [ref, entrada] = useEntrada('direita')
return <div ref={ref} className={`${entrada} ...`}>...</div>
```

## 12. Decisões e cuidados

- **Sem API e sem estado global:** o conteúdo é estático e fica num arquivo só, o que basta para um portfólio.
- **Estado só onde precisa:** a peça aberta no lightbox, a abertura do projeto e a visibilidade em `useEntrada`. O hover das skills é só CSS (variante `ativo:`), e o efeito do mouse no topo usa `useRef`, sem re-renderizar.
- **Reinicie o `npm run dev`** ao mudar o `tailwind.config.js`: o servidor não recarrega a configuração sozinho, e variantes e animações novas não aparecem até reiniciar.
- **Classes completas no código:** o Tailwind só gera classes que aparecem escritas por inteiro nos arquivos. Por isso as classes de projeto (`bg-seeds`…) ficam completas em `conteudo.js`, e não montadas como `` `bg-${slug}` ``.
- **Personagens de terceiros** presentes no Figma (de jogos e animações) ficaram de fora por direitos autorais.
