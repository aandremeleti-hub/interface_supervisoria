# CLAUDE.md — Regras do Projeto

> Este arquivo define as regras obrigatórias que o Claude Code deve seguir ao gerar código neste projeto. Todas as regras são invioláveis, a menos que o desenvolvedor instrua explicitamente o contrário em um prompt específico.

## 1. Identidade do Projeto

Projetos de landing page ou site institucional para clientes freelancer. Cada cliente tem repositório separado.

- **Framework:** React + Vite
- **Linguagem:** JavaScript (sem TypeScript)
- **Estilização:** CSS puro com CSS Custom Properties. Arquivo CSS separado por componente.
- **Roteamento:** React Router
- **Responsividade:** Desktop-first
- **Proibido:** Tailwind CSS, styled-components, CSS Modules, inline styles.

## 2. Regras de Estilização

### 2.1 — NUNCA usar inline styles

Estilos NUNCA devem ser aplicados via atributo `style={{}}` nos componentes React. A ÚNICA exceção é para valores verdadeiramente dinâmicos calculados em runtime (ex: largura baseada em cálculo JavaScript).

```jsx
/* ❌ PROIBIDO */
<h1 style={{ fontFamily: "'Titillium Web'", fontSize: "50px", color: "#02172B" }}>

/* ✅ CORRETO */
<h1 className="hero-headline">
```

### 2.2 — CSS separado para cada componente

Cada componente JSX tem um arquivo CSS correspondente na mesma pasta. O arquivo CSS é importado no topo do componente.

```
src/components/layout/HeroSection/
├── HeroSection.jsx
└── HeroSection.css
```

```jsx
/* HeroSection.jsx */
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <h1 className="hero-headline">...</h1>
    </section>
  );
}
```

### 2.3 — SEMPRE usar CSS Custom Properties

Todas as cores e valores tipográficos devem referenciar CSS Custom Properties definidas no `:root` do `index.css`. NUNCA usar valores hexadecimais, RGB ou tamanhos de fonte hardcoded nos arquivos CSS dos componentes.

```css
/* ❌ PROIBIDO em qualquer arquivo CSS de componente */
color: #02172B;
font-size: 50px;
background-color: #80DB42;
font-family: 'Titillium Web', sans-serif;

/* ✅ CORRETO */
color: var(--color-secondary-black);
font-size: var(--font-headline-h1-size);
background-color: var(--color-primary-green);
font-family: var(--font-title);
```

Se uma cor, fonte ou valor do Figma não existir como custom property no `index.css`, NÃO inventar o valor hardcoded. Em vez disso, informar que é necessário adicionar a variável ao `:root` e sugerir o nome IDÊNTICO ao que está definido no Figma.

### 2.4 — Nomenclatura das Custom Properties

Nomes das CSS Custom Properties devem ser IDÊNTICOS aos nomes das variáveis do Figma, apenas com o prefixo `--` adicionado. Não renomear, não traduzir, não reorganizar.

Se no Figma a variável se chama `color-primary-green`, no CSS fica `--color-primary-green`.

O Figma é a fonte de verdade para nomenclatura.

### 2.5 — Nomenclatura de classes CSS

Usar kebab-case descritivo. O nome deve indicar seção e elemento.
```css
/* ✅ CORRETO */
.hero { }
.hero-headline { }
.features-card-icon { }

/* ❌ PROIBIDO */
.div1 { }
.text-block { }
.Frame1268 { }
```

### 2.6 — Animações

Transitions, keyframes e scroll animations ficam no arquivo CSS do próprio componente que as utiliza, não em arquivo separado. Os valores específicos de cada animação são definidos no `interactions.md` do projeto.

## 3. Layout e Posicionamento

### 3.1 — Auto Layout do Figma = Flexbox ou CSS Grid

