---
title: Price Tagger
summary: Sistema de pedidos de etiquetas de preço que substituiu o papel e a caneta na Saiko Pesca, loja onde trabalho. Uma equipe de 5 pessoas o usa todos os dias.
status: Em produção
order: 1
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

Quem administra vê os pedidos pendentes, consulta o histórico e conclui ou cancela cada um. Quando há reajuste, o sistema calcula o novo preço. O histórico pode ser pesquisado e virou a referência da equipe para consultar preços anteriores.

![Detalhes de um pedido com o cálculo do novo preço](./detalhes.png)

## Resultado

- Usado diariamente por uma equipe de 5 pessoas.
- Mais de 1.000 etiquetas processadas.
- Pedidos em papel substituídos por um fluxo com status e histórico.

## Um problema real em produção

Com o tempo, novos pedidos passaram a ser gravados no banco, mas não apareciam na lista de pendentes nem no histórico. A causa era o limite padrão de 1.000 linhas por consulta do Supabase. Passei a buscar os pendentes separadamente e a paginar o histórico, e o fluxo voltou ao normal.

## Decisões técnicas

- **Acesso em duas camadas.** Funcionários e administradores entram em áreas diferentes, com as rotas protegidas no servidor. No banco, as regras do PostgreSQL (Row Level Security) limitam o que cada pessoa vê e altera.
- **Regras repetidas no servidor.** As ações validam os dados com Zod e conferem quem fez o pedido antes de alterar qualquer coisa. Só pedidos pendentes podem ser editados ou cancelados.
- **Supabase no lugar de uma API própria.** Login, recuperação de senha e banco já vêm prontos, o que deixou o foco no fluxo dos pedidos.

## Próximo passo

O Price Tagger não tem um catálogo: o nome e o preço são digitados a cada pedido. O [Saiko System](/projects/saiko-system), em desenvolvimento, reúne o catálogo, o leitor de código de barras e os pedidos de etiquetas.

*As imagens usam dados fictícios.*
