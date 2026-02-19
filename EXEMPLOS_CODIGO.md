# 💻 Exemplos de Código - CSS-in-JS

## Comparação: CSS Traditional vs Styled Components

### 📌 Exemplo 1: Botão Simples

#### CSS Tradicional
```jsx
// Button.jsx
import './Button.css'

function Button({ children }) {
  return <button className="btn">{children}</button>
}
```

```css
/* Button.css */
.btn {
  background: blue;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
}

.btn:hover {
  opacity: 0.9;
}
```

#### Styled Components
```jsx
// Button.jsx
import styled from 'styled-components'

const Btn = styled.button`
  background: blue;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;

  &:hover {
    opacity: 0.9;
  }
`

function Button({ children }) {
  return <Btn>{children}</Btn>
}
```

**Vantagem:** Sem arquivo CSS separado, tudo em um lugar.

---

### 📌 Exemplo 2: Estilização com Props

#### CSS Tradicional
```jsx
// Button.jsx
import './Button.css'

function Button({ children, primary }) {
  return (
    <button className={primary ? 'btn-primary' : 'btn-default'}>
      {children}
    </button>
  )
}
```

```css
/* Button.css */
.btn-primary {
  background: blue;
  color: white;
}

.btn-default {
  background: gray;
  color: white;
}
```

#### Styled Components
```jsx
// Button.jsx
import styled from 'styled-components'

const Btn = styled.button`
  background: ${props => props.primary ? 'blue' : 'gray'};
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
`

function Button({ children, primary }) {
  return <Btn primary={primary}>{children}</Btn>
}
```

**Vantagem:** Lógica condicional diretamente no CSS.

---

### 📌 Exemplo 3: Nosso CardProduto

#### Código Real do Projeto

```jsx
// CardProduto.jsx
import styled from 'styled-components'

// 1. Definir styled components
const CardContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`

const ImagemProduto = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  transition: transform 0.3s ease;

  /* Zoom quando o card pai tem hover */
  ${CardContainer}:hover & {
    transform: scale(1.05);
  }
`

const BotaoAdicionar = styled.button`
  /* Cor dinâmica baseada em 'adicionado' */
  background: ${props => props.adicionado ? '#198754' : '#6c757d'};
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    /* Hover condicional */
    transform: ${props => props.adicionado ? 'none' : 'translateY(-2px)'};
  }

  /* Animação condicional */
  ${props => props.adicionado && `
    animation: pulse 0.5s ease;
  `}

  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
`

// 2. Usar nos componentes
function CardProduto({ nome, preco, imagem, adicionado, onToggle }) {
  return (
    <CardContainer>
      <ImagemProduto src={imagem} alt={nome} />
      <h3>{nome}</h3>
      <p>R$ {preco}</p>
      <BotaoAdicionar 
        adicionado={adicionado}
        onClick={onToggle}
      >
        {adicionado ? '✓ No Carrinho' : '+ Adicionar'}
      </BotaoAdicionar>
    </CardContainer>
  )
}
```

---

## 🎯 Exemplos de Conceitos

### 1️⃣ Template Literals

```jsx
const Button = styled.button`
  background: blue;
  color: white;
`
```

- ✅ Usa template literals (backticks)
- ✅ CSS normal dentro do JavaScript
- ✅ Syntax highlighting funciona

---

### 2️⃣ Props Dinâmicas

```jsx
const Button = styled.button`
  background: ${props => props.primary ? 'blue' : 'gray'};
  font-size: ${props => props.size || '16px'};
  opacity: ${props => props.disabled ? 0.5 : 1};
`

// Uso:
<Button primary>Primary</Button>
<Button size="20px">Grande</Button>
<Button disabled>Desabilitado</Button>
```

---

### 3️⃣ Nesting com &

```jsx
const Card = styled.div`
  background: white;

  /* & = elemento atual (Card) */
  &:hover {
    background: lightgray;
  }

  /* Filho direto */
  & > h2 {
    color: blue;
  }

  /* Classe modificadora */
  &.active {
    border: 2px solid blue;
  }
`
```

---

### 4️⃣ Referência a Outros Componentes

```jsx
const Image = styled.img`
  transition: transform 0.3s;
`

const Card = styled.div`
  /* Quando Card tem hover, Image faz zoom */
  &:hover ${Image} {
    transform: scale(1.1);
  }
`

function Component() {
  return (
    <Card>
      <Image src="foto.jpg" />
    </Card>
  )
}
```

---

### 5️⃣ Animações

```jsx
const Spinner = styled.div`
  width: 50px;
  height: 50px;
  border: 5px solid lightgray;
  border-top: 5px solid blue;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`
```

---

### 6️⃣ Media Queries

