# reference_components.md

Padrões reais extraídos do projeto de referência.
O Claude Code deve consultar este arquivo para manter consistência de estrutura,
nomenclatura e organização em todos os componentes gerados.

---

## 1. Estrutura de uma Página

Página monta seções via import — sem lógica, sem estado.
Fragment `<>` quando não há wrapper semântico necessário.

```jsx
import { Header } from "../../components/layout/header"
import { HeroSection } from "../../components/layout/hero_section"
import { CardsSection } from "../../components/layout/cards_section"

export const Home = () => {
    return (
        <>
            <Header />
            <HeroSection />
            <CardsSection />
        </>
    )
}
```

---

## 2. Estrutura de uma Seção

Seção importa `style.css` próprio e componentes filhos.
Assets importados como variáveis no topo do arquivo.
Seção não recebe props — dados estáticos ficam dentro dela.

```jsx
import './style.css'
import { CardDesign } from '../../cards/card-design'
import puzzle_icon from '../../../assets/images/home/puzzle_icon.svg'
import picture_icon from '../../../assets/images/home/picture_icon.svg'

export const DesignCardsSection = () => {
    return (
        <section className='design-cards-section'>
            <h1>O que você ganha?</h1>
            <div className='container-cards-design'>
                <CardDesign
                    imagem={puzzle_icon}
                    titulo="Estratégia"
                    paragrafo="Descrição do serviço."
                    item1="Item 1"
                    item2="Item 2"
                    item3="Item 3"
                    item4="Item 4"
                />
                <CardDesign
                    imagem={picture_icon}
                    titulo="Criação de posts"
                    paragrafo="Descrição do serviço."
                    item1="Item 1"
                    item2="Item 2"
                    item3="Item 3"
                    item4="Item 4"
                />
            </div>
        </section>
    )
}
```

---

## 3. Estrutura de um Componente com Props

Props desestruturadas diretamente na assinatura da função.
Cada prop renderizada diretamente no JSX — sem lógica condicional de className.
CSS importado localmente.

```jsx
import './style.css'

export const CardDesign = ({ imagem, titulo, paragrafo, icone, item1, item2, item3, item4 }) => {
    return (
        <div className='content-card-design'>
            <div className='card-design'>
                <img className="card-design-image" src={imagem} alt="" />
                <h2 className="card-design-title">{titulo}</h2>
                <p className="card-design-text">{paragrafo}</p>
                <div className="card-design-items">
                    <div className="card-design-column">
                        <div className="card-design-item">
                            <img src={icone} alt="" />
                            <p>{item1}</p>
                        </div>
                        <div className="card-design-item">
                            <img src={icone} alt="" />
                            <p>{item2}</p>
                        </div>
                    </div>
                    <div className="card-design-column">
                        <div className="card-design-item">
                            <img src={icone} alt="" />
                            <p>{item3}</p>
                        </div>
                        <div className="card-design-item">
                            <img src={icone} alt="" />
                            <p>{item4}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
```

---

## 4. Estrutura de Seção com Map + Modal

Estado gerenciado no componente pai da seção.
`useState` para controle de abertura do modal e item selecionado.
`useEffect` para fetch de dados — padrão axios.
Funções de abrir/fechar nomeadas em português: `abrirModal`, `fecharModal`.
Map com `onClick` que passa o item como parâmetro.
Modal renderizado fora da seção, após o `return` principal.

```jsx
import { useState, useEffect } from 'react'
import './style.css'
import axios from 'axios'
import { ModalItem } from '../../modals/modalItem'

export const SectionWithMap = () => {
    const [items, setItems] = useState([])
    const [open, setOpen] = useState(false)
    const [itemSelecionado, setItemSelecionado] = useState(null)

    useEffect(() => {
        axios.get('https://api.url.com/items')
            .then((res) => {
                setItems(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])

    const abrirModal = (item) => {
        setItemSelecionado(item)
        setOpen(true)
    }

    const fecharModal = () => {
        setOpen(false)
    }

    return (
        <>
            <section className="section-with-map">
                <h2>Título da seção</h2>
                <div className="container-cards">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="card-item"
                            onClick={() => abrirModal(item)}
                        >
                            <img src={item.imagem} alt="" />
                            <h3>{item.nome}</h3>
                            <p>{item.descricao}</p>
                        </div>
                    ))}
                </div>
            </section>

            <ModalItem open={open} close={fecharModal} item={itemSelecionado} />
        </>
    )
}
```

