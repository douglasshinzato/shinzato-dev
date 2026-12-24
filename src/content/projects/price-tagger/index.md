---
title: Price Tagger
summary: Sistema de pedidos de etiquetas de preço que substituiu o papel e a caneta na loja onde trabalho.
order: 2
stack: [TypeScript, Next.js, React, Supabase, Tailwind CSS, Zod]
repo: https://github.com/douglasshinzato/price-tagger
cover: ./pendentes.png
coverAlt: Painel de administração com três pedidos de etiquetas pendentes
---

## O problema

Na loja, os pedidos de etiqueta de preço eram feitos com caneta e papel. Título, preço e quantidade saíam errados com facilidade.

## A solução

Criei o Price Tagger para mim e meus colegas. Cada pessoa registra o produto, o preço, a quantidade e se há reajuste, e acompanha o andamento do pedido.

![Formulário de novo pedido, com nome do produto, preço atual, reajuste e quantidade](./novo-pedido.png)

Quem administra vê os pedidos pendentes, consulta o histórico e conclui ou cancela cada um. Quando há reajuste, o sistema calcula o novo preço.

![Detalhes de um pedido com o cálculo do novo preço](./detalhes.png)

## Decisões técnicas

- **Acesso por função.** Funcionários e administradores entram em áreas diferentes, com as rotas protegidas no servidor.
- **Regras repetidas no servidor.** As ações validam os dados com Zod e conferem quem fez o pedido antes de alterar qualquer coisa. Só pedidos pendentes podem ser editados ou cancelados.
- **Supabase no lugar de uma API própria.** Login, recuperação de senha e banco já vêm prontos, o que deixou o foco no fluxo dos pedidos.

## O que veio depois

O Price Tagger não conhecia o catálogo: o nome e o preço eram digitados a cada pedido. O [Saiko System](/projects/saiko-system) nasceu com um catálogo e um leitor de código de barras e, depois, incorporou os pedidos de etiquetas.

*As imagens usam dados fictícios.*
