# Documentação técnica

Guia do código do portfólio: como ele está organizado, o que cada parte faz e como mudar o conteúdo. Para rodar o projeto, veja o [README](README.md).

O código foi escrito seguindo o que vimos em aula (Aulas 6, 2 e 3). Cada arquivo tem um comentário no topo do componente explicando o que ele faz.

## Sumário

1. [Tecnologias](#1-tecnologias)
2. [O jeito da aula](#2-o-jeito-da-aula)
3. [Estrutura de pastas](#3-estrutura-de-pastas)
4. [Como a página é montada](#4-como-a-página-é-montada)
5. [Conteúdo (`data/conteudo.js`)](#5-conteúdo-dataconteudojs)
6. [Componentes sem estado](#6-componentes-sem-estado)
7. [Componentes com estado (`useState`)](#7-componentes-com-estado-usestate)
8. [Trocar de tela sem rotas](#8-trocar-de-tela-sem-rotas)
9. [Animações](#9-animações)
10. [Estilos e tema (Tailwind 4)](#10-estilos-e-tema-tailwind-4)
11. [Acessibilidade](#11-acessibilidade)
12. [Receitas: tarefas comuns](#12-receitas-tarefas-comuns)
13. [Decisões e cuidados](#13-decisões-e-cuidados)

## 1. Tecnologias

| Tecnologia | Para quê |
| --- | --- |
| React 19 | componentes, props e `useState` |
| Vite 8 | servidor de desenvolvimento e build (`npm create vite@latest`) |
| Tailwind CSS 4 | estilos, instalado com o plugin `@tailwindcss/vite` e `@import "tailwindcss"`, como na Aula 2 |
| oxlint | verificação do código (`npm run lint`) |

Só há duas dependências de produção: `react` e `react-dom`. Não há bibliotecas de rotas nem de animação.

## 2. O jeito da aula

| Assunto da aula | Onde aparece no portfólio |
| --- | --- |
| Componente = `function Nome()` e `export default Nome` no fim | todos os arquivos `.jsx` |
| Um componente por arquivo, import com `.jsx` | `import CartaoSkill from './CartaoSkill.jsx'` |
| Props desestruturadas, só leitura | `function CartaoSkill({ nome, nivel, icone, giro })` |
| Valor padrão de prop | `TituloSecao({ ..., lado = 'esquerda' })` |
| Spread de props | `<CartaoSkill key={skill.nome} giro={giro(i)} {...skill} />` e `<svg {...props}>` no `Estrela` |
| Função passada como prop | `aoAbrirProjeto`, `aoVoltar`, `aoFechar`, `aoMudar` |
| `map` com `key` (id, não índice) | skills, projetos, peças, contatos |
| Condicional com `if` antes do return | `Abertura`, `Lightbox` (`return null`) |
| Condicional com ternário | `App` (Home ou Projeto), `CursorPixel`, logo do Zelo |
| Mapa de classes completas do Tailwind | `entradas` em `TituloSecao`, `coresSoft` em `Skills` |
| Eventos `onClick={funcao}` e `onClick={() => f(x)}` | pastas, peças, setas do lightbox |
| `useState` | `App`, `Projeto`, `Abertura`, `Hero` |
| Componentes sem estado (stateless) | `Home`, `QuemSou`, `JanelaPaint`, `Skills`, `CartaoSkill`, `Projetos`, `Cta`, `TituloSecao`, `Lightbox`, `Menu`, `Estrela`, `CursorPixel`, `IconeSkill` |
| Fragment, `{}` com expressões, `className`, `style={{}}` | em todo o JSX |

## 3. Estrutura de pastas

```
portfolio/
├── index.html              ← tem a <div id="root"> e as fontes do Google
├── vite.config.js          ← plugins do React e do Tailwind
├── public/img/             ← imagens exportadas do Figma
└── src/
    ├── main.jsx            ← createRoot(...).render(<StrictMode><App /></StrictMode>)
    ├── App.jsx             ← estado projetoAberto: decide qual página aparece
    ├── index.css           ← @import "tailwindcss", tema, animações e classes próprias
    ├── data/conteudo.js    ← todos os textos, skills e projetos
    ├── pages/
    │   ├── Home.jsx        ← página principal (junta as seções)
    │   └── Projeto.jsx     ← página de um projeto (estado da peça ampliada)
    └── components/
        ├── Hero.jsx        ← topo; estado da posição do mouse
        ├── Menu.jsx
        ├── Estrela.jsx
        ├── QuemSou.jsx
        ├── JanelaPaint.jsx
        ├── CursorPixel.jsx
        ├── Skills.jsx
        ├── CartaoSkill.jsx
        ├── IconeSkill.jsx
        ├── Projetos.jsx
        ├── Cta.jsx
        ├── TituloSecao.jsx
        ├── Abertura.jsx    ← abertura do projeto; estado visivel
        └── Lightbox.jsx
```

## 4. Como a página é montada

```
index.html → main.jsx → App
                         ├── Home                      (projetoAberto = null)
                         │    ├── Hero → Menu, Estrela
                         │    ├── QuemSou → JanelaPaint, CursorPixel
                         │    ├── Skills → TituloSecao, CartaoSkill → IconeSkill
                         │    ├── Projetos → TituloSecao
                         │    └── Cta
                         └── Projeto                   (projetoAberto = um projeto)
                              ├── Abertura
                              └── Lightbox
```

Os dados descem por props (de pai para filho). Quando um filho precisa avisar o pai, por exemplo "abriram um projeto", ele chama uma função que recebeu por props.

## 5. Conteúdo (`data/conteudo.js`)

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
  slug: 'seeds',                       // pasta public/img/seeds e chave do projeto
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

## 6. Componentes sem estado

Só recebem props e devolvem JSX. Mostram sempre a mesma coisa para as mesmas props.

### `Home({ aoAbrirProjeto })`
Junta as seções na ordem do protótipo e repassa `aoAbrirProjeto` para `Projetos`.

### `Menu()`
Menu em pílula do topo: um `map` em `menu` que vira âncoras `#id`.

### `QuemSou()` e `JanelaPaint()`
Colagem de fotos, título "Quem eu sou" e a janela do Paint com a bio. Na bio, cada parágrafo é uma lista; um ternário escolhe entre texto comum e `<strong>` verde (`{ destaque }`). No computador a janela invade a seção de skills (`md:-mb-72`).

### `Skills()` e `CartaoSkill({ nome, nivel, icone, giro })`
`Skills` faz o `map` em `hardSkills` e passa cada skill com spread (`{...skill}`) mais o `giro` (inclinação). O cartão mostra a porcentagem e a barra com o mouse em cima ou com foco: isso é CSS (variante `ativo:`), não precisa de estado.

### `Projetos({ aoAbrirProjeto })`
Janela "Recente" do Finder com uma pasta por projeto. Cada pasta é um botão: `onClick={() => aoAbrirProjeto(p)}`.

### `Cta()`
Aviso "Achievement Made!", título "Vamos construir juntos?" e rodapé com os `contatos`.

### `TituloSecao({ id, forte, cursiva, className, cursivaClassName, lado = 'esquerda' })`
Título com palavra forte e palavra cursiva por cima. `lado` escolhe a classe de entrada num mapa de classes completas (`entradas`).

### `Lightbox({ pecas, numero, aoFechar, aoMudar })`
Peça ampliada em tela cheia. Não guarda estado: quem sabe qual peça está aberta é a página `Projeto`. Se `numero` for `null`, devolve `null` (não aparece). Esc fecha e ← → trocam a peça (`onKeyDown`); clicar fora fecha.

### `IconeSkill({ nome, className })`, `Estrela(props)`, `CursorPixel({ className })`
Desenhos em SVG. `IconeSkill` escolhe o logo com `switch`; `Estrela` repassa todas as props com spread; `CursorPixel` transforma um desenho em texto em quadradinhos.

## 7. Componentes com estado (`useState`)

| Componente | Estado | Começa com | Muda quando |
| --- | --- | --- | --- |
| `App` | `projetoAberto` | `null` | abre um projeto ou clica em voltar |
| `Projeto` | `aberta` (número da peça) | `null` | clica numa peça, nas setas, em Esc ou fora |
| `Abertura` | `visivel` | `true` | a animação termina ou alguém clica |
| `Hero` | `mouse` (`{ x, y }`) | `{ x: 0, y: 0 }` | o mouse se mexe sobre o topo |

Exemplo do `Projeto`:

```jsx
const [aberta, setAberta] = useState(null)

function abrirPeca(numero) {
  setAberta(numero)
}

function mudarPeca(passo) {
  setAberta((aberta + passo + pecas.length) % pecas.length)
}

<Lightbox pecas={pecas} numero={aberta} aoFechar={fecharPeca} aoMudar={mudarPeca} />
```

O estado mora no pai (`Projeto`) e o filho (`Lightbox`) só recebe o valor e as funções. Esse padrão aparece no site todo.

## 8. Trocar de tela sem rotas

Em vez de uma biblioteca de rotas, o `App` usa um estado booleano no estilo da Aula 3 ("duas telas com ternário"):

```jsx
const [projetoAberto, setProjetoAberto] = useState(null)

return projetoAberto ? (
  <Projeto key={projetoAberto.slug} projeto={projetoAberto} aoAbrirProjeto={abrirProjeto} aoVoltar={voltar} />
) : (
  <Home aoAbrirProjeto={abrirProjeto} />
)
```

- `abrirProjeto(projeto)` guarda o projeto, troca o título da aba e volta para o topo.
- `voltar()` limpa o estado e rola até a seção de projetos.
- `key={projetoAberto.slug}`: ao ir de um projeto para outro, o React recria a página, então a abertura toca de novo e o lightbox começa fechado.

## 9. Animações

As animações ficam no `index.css`, dentro do `@theme` (variáveis `--animate-*` e `@keyframes`), e são usadas como classes `animate-*`.

| Classe | Onde | Efeito |
| --- | --- | --- |
| `animate-da-esquerda` / `-da-direita` | título e foto do topo | entrada deslizando ao abrir o site |
| `entra-esquerda` / `entra-direita` / `entra-baixo` | títulos, fotos e componentes das outras seções | entrada deslizando conforme a página rola |
| `animate-mancha` | mancha marrom e círculo verde do topo | cresce girando; a mancha passa de círculo para o formato final |
| `animate-emerge` | foto do topo | sobe de trás da mancha, passa um pouco do ponto e assenta |
| `animate-estrela` | estrelas do topo | entram crescendo e girando, depois giram devagar sem parar |
| `animate-flutua` | cursor de pixel | sobe e desce |
| `animate-surge` | página de projeto, lightbox | aparece com um leve zoom |
| `animate-some` / `animate-logo` | abertura do projeto | fundo preto some e o logo surge |

**Entrada ao rolar só com CSS:** as classes `entra-*` usam `animation-timeline: view()`. A animação anda conforme o elemento entra na tela, sem JavaScript e sem estado. Em navegadores que ainda não têm esse recurso o elemento simplesmente aparece no lugar.

**Por que as entradas usam `translate` e não `transform`:** várias peças já usam `transform` (inclinação do Paint e dos cartões, hover que sobe o cartão). A propriedade `translate` é independente e se soma a elas.

**Movimento reduzido:** o `index.css` desliga as animações quando o sistema pede "reduzir movimento", e o `Hero` ignora o mouse.

## 10. Estilos e tema (Tailwind 4)

Como na Aula 2, o Tailwind entra pelo plugin do Vite e uma linha no CSS:

```js
// vite.config.js
plugins: [react(), tailwindcss()]
```

```css
/* index.css */
@import "tailwindcss";
```

### Cores (`@theme` no `index.css`)

Cada `--color-nome` vira classes prontas (`bg-cafe`, `text-cafe`...).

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
Carregadas do Google Fonts no `index.html` e declaradas no `@theme`: `font-display` (Archivo Black), `font-script` (Pinyon Script), `font-serif` (Playfair Display), `font-rounded` (Sniglet, usada na bio), `font-sans` (Inter) e `font-pixel` (VT323, usada no aviso de conquista).

### Variante `ativo:`

```css
@custom-variant ativo (.group:is(:hover, :focus-within) &);
```

Funciona como `hover:`, mas vale também com o foco do teclado ou com um toque no celular. Uma classe só cobre os três casos.

### Classes próprias (`index.css`)

| Classe | O que faz |
| --- | --- |
| `.pautado` | folha de caderno com linhas azuis |
| `.granulado` | textura de ruído por cima da seção |
| `.ceu-nuvens` | céu com nuvens em gradientes |
| `.janela-95` | borda em relevo do Windows 95 |
| `.rolagem-95` | barra de rolagem do Windows 95 (Chrome, Edge e Safari) |
| `.camada` | transição suave das camadas da foto que seguem o mouse |

## 11. Acessibilidade

- **Estrutura:** HTML semântico (`header`, `main`, `section`, `nav`, `footer`) e cada seção ligada ao seu título por `aria-labelledby`.
- **Elementos decorativos:** textos duplicados (palavra cursiva dos títulos) e SVGs decorativos têm `aria-hidden`; o texto completo fica em `sr-only`.
- **Rótulos:** os cartões de skill têm `aria-label` com nome e porcentagem; botões só com ícone (voltar, ampliar, fechar, setas) também têm rótulo.
- **Teclado:** tudo funciona pelo teclado, e o hover das skills também abre com foco.
- **Foco visível:** contorno marrom definido em `:focus-visible`.
- **Lightbox:** é um `dialog` com `aria-modal`, foco no botão de fechar e Esc para sair.
- **Movimento reduzido:** respeitado (ver [Animações](#9-animações)).

## 12. Receitas: tarefas comuns

**Adicionar uma hard skill**
1. Em `conteudo.js`, adicione `{ nome: 'Vue', nivel: 40, icone: 'vue' }` em `hardSkills`.
2. Em `IconeSkill.jsx`, crie um `case 'vue':` que devolve o SVG do logo.

**Adicionar um contato no rodapé**
1. Adicione `{ nome: 'Behance', url: 'https://...' }` em `contatos`.
2. Em `Cta.jsx`, adicione o caminho do ícone no objeto `icones` com a mesma chave (`Behance`), num `viewBox` de 0 0 16 16.

**Adicionar um projeto**
1. Crie a pasta `public/img/<slug>/` com `logo.png` e as peças.
2. Adicione o objeto em `projetos` (formato na [seção 5](#formato-de-um-projeto)).
3. Se quiser uma cor de fundo nova, crie `--color-nome` no `@theme` do `index.css` e use `bg-nome` em `fundo`.

A pasta aparece sozinha na janela "Recente".

**Mudar a bio**
Edite `bio` em `conteudo.js`. Para destacar um trecho em verde, troque o texto por `{ destaque: 'trecho' }` dentro do parágrafo.

**Animar um novo elemento ao rolar**
```jsx
<div className="entra-direita ...">...</div>
```

## 13. Decisões e cuidados

- **Sem API e sem estado global:** o conteúdo é estático e fica num arquivo só.
- **Estado só onde a tela muda:** projeto aberto, peça ampliada, abertura e mouse. O resto é stateless.
- **O estado mora no pai:** `Lightbox` e `Projetos` não guardam nada; recebem valores e funções por props.
- **Classes completas no código:** o Tailwind só gera classes escritas por inteiro nos arquivos. Por isso as classes de projeto (`bg-seeds`…) e as de entrada (`entra-esquerda`…) ficam completas, e não montadas como `` `bg-${slug}` ``.
- **Sem rotas na URL:** as telas trocam pelo estado. O botão "voltar" do navegador sai do site; use a seta ← da página do projeto.
- **Personagens de terceiros** presentes no Figma (de jogos e animações) ficaram de fora por direitos autorais.