---

## 5. Estrutura de Modal

Biblioteca: `@mui/material/Modal` — prop `open` e `onClose`.
Assets importados como variáveis no topo.
Modal recebe `open` e `onClose` como props.
Conteúdo interno em divs com classes semânticas.
Link do React Router dentro do modal fecha o modal via `onClick={onClose}`.

```jsx
import './style.css'
import Modal from '@mui/material/Modal'
import { Link } from 'react-router-dom'
import iconeImagem from '../../../assets/images/home/icone.svg'

export const ModalExemplo = ({ open, onClose }) => {
    return (
        <Modal open={open} onClose={onClose}>
            <div className="modal-content">
                <div className="modal-info-content">
                    <div className="modal-title-container">
                        <img src={iconeImagem} alt="" />
                        <h2>Título do Modal</h2>
                    </div>
                    <p>Descrição do conteúdo do modal.</p>
                    <div>
                        <Link to="/pagina" onClick={onClose}>
                            Saiba mais
                        </Link>
                    </div>
                </div>
            </div>
        </Modal>
    )
}
```

---

## 6. Estrutura do Header com Navegação

`Link` do React Router para navegação interna.
Logo como `<img>` dentro de `<Link to="/">`.
Nav com `<ul>` e `<li>` para itens de menu.
CTA como `<a>` com classe de botão.

```jsx
import './style.css'
import logo from '../../../assets/images/home/logo.svg'
import { Link } from 'react-router-dom'

export const Header = () => {
    return (
        <header>
            <Link to="/"><img src={logo} alt="Logo" /></Link>
            <nav className='nav-header'>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/pagina">Página</Link></li>
                </ul>
            </nav>
            <a className='btn-header' href="">CTA</a>
        </header>
    )
}
```

---

## 7. Estrutura do App.jsx com React Router

`BrowserRouter` envolve tudo.
`ScrollToTop` como primeiro filho do BrowserRouter.
`Routes` com `Route` por página.
Páginas importadas de `./pages/`.

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/home'
import { Pagina } from './pages/pagina'
import ScrollToTop from './components/scrollToTop'

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/pagina' element={<Pagina />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
```

---

## 8. Padrão de CSS

Custom properties do `:root` para cores e tipografia — nunca valores hardcoded.
Classes em snake_case para containers de seção, kebab-case para elementos internos.
Modal posicionado com `position: absolute` + `transform: translate(-50%, -50%)`.
Flexbox como padrão de layout — nunca Grid implícito.

```css
.modal-content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--color-primary);
    border-radius: 20px;
    border: 3px solid var(--color-secondary);
    overflow: hidden;
}

.modal-info-content {
    display: flex;
    flex-direction: column;
    padding: 50px 66px;
    gap: 30px;
}

.modal-info-content h2 {
    font-size: var(--font-headline-h3-size);
    font-family: var(--font-title);
}

.modal-info-content p {
    font-size: var(--font-body-size);
    font-family: var(--font-title);
    font-weight: 500;
    line-height: 1.4;
    color: var(--color-text-secondary);
}
```

---

## 9. Import de Assets

SVGs e imagens sempre importados como variáveis nomeadas no topo do arquivo.
Nunca usar caminho direto como string no `src`.
Nomenclatura da variável em snake_case descritivo.

```jsx
// ✅ CORRETO
import puzzle_icon from '../../../assets/images/home/puzzle_icon.svg'
import logo from '../../../assets/images/home/logo.svg'

<img src={puzzle_icon} alt="" />

// ❌ PROIBIDO
<img src="../../../assets/images/home/puzzle_icon.svg" alt="" />
```

---

## 10. Estrutura de Pastas de Referência

```
src/
├── assets/
│   └── images/
│       └── home/
├── components/
│   ├── cards/
│   │   └── card-design/
│   │       ├── index.jsx
│   │       └── style.css
│   ├── layout/
│   │   ├── header/
│   │   │   ├── index.jsx
│   │   │   └── style.css
│   │   └── design-cards-section/
│   │       ├── index.jsx
│   │       └── style.css
│   └── modals/
│       └── modal-design/
│           ├── index.jsx
│           └── style.css
├── pages/
│   ├── home/
│   │   └── index.jsx
│   └── design/
│       └── index.jsx
├── App.jsx
└── index.css
```
