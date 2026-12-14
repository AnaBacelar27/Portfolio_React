**Site no ar:** https://portfolio-react-ecru-seven.vercel.app/

# Meu Portfólio 2026 · Ana Beatriz Bacelar

Portfólio pessoal (sem API) feito com **React 19, Vite e Tailwind CSS 4**, a partir do arquivo do Figma **"Tech X - Ana Beatriz Bacelar"** (página *Portfolio*), seguindo as telas e as interações do protótipo.

O código segue o que foi visto em aula: componentes em `function` com `export default` no fim, props desestruturadas, componentes sem estado (stateless) para o que só mostra dados e `useState` para o que muda na tela (projeto aberto, peça ampliada, abertura e posição do mouse).

A documentação técnica completa (arquitetura, componentes, estado, animações e como editar o conteúdo) está em **[DOCUMENTACAO.md](DOCUMENTACAO.md)**.

## Telas

O site tem duas telas. Qual delas aparece é decidido pelo estado `projetoAberto` do `App`.

| Tela | Conteúdo (Figma) |
| --- | --- |
| Página principal | **main**: "Meu Portfolio 2026", "Quem eu sou", "Minhas skills", "Meus projetos" e "Vamos construir juntos?" |
| Projeto Oxycamp | **oxycamp**: perfil, pins, ícones, stickers, banner, flyer e carrossel |
| Projeto Seeds | **seeds**: marca, crachá, material da feira do empreendedor e post do processo seletivo |
| Projeto Zelo | **zelo**: cartão de visitas e apresentação de pitch |

## Interações

- **Menu em pílula** (intro · skills · projetos · cta): rola suavemente até cada seção.
- **Foto do topo**: a mancha cresce, a foto sobe de trás dela e as estrelas giram até o lugar; depois as camadas acompanham o mouse (efeito de profundidade).
- **Entrada ao rolar**: títulos, fotos e componentes chegam deslizando do lado em que ficam (esquerda ou direita) conforme a página rola; o título final, centralizado, sobe de baixo. É feito só com CSS (`animation-timeline: view()`).
- **Janela do Paint**: traz a bio, invade a seção de skills como no protótipo e rola só por dentro.
- **Hard skills**: em repouso o cartão mostra só o logo; com o mouse em cima ele se endireita e mostra a porcentagem e a barra (no celular, com um toque).
- **Soft skills**: bilhetes coloridos com fita.
- **Projetos**: janela "Recente" com uma pasta por projeto.
- **Abertura do projeto**: tela preta com o logo surgindo (clique para pular).
- **Peças dos projetos**: clique para ampliar (lightbox com ← → e Esc).
- **Seta de voltar**: retorna para a página principal já na seção de projetos.
- **"Achievement Made! The End?"**: aviso que desliza para dentro na última seção.
- **Rodapé**: links para GitHub, LinkedIn e email.

Quem ativa "reduzir movimento" no sistema vê o site sem essas animações.

## Como rodar

```bash
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | build de produção em `dist/` |
| `npm run preview` | serve o build localmente |
| `npm run lint` | verifica o código com o oxlint |

## Deploy

Como o site é uma página só (as telas trocam pelo estado, sem rotas na URL), basta publicar a pasta `dist/` gerada pelo `npm run build` na Vercel ou na Netlify, sem configuração extra.

## Imagens

Todas as imagens em `public/img/` foram exportadas do arquivo do Figma: as fotos da página principal, os logos e as peças de cada projeto.
