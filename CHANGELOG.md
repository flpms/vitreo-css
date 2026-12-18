# Changelog

Todas as mudanças do Vítreo DS ficam registradas aqui.
Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) · Versionamento: [SemVer](https://semver.org/lang/pt-BR/).
Enquanto o sistema estiver em `0.0.x`, **cada iteração de design gera uma versão patch**.

## [0.0.10] - 2026-12-18

Primeira release publicada no GitHub.

### Adicionado
- **GitHub Pages:** o workflow `.github/workflows/pages.yml` publica a demo (`dist/demo`) a cada push na `feat-treomon`, em https://flpms.github.io/vitreo-css/. O build inclui o validador de contraste: se algum par reprovar, nada é publicado.
- **Release pelo Actions:** o workflow `.github/workflows/release.yml` cria a tag e a release da versão do `package.json`.
  - A release é opt-in: só sai quando existe `docs/releases/vX.Y.Z.md` e a release ainda não existe.
  - Roda no push da `feat-treomon` e também quando uma tag `vX.Y.Z` é enviada à mão.
  - As notas são montadas por `scripts/release-notes.mjs` (a introdução mais a seção do CHANGELOG), e o pacote do `npm pack` vai anexado.
  - Versões `0.x` saem como pre-release.
- Links da demo, da aplicação de formulário e das releases no README.
- Processo de release no `CLAUDE.md`.

## [0.0.9] - 2026-12-02

### Adicionado
- **Luz que acompanha o mouse** (`src/templates/grid/light-drift.js`): no `vt-grid` em modo `light`, as cores do Mondrian andam devagar na direção do ponteiro.
  - O deslocamento máximo é o novo token `--vt-light-drift` (24px).
  - Cada cor usa uma fração dele (vermelho 0,55, azul 0,8, amarelo 1), o que dá parallax.
  - O movimento é amortecido, e um único listener com um único `requestAnimationFrame` serve todos os grids. Grids fora da tela não são atualizados.
  - A luz fica parada no toque e com `prefers-reduced-motion`.

### Alterado
- **Tecla de vidro mais baixa:** `--vt-press-depth` cai de 4px para 2px, e a sombra côncava do clique ficou mais curta. O hover continua subindo 1px.
- Textos da demo e do README atualizados.

## [0.0.8] - 2026-11-27

### Adicionado
- **Aplicação de formulário** em `demo/formulario.html` (encomenda de vitral), montada só com componentes do sistema:
  - grid na luz atrás do vidro: formulário em 13 colunas, orçamento em 8 (cobalto strong, então o primary é verdete pelas regras);
  - validação em pt-BR ao enviar, com resumo de erros (`vt-alert` danger) que recebe o foco e tem links para cada campo; depois da primeira tentativa os erros acompanham a digitação;
  - seletor de vidro com os oito vidros da paleta (rádios nativos, selecionado com moldura cheia e visto, sem depender só da cor);
  - prévia do vitral nas proporções da peça, pintada com os degraus do vidro escolhido;
  - orçamento ao vivo (área, prazo e estimativa) e alerta de sucesso com protocolo;
  - paleta compacta e luz do Mondrian no pé da página.
- Link para a aplicação na seção de campos da demo.

### Alterado
- Tema, versão e paleta da demo saem para `demo/shared.js`, usado pelas duas páginas.
- O Vite compila as duas páginas da demo.

### Corrigido
- O alerta de exemplo da demo dizia 148 pares de contraste; agora diz 326.

## [0.0.7] - 2026-11-27

### Adicionado
- **Luz atrás do vidro como conceito central:**
  - As primárias de *Composição II em vermelho, azul e amarelo* (Mondrian, 1930) entram na paleta (`color.mondrian.*`) e viram a luz desfocada atrás do grid, alinhada às colunas 13 | 8.
  - Os vidros filtram essa luz, e o chumbo dos cards faz as linhas pretas.
- **Regras de aplicação** (`src/tokens/rules.json` + `scripts/lib/rules.mjs`):
  - inversão de luminosidade por camada;
  - troca de matiz: o primary vira verdete sobre cobalto e âmbar sobre ametista; o accent vira verdete sobre âmbar e ametista;
  - danger é sempre rubi.
  - Cada vidro publica `--vt-ctx-action-*`.
- **Validador:** checa, para cada ação em cada camada, o texto (4.5:1) e o botão contra a camada (3:1). Total: 326/326 pares.
- **Convenções de apresentação no `CLAUDE.md`:** paleta sempre presente e grid sempre com a luz.

### Alterado
- **Botão "tecla de vidro"** (`press()` no lugar de `raise()`):
  - repouso: espessura de 4px na cor da peça;
  - hover: sobe 1px;
  - clique: desce a espessura e a face fica côncava;
  - o aperto dura 60 ms e a volta 160 ms;
  - o ghost não tem espessura;
  - o anel de foco preserva a profundidade.
- `vt-grid`: `mode="light"` é o padrão.
- O `field.edge` do tema claro ficou um degrau mais escuro, para manter 3:1 sobre a luz azul.
- A demo apresenta a luz atrás do vidro, as regras de aplicação e accent/danger em cada vidro.

### Removido
- O degrau de elevação (`raise()`) e os tokens `glint` e `elevation`.
- A comparação de modos de grid na demo. `air` e `lead` continuam no componente.

## [0.0.6] - 2026-11-27

### Alterado
- **O degrau de elevação troca de lado conforme o estado** (`raise()`):
  - repouso: degrau à esquerda e em cima, com o botão deslocado para baixo e à direita;
  - hover: degrau à direita e embaixo, e o botão desliza para cima e à esquerda;
  - clique (active): sem degrau, botão rente.
- Desabilitado continua rente.

## [0.0.5] - 2026-11-27

### Alterado
- **Elevação invertida, como uma tecla:** em repouso o botão já está erguido, com o degrau de brilho e sombra à direita e embaixo. No hover e no active ele afunda para o lugar e o degrau some. Desabilitado fica rente.

### Corrigido
- O botão de fechar do `vt-alert` não usa mais o degrau: como não tem borda, o degrau virava um "L" solto. Ele mantém só o véu de hover.

## [0.0.4] - 2026-11-26

### Adicionado
- `CHANGELOG.md` com o histórico das iterações desde a 0.0.1.
- `CLAUDE.md` com o fluxo de versionamento: versão patch por iteração, changelog e commits por etapa.
- A demo lê a versão do `package.json` (cabeçalho e rodapé), sem número fixo no HTML.

## [0.0.3] - 2026-11-26

### Alterado
- **Paleta:** os três primários literais do Mondrian viraram oito vidros gerados em OKLCH (`src/tokens/palette.json`): vidro claro, chumbo, cobalto, rubi, âmbar, verdete, ametista e musgo. Todas as famílias usam a mesma escala de luminosidade em 11 degraus.
- **Chumbo 50% mais fino:** 1.5px nos controles e 2px nas superfícies, em grafite azulado em vez de preto.
- **Alerta:** sem a barra lateral grossa. Agora é vidro tingido com moldura fina, e o ícone aparece na cor do tom (`--vt-ctx-accent`).
- **Campo inválido:** sem a barra lateral; a borda passa a ser na cor de erro.
- **Botão `secondary`:** passa a ser vidro claro (neutro).
- **Validador de contraste:** lê a forma dos temas no próprio JSON. Passa a validar ícones e séries de dados. Total: 148/148 pares.

### Adicionado
- Vidros `soft` (padrão) e `strong` (`emphasis="strong"`) para cada tom, em `vt-card` e `vt-alert`.
- Variante de botão `danger`.
- Paleta categórica para gráficos: `--vt-data-1…6`.
- Na demo: a seção "a obra expandida" e um dashboard de exemplo.

## [0.0.2] - 2026-11-26

### Alterado
- **Elevação:** saiu o filete branco em volta de todas as peças. Em repouso só o chumbo. No hover o controle sobe 2px e ganha um degrau à direita e embaixo, com brilho e sombra (token `shade`). No active ele afunda.
- **Tema escuro:** o chumbo virou estanho discreto. O contorno exigido dos campos passou para o token `field.edge`.

### Adicionado
- Mixin `raise()`.

## [0.0.1] - 2026-11-26

### Adicionado
- Projeto em Lit 3 + Vite.
- Tokens W3C DTCG: primitivos e temas claro e escuro (`prefers-color-scheme` ou `data-theme`).
- Validador de contraste WCAG 2 (`npm run contrast`), que mede vidros translúcidos sobre a cor composta.
- Camadas de contraste L0 → L1 → L2 e os mixins `contrastLayer`, `glass`, `leadBorder`, `focusRing`, `controlFill` e `typeScale`.
- Componentes em design atômico: `vt-button`, `vt-input`, `vt-field`, `vt-alert`, `vt-card`, `vt-grid` (21 colunas) e `vt-cell`.
- Três propostas de gutter para o grid: `air`, `light` e `lead`.
- Página de demonstração.

[0.0.10]: https://github.com/flpms/vitreo-css/compare/ebdcfd4...v0.0.10
[0.0.9]: https://github.com/flpms/vitreo-css/compare/7be0067...ebdcfd4
[0.0.8]: https://github.com/flpms/vitreo-css/compare/b7fa683...7be0067
[0.0.7]: https://github.com/flpms/vitreo-css/compare/b70d09c...b7fa683
[0.0.6]: https://github.com/flpms/vitreo-css/compare/ef89c3a...b70d09c
[0.0.5]: https://github.com/flpms/vitreo-css/compare/8241d16...ef89c3a
[0.0.4]: https://github.com/flpms/vitreo-css/compare/1f71bcb...8241d16
[0.0.3]: https://github.com/flpms/vitreo-css/compare/0fb94f0...1f71bcb
[0.0.2]: https://github.com/flpms/vitreo-css/compare/b2fd5ab...0fb94f0
[0.0.1]: https://github.com/flpms/vitreo-css/compare/37b8e2b...b2fd5ab
