<div align="center">

# ★ Sigmetrics ★

**Qual o melhor destino do seu Pokémon?**

Avaliador para o Poke Sigma Idle: compara a forma atual com cada evolução e indica o melhor caminho.

[![CI](https://github.com/v2Kamikaze/sigmetrics/actions/workflows/ci.yml/badge.svg)](https://github.com/v2Kamikaze/sigmetrics/actions/workflows/ci.yml)
[![Versão](https://img.shields.io/github/v/release/v2Kamikaze/sigmetrics?label=vers%C3%A3o)](https://github.com/v2Kamikaze/sigmetrics/releases)

### [Abrir o app](https://v2kamikaze.github.io/sigmetrics/)

<img src="docs/screenshots/inicio.png" alt="Escolha da espécie e dados do exemplar" width="820">

</div>

## O que ele faz

- **Melhor caminho:** manter ou evoluir, com os motivos.
- **Comparação lado a lado:** atributos, POWER, genética e encaixe dos IVs de cada forma.
- **Exemplar completo:** raridade, shiny, nível, natureza e IVs.
- **Condições de evolução:** evoluções que dependem de Ataque x Defesa são filtradas pelos dados.

## Telas

<div align="center">

<img src="docs/screenshots/veredito.png" alt="Veredito e tabela de comparação" width="820">

<img src="docs/screenshots/celular.png" alt="Versão para celular" width="300">

</div>

## O que é estimativa

A nota e o encaixe dos IVs são estimativas do Sigmetrics, não regras do jogo. As fórmulas foram lidas da wiki e não foram conferidas no jogo. As evoluções seguem a regra dos jogos tradicionais.

## Rodando localmente

Precisa de Node 24.

```bash
npm install
npm run dev      # desenvolvimento
npm test         # testes dos cálculos
npm run lint     # Biome
npm run build    # gera dist/
```

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `src/engine` | cálculos e recomendações, sem dependência da interface |
| `src/ui` | componentes React, divididos por contexto |
| `data` | espécies, tiers e evoluções |
| `public/sprites` | imagens servidas localmente |

## Versões

A cada mudança, suba a versão (`npm version patch --no-git-tag-version`) e anote no [CHANGELOG](CHANGELOG.md). Na `main`, a CI publica no GitHub Pages e cria a release `vX.Y.Z`. Os commits seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br/).

## Créditos

- Atributos e tiers: [wiki do Sigma](https://wiki.poke.sigmaproject.online)
- Evoluções: [PokeAPI](https://github.com/PokeAPI/pokeapi)
- Sprites: [PokeAPI/sprites](https://github.com/PokeAPI/sprites) e wiki do Sigma

Pokémon pertence à Nintendo e à Game Freak.
