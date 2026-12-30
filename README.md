# bf.

Portfólio pessoal de Bernardo Filipe, desenvolvedor full-stack. A marca é um fio: ele desenha a tela, passa pela trajetória e chega ao banco.

## Stack

- **Next.js 16** (App Router, Turbopack), React 19 e TypeScript
- **Tailwind CSS v4**, com as cores e fontes da marca em `src/app/globals.css`
- **next-intl**: pt-BR sem prefixo, `/en` e `/es`
- **MDX** para anotações e projetos, em `content/`
- **Shiki** para o código, com tema próprio em `src/lib/code-theme.ts`
- **Playwright** (testes e2e) e **Biome** (lint e formatação), com husky e lint-staged

## Onde fica cada coisa

```
content/
  posts/<slug>.<idioma>.mdx      # anotações
  projects/<slug>.<idioma>.mdx   # projetos (hidden: true guarda sem publicar)
src/
  i18n/messages/                 # textos da interface nos três idiomas
  lib/data.ts                    # perfil e anotações escolhidas para a home
  lib/career.ts                  # trajetória
  app/globals.css                # cores, fontes, trama e movimento
  app/_components/thread.tsx     # os trechos do fio
```

Depois de mexer em `content/`, rode `pnpm content:build` (o build já faz isso).

## Regras do visual

- Tema escuro único. A trama (`public/trama.svg`) fica só no fundo da página e no menu.
- Um botão cheio por seção; os outros são contorno.
- O fio desenha com a rolagem, em CSS puro. O parallax fica só na home e nunca desloca o fio.
- Com movimento reduzido, ou em navegador sem suporte, tudo aparece pronto.

## Rodando

```bash
pnpm install
pnpm dev          # servidor local
pnpm build        # build de produção
pnpm lint         # biome
pnpm typecheck    # tsc --noEmit
pnpm test:e2e     # playwright
```
