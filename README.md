# shinzato.dev

Portfólio de Douglas Shinzato, publicado em [shinzato-dev.vercel.app](https://shinzato-dev.vercel.app).

Site estático feito com [Astro](https://astro.build), TypeScript e Tailwind CSS. As páginas não enviam JavaScript ao navegador.

## Como executar

Requer Node.js 22.23.4 ou superior.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # confere os tipos e gera o site em dist/
npm run preview  # abre o site gerado
```

## Como adicionar um projeto

1. Crie uma pasta em `src/content/projects`. O nome dela vira o endereço: `meu-projeto` fica em `/projects/meu-projeto`.
2. Coloque as imagens na pasta e crie um `index.md`:

```md
---
title: Meu Projeto
summary: O que ele faz, em uma frase.
status: Em desenvolvimento # ou Em produção
order: 3
stack: [TypeScript, React]
repo: https://github.com/douglasshinzato/meu-projeto
cover: ./capa.png
coverAlt: Descrição da imagem de capa
---

## O problema
```

O projeto aparece no início e na lista, na posição definida em `order`. A capa também vira a imagem de compartilhamento da página, então use uma com pelo menos 1200 x 630 pixels.

## Estrutura

```text
public/            # ícone e imagem de compartilhamento padrão
src/
├── components/    # partes das páginas
├── content/       # projetos, em Markdown
├── layouts/       # HTML comum e metadados
├── lib/           # contatos e consulta dos projetos
├── pages/         # rotas
└── styles/        # tema e estilos globais
```

## Publicação

A Vercel publica a `main` a cada push e cria uma prévia para cada pull request. Ao mudar de domínio, atualize `site` em `astro.config.mjs`: os endereços do sitemap e do compartilhamento saem dali.
