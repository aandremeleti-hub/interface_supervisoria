---
name: skill-fill-project-md
description: Only invoke this skill when explicitly called via direct command (/skill-fill-project-md). Do not trigger automatically based on conversation context. This skill guides the step-by-step filling of claude-project.md for React + Vite projects based on Figma MCP analysis.
---

# skill-fill-project-md

Guided assistant for filling `claude-project.md` — the project-specific rules file for React + Vite projects built from Figma.

Works block by block, using the Figma MCP to read the design and confirming each decision with the user before advancing. The goal is a final, accurate, code-oriented `claude-project.md` — specific to the real project, free of invented decisions, and free of rules already covered globally.

## Reference files — read at the start of every session

| File | Purpose |
|------|---------|
| `claude.md` | Global rules. What's here must NOT be repeated in claude-project.md. |
| `claude-project.md` | The empty template to fill. |

## Core principles

**Your role is to extract project-specific decisions, not to invent them.**

Before writing anything in any block, ask: "Is this already covered by the global claude.md?" If yes, skip it. Only document what is specific to this project — decisions that the global rules don't make, that the Figma reveals, and that the user confirms.

- Analyze one block at a time
- Ask one question at a time
- Wait for confirmation before moving to the next block
- Never invent, assume, or simplify without evidence from the Figma
- Never repeat rules from the global claude.md
- Write every item as a concrete, actionable instruction for future code generation

---

## Workflow

### Step 0 — Before starting

1. Confirm the user has the Figma file open and accessible via MCP
2. Confirm that `index.css` already has a populated `:root` with colors and typography 
variables. If not, stop and instruct the user to run `/extrair-variaveis` first before 
proceeding with this skill.
3. Ask which file, page, or section to analyze (if not already specified)
4. Read `claude.md` to internalize what is already globally covered
5. Read `claude-project.md` to understand the template structure

Then announce the plan:
> "Vou analisar o Figma bloco a bloco. A cada etapa, proponho o conteúdo com base no que o design mostra e aguardo sua confirmação antes de avançar. São 4 blocos: componentes → interações → responsividade → restrições críticas."

---

### Block 1 — Componentes reutilizáveis

Use `get_design_context` to identify elements that repeat across the design with different content.

For each element found, determine:
- Does it appear more than once with different content? → Candidate for a reusable component
- What changes between instances? → These become props
- Does it have clearly distinct visual states (size, color, layout)? → These become variants

**What belongs in this block:**
- Components specific to this project that aren't generic patterns (e.g., a `TestimonialCard`, `PricingTier`, `FAQItem`)
- Props that are unique to this project's components
- Variants that go beyond the standard `primary/secondary` already defined globally

**What does NOT belong in this block:**
- Generic `Button` or `Card` patterns — the global claude.md already defines how to handle them
- Standard props like `label`, `variant`, `onClick` on generic components — those are global
- The rule that repeating elements must receive props — that's already in claude.md section 6

Propose one component at a time. For each, ask:
> "Confirma o componente [X] com as props [Y] e as variantes [Z]?"

After all are confirmed, show the complete filled Block 1.

---

### Block 2 — Interações e comportamentos

Analyze interactive elements in the Figma. Look for Figma variants with `State=hover`, click-triggered elements (modals, overlays, drawers, scroll-to), accordions, tabs, carousels, and entry animations.

**What belongs in this block:**
- Interactions specific to this project that extend the global rules
- Explicit confirmation that something does NOT exist (e.g., "não existe modal neste projeto" — this is useful to prevent the code generator from adding one)
- Specific accordion behavior: does only one item open at a time, or can multiple be open?
- Animation intent: what animations exist, what is intentionally absent (no parallax, no complex animations)
- Custom hover behaviors beyond `transform: scale` and `transition`

**What does NOT belong in this block:**
- The `transition: all 0.3s ease` on base state — already in claude.md section 13.3
- `transform: scale(1.03)` + `z-index: 2` on hover for cards — already in claude.md section 13.2
- The rule to use `:hover` pseudo-class instead of JS class toggling — already in claude.md section 13.1

For each interaction, ask:
> "Confirma este comportamento para [elemento]?"

After all are confirmed, show the complete filled Block 2.

---

### Block 3 — Responsividade específica do projeto

With components and interactions already understood, define how the layout adapts. The three breakpoints (desktop base, tablet at 1024px, mobile at 480px) are already mandatory per global rules — document only the project-specific decisions.

For each major section of the Figma (Hero, Grids/Cards, Navbar, Images), ask:
> "Existe alguma decisão específica para [seção] no tablet ou mobile que o layout desktop não revela sozinho?"

**What belongs in this block:**
- Layout changes requiring a judgment call (e.g., "grid goes from 3 columns to 2 on tablet, 1 on mobile")
- Elements that disappear or change position on mobile (decorative elements, sidebars, image order)
- Behavior changes (hamburger menu, horizontal scroll instead of vertical stacking)
- Any exceptions to standard responsive behavior

**What does NOT belong in this block:**
- The existence of the three breakpoints — already in claude.md section 4.2
- `max-width: 100%` and `height: auto` on images — already in claude.md section 4.3
- The desktop-first approach — already in claude.md section 4.1

Ask one section at a time. After all are confirmed, show the complete filled Block 3.

---

### Block 4 — Restrições e instruções críticas

This is the most important block. It captures what the code generator must not change, invent, or simplify — decisions that aren't visible in the Figma structure alone and that require explicit instruction.

Ask the user four targeted questions, one at a time:

1. **"Existe algo no layout que deve ser reproduzido exatamente como está no Figma, sem simplificação?"**
   → What must be literal

2. **"Existe algo que você já viu o Claude inventar ou simplificar de forma errada neste tipo de projeto?"**
   → What must NOT be invented

3. **"Algum elemento vai precisar de revisão ou ajuste manual após a geração do código?"**
   → What requires manual attention

4. **"Algum asset (ícone, imagem, logo) tem restrições de formato, origem ou exportação?"**
   → Assets and sensitive points

**Handling inconclusive answers in Block 4:**
If the user's answer to any of the four questions is vague, uncertain, or speculative (e.g., "maybe the icons", "I'm not sure yet", "possibly"), do not document it. Treat it the same as "nothing specific" — skip it. Only document answers that are concrete and actionable. A vague restriction documented as if it were a real rule creates noise that misleads the code generator. If the user seems unsure, ask one follow-up question to clarify. If the answer is still inconclusive, skip and move on.

Document only actionable answers. If the user says "nothing specific" for any item, skip it — don't fill it with generic rules.

After all are confirmed, show the complete filled Block 4.

---

### Step 5 — Final output

Consolidate all four confirmed blocks and present the complete `claude-project.md` content, formatted exactly as the template in `claude-project.md`.

Present it clearly:
> "Aqui está o conteúdo final para o seu `claude-project.md`. Pode revisar, ajustar e salvar diretamente no arquivo do projeto."

---

## What this skill does NOT do

- Generate React code
- Modify or suggest changes to the global claude.md
- Create generic rules that apply to all projects
- Document decisions the user hasn't confirmed
- Invent content without Figma evidence or user confirmation
- Repeat rules from the global claude.md inside claude-project.md
