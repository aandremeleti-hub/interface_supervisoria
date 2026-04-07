# CLAUDE.md — Projeto - exemplo preenchido

## 1. Componentes reutilizáveis
- Componentes:
  - Button
  - FeatureCard
  - FAQItem

- Props esperadas por componente:
  - Button: text, href, variant
  - FeatureCard: icon, title, description
  - FAQItem: question, answer

- Variantes importantes:
  - Button: primary / secondary
  - FeatureCard: default / hover

## 2. Responsividade específica do projeto
> Preencha apenas decisões que o layout desktop não revela sozinho e que a skill não deve inventar.

- Hero:
  - No tablet e mobile, a imagem principal deve ir para baixo do bloco de texto.
  - O bloco de texto deve permanecer primeiro na ordem visual.

- Grids / listas / cards:
  - Grid de benefícios: 3 colunas no desktop, 2 no tablet, 1 no mobile.
  - Grid de depoimentos: 3 colunas no desktop, 1 coluna no mobile.
  - FAQ permanece em uma coluna em todos os breakpoints.

- Navbar / menu:
  - A navbar deve virar menu hamburger abaixo de 1024px.
  - O botão principal da navbar deve permanecer visível no menu aberto.

- Imagens / ilustrações:
  - Elementos decorativos laterais devem sumir no mobile.
  - Fotos dos depoimentos devem manter proporção quadrada em todos os breakpoints.

- Exceções importantes:
  - A faixa de logos de parceiros não deve empilhar; no mobile deve virar scroll horizontal.

## 3. Interações e comportamentos
> Registre apenas comportamentos que impactam a geração do código.

- Hover:
  - Botões mudam a cor de fundo no hover.
  - BenefitCard aumenta levemente no hover com scale.
  - Links da navbar mudam de cor no hover.

- Modal:
  - Não existe modal neste projeto.

- Accordion / tabs / carrossel:
  - FAQ funciona em accordion.
  - Depoimentos não viram carrossel; continuam em grid/coluna.

- Scroll / animações:
  - Seções principais entram com fade-in simples ao aparecer na viewport.
  - Não criar animações complexas nem parallax.

- Observações:
  - O accordion do FAQ deve permitir abrir um item por vez.

### 4. Restrições e instruções críticas
> Aqui entra tudo o que o Claude não pode inventar, simplificar ou alterar por conta própria.

- O que deve ser literal:
  - HeroSection deve manter a composição do Figma.
  - A seção de benefícios deve manter o número de cards e a hierarquia visual.
  - O CTA final deve seguir a estrutura aprovada sem simplificação.

- O que NÃO deve ser inventado:
  - Não criar slider onde o Figma mostra grid.
  - Não adicionar animações além das descritas.
  - Não fundir seções diferentes em um único componente grande.
  - Não alterar a ordem das seções.

- O que exige atenção manual:
  - A imagem principal da hero deve ser exportada manualmente em alta qualidade.
  - Validar manualmente o menu hamburger após geração.

- Assets / pontos sensíveis:
  - Ícones dos benefícios devem permanecer em SVG.
  - Logo da clínica deve vir de arquivo local, não de URL temporária do MCP.