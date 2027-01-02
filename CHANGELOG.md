# Changelog

As versões seguem [SemVer](https://semver.org/lang/pt-BR/).

## 0.17.3 - 2027-01-02

- Limpa comentários repetidos (sem mudança na tela).

## 0.17.2 - 2027-01-02

- Limites das recomendações reunidos em um arquivo (sem mudança na tela).

## 0.17.1 - 2027-01-02

- Contas reunidas em src/engine/calc (sem mudança na tela).

## 0.17.0 - 2027-01-02

- Tutorial com imagens marcando onde clicar, com versões para computador e celular.

## 0.16.0 - 2027-01-02

- Logo novo em pixel art, também no ícone da aba.
- Imagem de compartilhamento e telas do README atualizadas.

## 0.15.0 - 2027-01-02

- A tier list agrupa por tier, em vez de multiplicador.

## 0.14.4 - 2027-01-02

- Os números da fórmula viraram constantes com nome (sem mudança na tela).

## 0.14.3 - 2027-01-02

- Com duas cartas, as duas ficam grandes.
- Com três ou mais, as cartas alinham com as bordas da página.

## 0.14.2 - 2027-01-02

- Organiza os tipos das props dos componentes (sem mudança na tela).
- Regra de lint: props de componente sempre num tipo com nome.

## 0.14.1 - 2027-01-02

- Nos golpes, "bate dobrado" virou "vantagem contra".

## 0.14.0 - 2027-01-02

- Tipos em português nas cartas, golpes, fraquezas e filtros.
- Quando há uma só carta, ela fica mais larga.

## 0.13.4 - 2027-01-02

- Explicações nos golpes: físico, especial, tipo, força e recarga.

## 0.13.3 - 2027-01-02

- Golpes em forma de tabela, com tipo, força e recarga em colunas.
- As cartas têm largura máxima e ficam centralizadas, inclusive quando há uma só.

## 0.13.2 - 2027-01-02

- Os multiplicadores aparecem escritos como Normal e Shiny, com explicação na tier list.

## 0.13.1 - 2027-01-02

- Pokémon sem evolução aparece só com o nome, sem "Manter como".

## 0.13.0 - 2027-01-02

- Tutorial mais completo: PvE e PvP, números da carta, golpes, fraquezas e tier list.

## 0.12.0 - 2027-01-02

- Cada carta mostra contra o que o Pokémon é fraco, resistente e imune, com o quanto ao passar o mouse ou tocar.
- Botão para copiar o link do exemplar.
- A tier list lembra os filtros ao voltar.

## 0.11.0 - 2027-01-02

- Tela de tier list agrupada por multiplicador, com filtros por região, tipo e função.
- Busca por número da Pokédex, com aviso quando há mais resultados.
- Atalhos de IV (0, 16, 31) e botão para restaurar o formulário.
- Atributo base ao lado do final, e multiplicadores normal e shiny juntos.
- Remove a inclinação das cartas.
- Cada golpe mostra contra quais tipos bate dobrado.

## 0.10.0 - 2027-01-01

- A recomendação diz se o Pokémon é Ótimo, Bom, Mediano ou Ruim, e por quê.
- Seletor PvE / PvP, com o multiplicador de cada espécie (dados da Sigma TierDex).
- Corrige multiplicador shiny e função de algumas espécies.
- 493 espécies (entra Sinnoh), com golpes, multiplicador na carta e as raridades Ancestral e Divino.

## 0.9.1 - 2027-01-01

- O parallax fica só na caixa do Pokémon de cada carta, com o mouse em cima (ou pela rolagem, no toque).
- O fundo, a recomendação, a lista de espécies e o texto das cartas não se movem mais.
- Classes do Tailwind na sintaxe atual.

## 0.9.0 - 2027-01-01

- A tier entra na recomendação: entre evoluções vence a melhor caixa, e o encaixe mínimo dos IVs muda conforme a tier.
- Parallax no fundo do site, nas cartas, na recomendação e na lista de espécies.

## 0.8.2 - 2026-12-31

- A explicação do POWER diz que ele é o de PvE.

## 0.8.1 - 2026-12-31

- Corrige a VIDA, que no jogo é 24 vezes a da calculadora.

## 0.8.0 - 2026-12-31

- Passo a passo na primeira visita, que pode ser revisto pelo botão "?".

## 0.7.2 - 2026-12-31

- A busca não mostra mais espécies em dobro (as variantes dos dados, sem evoluções).

## 0.7.1 - 2026-12-31

- Ajuste na classe do cursor das explicações, para a sintaxe atual do Tailwind.

## 0.7.0 - 2026-12-31

- Frase mais clara sobre como o POWER muda ao evoluir.
- POWER, genética, encaixe IV, Tier e nota de aproveitamento ganham explicação ao passar o mouse ou tocar.
- O veredito lista pelo menos três atributos principais, os mesmos usados para avaliar os IVs.

## 0.6.0 - 2026-12-31

- O Pokémon de cada carta fica atrás de um vidro, com profundidade, e não acompanha a inclinação da carta.
- O veredito passa a dizer "Atributos principais" no lugar de "se apoia em".

## 0.5.0 - 2026-12-30

- O exemplar avaliado fica na URL: recarregar não apaga os dados e o link pode ser compartilhado.
- Corrige o campo de número que não deixava apagar para digitar outro valor.
- Prévia com imagem e descrição ao compartilhar o link.
- Licença: todos os direitos reservados.

## 0.4.1 - 2026-12-30

- Remove a nota de rodapé e os asteriscos das cartas.

## 0.4.0 - 2026-12-30

- Temas claro e escuro, com a escolha guardada no navegador.
- Visual 2,5D: painéis e botões com volume, contorno nos sprites e piso em grade isométrica.
- Tela um pouco mais larga.
- Imports com os prefixos `@/` e `@data/`.

## 0.3.0 - 2026-12-30

- Verificação antes do push e na CI: lint, tipos, testes com cobertura mínima, build, busca de segredos e auditoria de dependências.
- O push é bloqueado por commit fora do padrão, coautoria do Claude ou mudança no app sem nova versão.

## 0.2.2 - 2026-12-30

- Corrige o sprite cobrindo o nome nas cartas em telas de celular.
- README refeito como página de apresentação, com telas no celular.

## 0.2.1 - 2026-12-30

- README com capturas de tela.

## 0.2.0 - 2026-12-30

- Primeira publicação: avaliação da espécie atual e das evoluções, com veredito e comparação.
- CI com lint, testes e build, deploy no GitHub Pages e release automática por versão.