Elemento com auto layout no Figma (direction, gap, padding, alignment) → sempre Flexbox ou Grid. NUNCA usar coordenadas x/y para elementos com auto layout.
```css
/* ❌ PROIBIDO para elementos com auto layout no Figma */
.hero-content {
  position: absolute;
  left: 165px;
  top: 200px;
  width: 845px;
}

/* ✅ CORRETO */
.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 32px;
  max-width: 800px;
  width: 100%;
}
```

### 3.2 — Sem auto layout no Figma = position é permitido

Quando o elemento no Figma NÃO possui auto layout, o posicionamento manual é intencional. Nesse caso, usar `position: absolute` ou `position: relative` conforme as coordenadas fornecidas pelo MCP. Isso é válido para overlays, elementos decorativos, badges, ícones posicionados e qualquer situação onde o designer intencionalmente não usou auto layout.

### 3.3 — Larguras nunca fixas para containers de conteúdo

Containers de conteúdo principal devem usar `max-width` com `width: 100%` em vez de larguras fixas em pixel, para que se adaptem a diferentes tamanhos de tela.

```css
/* ❌ PROIBIDO */
.hero-content {
  width: 845px;
}

/* ✅ CORRETO */
.hero-content {
  max-width: 845px;
  width: 100%;
}
```

## 4. Responsividade

### 4.1 — Abordagem desktop-first

O CSS base é para desktop (sem media query). Media queries `max-width` adaptam para telas menores.

### 4.2 — Breakpoints obrigatórios

Todo componente de seção deve conter a estrutura de media queries para tablet (max-width: 1024px) e mobile (max-width: 480px), para posterior aplicação da responsividade conforme o fluxo do projeto.

### 4.3 — Imagens responsivas

Imagens devem usar:
- max-width: 100%
- height: auto

Nunca devem ultrapassar o container.

## 5. Semântica HTML

Uso obrigatório de elementos HTML semânticos:

- `<section>` para cada seção da landing page ou site
- `<header>` para o cabeçalho/navbar
- `<footer>` para o rodapé
- `<nav>` para navegação
- `<main>` para conteúdo principal
- `<h1>` a `<h6>` para títulos — `<h1>` apenas UMA vez por página
- `<button>` para ações clicáveis (nunca `<div>` ou `<span>` como botão)
- `<a>` para links de navegação
- `<img>` SEMPRE com atributo `alt` descritivo

### 5.1 — Títulos em modais e cards

Títulos dentro de modais devem usar `<h2>` ou `<h3>`, nunca `<p>`. 
Títulos dentro de cards devem usar `<h3>` ou `<h4>`, nunca `<p>`.
O Claude Code deve identificar o contexto visual (tamanho da fonte, peso, 
hierarquia) para escolher a tag correta.

## 6. Componentes Reutilizáveis

### 6.1 — Componentes genéricos recebem props

Elementos que aparecem mais de uma vez no projeto (Button, Card, Modal, SectionTitle) devem ser componentes genéricos que recebem dados via props. Consultar `reference_components.md` para o padrão de implementação.

### 6.2 — Variantes via className condicional

Variantes de componentes são controladas por classes CSS condicionais, nunca por inline styles. Consultar `reference_components.md` para o padrão de implementação.

## 7. Estrutura de Pastas — Regras 

- Componentes reutilizáveis (Button, Card, Modal, Navbar, Footer) ficam diretamente em `src/components/`.
- Seções de página (HeroSection, FeaturesSection, etc.) ficam em `src/components/layout/`.
- Cada componente ou seção tem sua própria pasta com o JSX e CSS juntos.
- Páginas ficam em `src/pages/` e montam as seções via import.
- Imagens de conteúdo em `src/assets/images/`. Logos e favicons em `public/`.
- O `index.css` na raiz do `src` contém o reset global e as custom properties.

## 8. Regras do arquivo index.css

