# CLAUDE.md — Projeto

## 1. Componentes reutilizáveis

- Componentes:
  - FeedEventItem
  - AlertCard
  - RampButton

- Props esperadas por componente:
  - FeedEventItem: `time`, `feature`, `text`, `iconColor`
  - AlertCard: `message`, `time`, `alertType`
  - RampButton: `label`, `isActive`, `onClick`

- Variantes importantes:
  - AlertCard: `alertType` pode ser `"critical"` (vermelho #C10007), `"warning"` (amarelo/laranja), ou `"info"` (azul/verde) — cada um altera a cor da borda esquerda e do ícone
  - RampButton: `isActive` muda o background — ativo usa cor da rampa (#00D3F3 ou outras conforme a rampa), inativo usa cinza escuro (rgba(30,41,57,0.5))

- Observações:
  - Os itens de feed e alertas seguem estrutura similar (ícone + conteúdo + timestamp), mas são visualmente distintos o suficiente para justificar componentes separados
  - Barras de progresso NÃO são componentes genéricos — cada uma tem estrutura única e não se repete

## 2. Responsividade específica do projeto

- Observação geral:
  - Este projeto é uma interface de supervisória industrial para tela única fixa
  - Não implementar media queries para tablet ou mobile
  - Não adaptar layouts — manter estrutura desktop em todos os tamanhos de tela

## 3. Interações e comportamentos

- Hover:
  - Nenhum elemento possui efeito hover

- Modal:
  - Não existe modal neste projeto

- Accordion / tabs / carrossel:
  - Não existe accordion, tabs nem carrossel neste projeto

- Scroll / animações:
  - Indicadores de status (luzes verdes/azuis): Os indicadores circulares com blur/glow (movimento, home, sleep) são estáticos — não pulsam nem animam
  - Gráfico de linhas: Atualiza dinamicamente conforme novos dados chegam — sem animação de transição, apenas atualização dos valores
  - Barras de progresso: Preenchem de acordo com o valor percentual — sem animação de transição
  - Não criar animações de entrada, scroll parallax ou fade-in

- Observações:
  - Os botões de rampa (Rampa 1, 2, 3, Nenhum) funcionam como radio button — apenas um pode estar ativo por vez
  - A interface é de monitoramento em tempo real — priorizar clareza e leitura imediata sobre animações decorativas
  - O feed de eventos (leftBar) rola verticalmente quando há mais itens do que cabem na área visível

## 4. Restrições e instruções críticas

- O que deve ser literal:
  - Indicadores de status (movimento, home, sleep): No layout do Figma, o status "movimento" está selecionado (verde aceso). No projeto final, haverá variantes — componentes apagados e acesos dependendo da informação do backend. A cada mudança, o texto `analysis-status-indicator-container-text` também muda o texto e a cor de acordo com o indicador ativo.

- O que NÃO deve ser inventado:
  - Não adicionar filtros, busca ou exportação de dados
  - Não criar navegação entre páginas — é uma tela única
  - Não adicionar tooltips ou popovers que não existem no Figma

- O que exige atenção manual:
  - Gráfico de linha: eixos e labels dinâmicos precisam de ajuste fino após geração
  - Timer em tempo real: implementação da contagem regressiva/progressiva
  - Glow dos círculos de status: efeito de blur/sombra precisa de calibração visual
  - Larguras das barras de progresso: ajuste fino conforme valores reais
  - Scroll e atualização automática do Feed de Eventos e Alertas

- Assets / pontos sensíveis:
  - Todos os ícones e assets devem ser exportados do Figma como SVG e salvos em `src/assets/`
  - O Claude Code não deve usar URLs temporárias do Figma MCP (`http://localhost:3845/assets/...`) como src
  - Os indicadores circulares com glow devem ser implementados em CSS puro, não como imagens
