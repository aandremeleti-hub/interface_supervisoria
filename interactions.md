# interactions.md — FANUC Monitoramento de Produção

Fonte única de verdade para comportamento técnico de interações deste projeto.
O Claude Code deve ler este arquivo antes de gerar qualquer componente interativo.

---

## 1. Indicadores de Status (Em Movimento / Home / Sleep)

**Componente:** `StatusIndicator`

**Comportamento:**
- Três estados possíveis: `moving`, `home`, `sleep`
- Apenas um estado ativo por vez — lógica controlada pelo backend
- O estado ativo é recebido via prop `activeStatus: 'moving' | 'home' | 'sleep'`

**Visual por estado:**
- `moving` (ativo): círculo com `box-shadow` verde brilhante — `0 0 24px 8px rgba(0, 255, 100, 0.6)`
- `home` (inativo): círculo escuro sem glow — `background: rgba(30, 41, 57, 0.8)`
- `sleep` (inativo): círculo escuro sem glow — `background: rgba(30, 41, 57, 0.8)`

**Implementação:**
- CSS puro — sem imagens, sem SVG
- Sem animação de pulso ou transição entre estados
- Troca de estado via prop — não via classe condicional CSS
- Texto abaixo do indicador (`analysis-status-indicator-container-text`) muda cor e conteúdo junto com o estado ativo

**Transição:** nenhuma — troca de estado é instantânea

---

## 2. Botões de Rampa (Rampa 1 / Rampa 2 / Rampa 3 / Nenhum)

**Componente:** `RampButton`

**Comportamento:**
- Funcionam como radio button — apenas um pode estar ativo por vez
- Estado controlado por `useState` no componente pai
- Prop `isActive: boolean` determina o estilo

**Visual:**
- Ativo: `background: #00D3F3` (ou cor correspondente à rampa)
- Inativo: `background: rgba(30, 41, 57, 0.5)`

**Implementação:**
- `onClick` no componente pai atualiza o estado ativo
- Sem animação de transição entre estados
- Sem hover effect — conforme definido no `claude-project.md`

---

## 3. Timer em Tempo Real ("Em Movimento há Xmin Ys")

**Componente:** `StatusTimer`

**Comportamento:**
- Contador progressivo — incrementa a cada segundo
- Exibe minutos e segundos: `Xmin Ys`
- Inicia quando o status `moving` é ativado
- Para e reseta quando o status muda

**Implementação:**
- `useEffect` com `setInterval` de 1000ms
- `clearInterval` no cleanup do `useEffect`
- Estado local: `seconds: number` — convertido para minutos/segundos na renderização
- Fórmula: `min = Math.floor(seconds / 60)` / `sec = seconds % 60`
- Requer integração com backend para receber o tempo real de início do estado

**Atenção manual:** o tempo de início do estado vem do backend — a implementação inicial pode usar tempo simulado para validação visual

---

## 4. Gráfico de Linha — Taxa de Produção

**Componente:** `ProductionChart`

**Comportamento:**
- Atualiza dinamicamente conforme novos dados chegam do backend
- Sem animação de transição entre atualizações — apenas atualização direta dos valores
- Linha tracejada horizontal representa a meta — valor fixo configurável via prop `targetRate`
- Label flutuante `~18 ciclos/hora` posicionado no canto superior direito da área do gráfico

**Implementação:**
- Biblioteca recomendada: Recharts (`LineChart`)
- Linha de dados: `<Line type="monotone" />`
- Linha de meta: `<ReferenceLine y={targetValue} strokeDasharray="4 4" />`
- Label de valor atual: elemento posicionado em `position: absolute` sobre o gráfico
- Eixo Y: verificar orientação — o design mostra valores de cima para baixo (1 no topo, 7 na base)

**Atenção manual:**
- Valores dos eixos precisam de calibração com dados reais após geração
- Intervalo do eixo X representa horas anteriores — confirmar lógica de janela de tempo com backend

---

## 5. Barras de Progresso

### 5a. Progresso do Turno

**Componente:** `TurnProgress`

**Comportamento:**
- Largura proporcional ao percentual do turno concluído
- Valor exibido como texto: `67%`
- Sem animação de transição — atualização direta

**Implementação:**
- `width: ${value}%` via style inline ou CSS variable
- Sem `transition` na largura

**Atenção manual:** largura deve ser calibrada com valores reais do backend

---

### 5b. Ciclos por Programa (Rampa 1, 2, 3)

**Componente:** `ProgramProgress`

**Comportamento:**
- Três barras independentes — uma por rampa
- Largura proporcional ao valor de ciclos de cada rampa em relação ao total
- Cores distintas por rampa (conforme design)

**Implementação:**
- Largura calculada como: `(ciclosRampa / ciclosTotal) * 100`%
- Sem animação de transição

---

## 6. Feed de Eventos (sidebar esquerda)

**Componente:** `EventFeed`

**Comportamento:**
- Lista de eventos com scroll vertical quando itens excedem a área visível
- Novos eventos aparecem no topo da lista
- Sem animação de entrada dos itens

**Implementação:**
- `overflow-y: auto` no container
- Altura fixa definida pelo layout — não usar `height: auto`
- Novos itens adicionados no início do array via `unshift` ou equivalente
- Sem `transition` na entrada de novos itens

**Atenção manual:** comportamento de atualização automática requer integração com backend (WebSocket ou polling)

---

## 7. Alertas (sidebar esquerda)

**Componente:** `AlertList`

**Comportamento:**
- Lista de alertas ativos com scroll vertical quando necessário
- Sem animação de entrada

**Implementação:**
- `overflow-y: auto` no container
- Altura fixa definida pelo layout
- `alertType` determina cor da borda esquerda e ícone: `critical` (vermelho), `warning` (amarelo), `info` (azul/verde)

**Atenção manual:** atualização automática requer integração com backend

---

## Resumo — O que requer integração com backend

| Elemento | Dado necessário |
|---|---|
| Indicadores de status | Estado atual: `moving` / `home` / `sleep` |
| Timer | Timestamp de início do estado atual |
| Gráfico de linha | Série histórica de ciclos por hora |
| Progresso do turno | Percentual atual do turno |
| Ciclos por programa | Contagem de ciclos por rampa |
| Feed de eventos | Stream de eventos em tempo real |
| Alertas | Lista de alertas ativos |