- Na criação do projeto, o Claude Code gera o `index.css` completo (reset + custom properties) a partir das variáveis extraídas do Figma via MCP.
- Depois que o arquivo existe, NÃO modificar o reset nem reorganizar as custom properties sem solicitação explícita.
- Para adicionar novas variáveis, adicionar ao `:root` existente e informar o que foi adicionado.

## 9. Imagens e Assets

### 9.1 — Organização

- Imagens de conteúdo: `src/assets/images/`
- Ícones SVG: `src/assets/icons/`
- Logos e favicons: `public/`

### 9.2 — Imagens do Figma MCP

NUNCA usar URLs localhost do Figma MCP (`http://localhost:3845/assets/...`) no código final. 
Essas URLs são temporárias e param de funcionar quando o Figma é fechado.

Sempre usar caminhos relativos para assets locais:

- Ícones SVG: importar de `src/assets/icons/`
- Imagens: referenciar de `src/assets/images/`
```jsx
/* ❌ PROIBIDO */
<img src="http://localhost:3845/assets/abc123.svg" />
const icon = "http://localhost:3845/assets/abc123.svg";

/* ✅ CORRETO */
import IconMicroscope from '../../assets/icons/IconMicroscope.svg';
<img src="../../assets/images/hero-bg.png" alt="Fundo" />
```

Se o asset ainda não existir na pasta local, criar um placeholder com o nome 
correto e informar quais arquivos precisam ser exportados do Figma.

## 10. Fontes

Fontes importadas via `<link>` no `index.html`. Nunca via npm ou `@import` no CSS.

## 11. Nomenclatura React

- **PascalCase** para nomes de componentes e arquivos: `HeroSection.jsx`, `Button.jsx`
- **camelCase** para funções, variáveis e hooks: `handleClick`, `isMenuOpen`, `useScrollPosition`
- **kebab-case** para classes CSS: `hero-headline`, `features-card`
- **Prefixo "use"** para hooks customizados: `useScrollToTop`, `useWindowSize`
- **Booleanos com prefixo descritivo:** `isOpen`, `hasError`, `shouldAnimate`, `isLoading`

## 12. Integração com Figma MCP

### 12.1 — Fluxo obrigatório ao gerar código a partir do Figma

1. Ler estrutura e layout via `get_design_context`
2. Mapear valores do Figma para custom properties existentes no `index.css`
3. Se variável não existir no `index.css`, informar e sugerir o nome antes de prosseguir
4. Gerar componente JSX com HTML semântico
5. Gerar CSS separado usando APENAS custom properties

### 12.2 — Gerar o index.css a partir do Figma

O `index.css` é gerado exclusivamente pelo comando `/extrair-variaveis`.

Esse comando usa `get_design_context` nos frames de style guide do Figma (frame de cores e frame de tipografia) para extrair cores e Text Styles com todas as suas propriedades, gerando as CSS Custom Properties no `:root`.

Não usar `get_variable_defs` para gerar o `index.css`. Não descrever ou replicar o processo do `/extrair-variaveis` fora do seu próprio arquivo de comando.

## 13. Regras de Hover e Interação

### 13.1 — Variantes de estado no Figma → pseudo-classes CSS

Nunca usar classe condicional JavaScript para estados visuais que o CSS resolve.

- `State=hover` → `:hover`
- `State=active` ou `pressed` → `:active`
- `State=disabled` → atributo `disabled` + `:disabled`

### 13.2 — Efeito de crescimento no hover

Cards e elementos interativos que possuem variante hover com 
diferenças de tamanho devem usar transform: scale() para crescer 
visualmente por cima dos vizinhos, sem afetar o layout.

NUNCA aumentar width/height no hover. Usar transform para 
crescimento visual.

Propriedades obrigatórias no hover com crescimento:
  transform: scale(1.03);   /* 1.03 = 3% maior */
  z-index: 2;                /* Garante sobreposição sobre vizinhos */

### 13.3 — Transições

Transição definida no estado base, nunca no hover. Padrão: `transition: all 0.3s ease`, salvo especificação no `interactions.md`.