```jsx
const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  /* Tablet */
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  /* Mobile */
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`
```

---

### 7️⃣ Props Complexas

```jsx
const Button = styled.button`
  ${props => {
    switch(props.variant) {
      case 'primary':
        return `
          background: blue;
          color: white;
        `
      case 'secondary':
        return `
          background: gray;
          color: white;
        `
      case 'danger':
        return `
          background: red;
          color: white;
        `
      default:
        return `
          background: white;
          color: black;
        `
    }
  }}
`

// Uso:
<Button variant="primary">Salvar</Button>
<Button variant="danger">Excluir</Button>
```

---

### 8️⃣ Extending Styles

```jsx
const Button = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`

// Extender estilos do Button
const PrimaryButton = styled(Button)`
  background: blue;
  color: white;
`

const DangerButton = styled(Button)`
  background: red;
  color: white;
`
```

---

## 🔄 Migração Passo a Passo

### Passo 1: Instalar
```bash
npm install styled-components
```

### Passo 2: Importar
```jsx
import styled from 'styled-components'
```

### Passo 3: Converter CSS para Styled Component

**Antes:**
```jsx
<div className="card">
  <h2 className="title">Título</h2>
</div>
```

```css
.card {
  background: white;
  padding: 20px;
}

.title {
  color: blue;
}
```

**Depois:**
```jsx
const Card = styled.div`
  background: white;
  padding: 20px;
`

const Title = styled.h2`
  color: blue;
`

<Card>
  <Title>Título</Title>
</Card>
```

### Passo 4: Adicionar Props Dinâmicas

```jsx
const Card = styled.div`
  background: ${props => props.dark ? '#333' : 'white'};
  padding: 20px;
`

<Card dark>Conteúdo</Card>
```

---

## 🎨 Exemplo Completo: Nosso Botão

```jsx
import styled from 'styled-components'

// Styled Component com TODOS os conceitos
const BotaoAdicionar = styled.button`
  /* Estilos base */
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;

  /* Props dinâmicas - COR */
  background: ${props => props.adicionado ? '#198754' : '#6c757d'};
  color: white;

  /* Pseudo-classe com nesting */
  &:hover {
    opacity: 0.9;
    
    /* Props dinâmicas - TRANSFORM */
    transform: ${props => props.adicionado ? 'none' : 'translateY(-2px)'};
    
    /* Props dinâmicas - SHADOW */
    box-shadow: ${props => 
      props.adicionado 
        ? 'none' 
        : '0 4px 8px rgba(0, 0, 0, 0.2)'
    };
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* Animação condicional */
  ${props => props.adicionado && `
    animation: pulse 0.5s ease;
  `}

  /* Keyframes inline */
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }

  /* Responsividade */
  @media (max-width: 768px) {
    width: 100%;
  }
`

// Componente React usando o styled component
function CardProduto({ adicionado, onToggle }) {
  return (
    <BotaoAdicionar 
      adicionado={adicionado}
      onClick={onToggle}
    >
      {adicionado ? '✓ No Carrinho' : '+ Adicionar'}
    </BotaoAdicionar>
  )
}

export default CardProduto
```

**Este botão demonstra:**
- ✅ Template literals
- ✅ Props dinâmicas (3 lugares diferentes)
- ✅ Nesting com `&`
- ✅ Animações inline
- ✅ Media queries
- ✅ Pseudo-classes
- ✅ Renderização condicional no JS

---

## 🎓 Exercícios Práticos

### Exercício 1: Converter para Styled Components
Converta este código para usar Styled Components:

```jsx
// ANTES
<div className="box">
  <h2 className="title">Título</h2>
  <p className="description">Descrição</p>
</div>
```

```css
.box {
  background: white;
  padding: 20px;
  border-radius: 8px;
}

.title {
  color: blue;
  font-size: 24px;
}

.description {
  color: gray;
}
```

<details>
<summary>Ver Solução</summary>

```jsx
import styled from 'styled-components'

const Box = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
`

const Title = styled.h2`
  color: blue;
  font-size: 24px;
`

const Description = styled.p`
  color: gray;
`

<Box>
  <Title>Título</Title>
  <Description>Descrição</Description>
</Box>
```
</details>

---

### Exercício 2: Adicionar Props Dinâmicas
Faça o botão mudar de cor baseado na prop `variant`:

```jsx
const Button = styled.button`
  // Seu código aqui
`

<Button variant="primary">Primário</Button>
<Button variant="danger">Perigo</Button>
```

<details>
<summary>Ver Solução</summary>

```jsx
const Button = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  color: white;
  
  background: ${props => {
    switch(props.variant) {
      case 'primary': return 'blue'
      case 'danger': return 'red'
      default: return 'gray'
    }
  }};
`
```
</details>

---

## 📚 Recursos

- [Documentação Styled Components](https://styled-components.com/)
- [Styled Components no GitHub](https://github.com/styled-components/styled-components)
- [Playground Online](https://codesandbox.io/s/styled-components)

---

**Agora você domina CSS-in-JS com Styled Components! 🎉**
