---
title: Saiko System
summary: Aplicativo web para a Saiko Pesca consultar preços pela câmera do celular, manter o catálogo e pedir e imprimir etiquetas.
status: Em desenvolvimento
order: 2
stack: [TypeScript, React, Vite, Tailwind CSS, Fastify, Prisma, PostgreSQL, Zod]
repo: https://github.com/douglasshinzato/saiko-system
cover: ./pedidos.png
coverAlt: Tela de pedidos de etiquetas, com três pedidos pendentes e os botões para concluir ou cancelar
---

## O problema

No balcão da Saiko Pesca, descobrir o preço de um produto depende de consulta manual, anotações e mensagens internas. Os pedidos de etiqueta de preço seguem um caminho separado.

## A solução

Estou desenvolvendo o Saiko System para que os vendedores leiam o código de barras pela câmera do celular e vejam o preço, a descrição e as variações do produto. Quando a câmera não ajuda, dá para digitar o código.

![Tela do scanner no celular, com o preço de uma mochila e o botão para pedir etiqueta](./scanner.png)

Da mesma tela, a pessoa pede a etiqueta, com ou sem reajuste. Quem administra vê todos os pedidos, imprime as etiquetas e conclui. Ao concluir um pedido com reajuste, o preço do catálogo é atualizado.

![Catálogo de produtos, com marca, nome, categoria e ações](./produtos.png)

O app pode ser instalado no celular e no computador.

## Decisões técnicas

- **Impressão sem expor a rede da loja.** A API fica na internet e não alcança a impressora. Um programa em um computador da loja pergunta à API se há etiquetas e as envia à impressora pela rede local, sem abrir portas no roteador.
- **Permissões no servidor.** A diferença entre administrador e colaborador é conferida na API, e não só escondida na tela.
- **Ações simultâneas.** Dois cadastros iguais enviados ao mesmo tempo criam um produto só, e duas mudanças de preço ficam em sequência no histórico. Testes automatizados cobrem esses casos.
- **Um código, um produto.** O banco impede que o mesmo código de barras aponte para dois itens.

## Qualidade

O projeto tem testes da API com um PostgreSQL de verdade, testes das telas e um teste de ponta a ponta, do cadastro do produto ao pedido concluído. Eles rodam no GitHub Actions a cada pull request.

Também mantenho um [registro dos problemas resolvidos](https://github.com/douglasshinzato/saiko-system/blob/main/bugs-resolvidos.md), com sintoma, causa e solução de cada um.

## Situação atual

O projeto está em desenvolvimento. Hoje a loja faz os pedidos de etiquetas no [Price Tagger](/projects/price-tagger). O Saiko System já tem essa parte, ligada ao catálogo.

*As imagens usam dados fictícios.*
