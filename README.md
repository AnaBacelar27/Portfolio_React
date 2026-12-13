# Meu Portfólio 2026 · Ana Beatriz Bacelar

Portfólio pessoal (sem API) feito com **React 19, Vite, Tailwind CSS 3 e React Router 7**, a partir do arquivo do Figma **"Tech X - Ana Beatriz Bacelar"** (página *Portfolio*), seguindo as telas e as interações do protótipo.

A documentação técnica completa (arquitetura, componentes, hooks, animações e como editar o conteúdo) está em **[DOCUMENTACAO.md](DOCUMENTACAO.md)**.

## Telas

| Rota | Tela do Figma |
| --- | --- |
| `/` | **main**: "Meu Portfolio 2026", "Quem eu sou", "Minhas skills", "Meus projetos" e "Vamos construir juntos?" |
| `/projetos/oxycamp` | **oxycamp**: perfil, pins, ícones, stickers, banner, flyer e carrossel |
| `/projetos/seeds` | **seeds**: marca, crachá, material da feira do empreendedor e post do processo seletivo |
| `/projetos/zelo` | **zelo**: cartão de visitas e apresentação de pitch |

## Interações

- **Menu em pílula** (intro · skills · projetos · cta): rola suavemente até cada seção.
- **Foto do topo**: a mancha cresce, a foto sobe de trás dela e as estrelas giram até o lugar; depois as camadas acompanham o mouse (efeito de profundidade).
- **Entrada ao rolar**: títulos, fotos e componentes chegam deslizando do lado em que ficam (esquerda ou direita); o título final, centralizado, sobe de baixo.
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

Ao mudar o `tailwind.config.js` com o `npm run dev` rodando, reinicie o servidor.

## Deploy

`vercel.json` (Vercel) e `public/_redirects` (Netlify) já mandam todas as rotas para o `index.html`, então abrir `/projetos/seeds` direto pelo link funciona.

## Imagens

Todas as imagens em `public/img/` foram exportadas do arquivo do Figma: as fotos da página principal, os logos e as peças de cada projeto.
