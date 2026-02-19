# 🎨 Refatoração com Styled Components - CSS-in-JS

## 📚 Documentação da Refatoração

Este documento explica a refatoração realizada no componente de produto, aplicando conceitos de **CSS-in-JS** com **Styled Components**.

---

## 🔄 O que foi Refatorado?

### Antes (CSS Tradicional)
```jsx
// ProdutoCard.jsx
import './ProdutoCard.css'

function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <div className="produto-card">
      <div className="produto-imagem">
        <img src={imagem} alt={nome} />
      </div>
      {/* ... */}
    </div>
  )
}
```

### Depois (Styled Components)
```jsx
// CardProduto.jsx
import styled from 'styled-components'

const CardContainer = styled.div`
  background: white;
  border-radius: 12px;
  /* ... */
`

function CardProduto({ nome, preco, imagem, descricao, adicionado }) {
  return (
    <CardContainer>
      {/* ... */}
    </CardContainer>
  )
}
```

---

## ✨ Conceitos Aplicados

### 1. **CSS-in-JS com Template Literals**

Os estilos são escritos usando **template literals** (tagged templates) do JavaScript:

```jsx
const CardContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
`
```

**Vantagens:**
- ✅ Estilos encapsulados no componente
- ✅ Autocomplete e syntax highlighting
- ✅ Sem conflitos de nomes de classes
- ✅ Classes geradas automaticamente (ex: `sc-bdVaJa`)

---

### 2. **Estilização Dinâmica com Props**

O botão muda de cor baseado na prop `adicionado`:

```jsx
const BotaoAdicionar = styled.button`
  background: ${props => props.adicionado ? '#198754' : '#6c757d'};
  color: white;
  
  &:hover {
    transform: ${props => props.adicionado ? 'none' : 'translateY(-2px)'};
  }
  
  ${props => props.adicionado && `
    animation: pulse 0.5s ease;
  `}
`

// Uso:
<BotaoAdicionar adicionado={true}>
  ✓ No Carrinho
</BotaoAdicionar>
```

**Estados:**
- 🟢 **adicionado={true}**: Cor verde (#198754), sem hover animado
- ⚫ **adicionado={false}**: Cor cinza (#6c757d), hover com elevação

---

### 3. **Nesting e Pseudo-seletores**

Styled Components suporta nesting similar ao Sass:

```jsx
const CardContainer = styled.div`
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`
```

**Explicação:**
- `&` representa o elemento pai (self)
- `&:hover` = pseudo-classe hover
- Código mais limpo e legível

---

### 4. **Referência a Outros Styled Components**

Um styled component pode referenciar outro:

```jsx
const ImagemProduto = styled.img`
  transition: transform 0.3s ease;

  ${CardContainer}:hover & {
    transform: scale(1.05);
  }
`
```

**Comportamento:**
- Quando `CardContainer` recebe hover
- A `ImagemProduto` dentro dele faz zoom (scale 1.05)

---

### 5. **Animações e Keyframes**

Animações CSS são definidas diretamente no componente:

```jsx
const BotaoAdicionar = styled.button`
  ${props => props.adicionado && `
    animation: pulse 0.5s ease;
  `}

  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
`
```

**Quando ativa:**
- Ao clicar no botão (adicionado=true)
- Efeito de "pulsação" por 0.5 segundos

---

### 6. **Componentização Semântica**

Cada parte do card é um styled component separado:

```
CardWrapper           (container relativo)
└── BadgeStatus       (badge "✓ Adicionado")
└── CardContainer     (card principal)
    ├── ImagemContainer
    │   └── ImagemProduto
    └── InfoContainer
        ├── NomeProduto
        ├── DescricaoProduto
        └── CardFooter
            ├── PrecoProduto
            └── BotaoAdicionar
```

**Benefícios:**
- Código autodocumentado
- Fácil manutenção
- Reutilizável
- Hierarquia clara

---

### 7. **Media Queries Embutidas**

Responsividade integrada no componente:

```jsx
const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`
```

**Comportamento:**
- Desktop: layout horizontal
- Mobile: layout vertical empilhado

---

## 🆚 Comparação: Antes vs Depois

| Aspecto | CSS Tradicional | Styled Components |
|---------|----------------|-------------------|
| **Escopo** | Global (pode haver conflitos) | Local (escopo isolado) |
| **Classes** | Nomes manuais de classes | Geradas automaticamente |
| **Props** | Requer className condicional | Props diretamente no estilo |
| **Manutenção** | Arquivos separados | Tudo no mesmo arquivo |
| **TypeScript** | Sem tipagem de estilos | Tipagem completa de props |
| **Dead Code** | Estilos não usados podem ficar | Removidos automaticamente |
| **Bundle Size** | CSS completo sempre | Apenas estilos usados |

---

## 🎯 Requisitos Implementados

### ✅ 1. Estrutura Inicial
- [CardProduto.jsx](../src/components/CardProduto.jsx) - Componente criado
- Props: nome, preço, imagem, descrição, adicionado
- Dados dinâmicos vindos do estado

### ✅ 2. Refatoração com CSS-in-JS
- ✔️ Biblioteca: **Styled Components**
- ✔️ Template literals para estilos
- ✔️ Todos os estilos em JavaScript
- ✔️ Sem arquivos .css para o CardProduto

### ✅ 3. Estilização Dinâmica
- ✔️ Prop `adicionado` controla a cor do botão
- ✔️ **true**: verde (#198754) - "✓ No Carrinho"
- ✔️ **false**: cinza (#6c757d) - "+ Adicionar"
- ✔️ Animação de pulsação ao adicionar
- ✔️ Badge de status visível quando adicionado

### ✅ 4. Componentização e Organização
- ✔️ 10 styled components organizados no arquivo
- ✔️ Nomes semânticos e descritivos
- ✔️ Comentários explicativos
- ✔️ Hierarquia clara e lógica
- ✔️ Boas práticas de estruturação

---

## 🚀 Como Funciona

### Estado no CatalogoProdutos

```jsx
const [produtosAdicionados, setProdutosAdicionados] = useState([])

const toggleProdutoCarrinho = (produtoId) => {
  setProdutosAdicionados(prevState => {
    if (prevState.includes(produtoId)) {
      return prevState.filter(id => id !== produtoId)  // Remove
    } else {
      return [...prevState, produtoId]  // Adiciona
    }
  })
}
```

### Renderização do CardProduto

```jsx
<CardProduto
  id={produto.id}
  nome={produto.nome}
  preco={produto.preco}
  imagem={produto.imagem}
  descricao={produto.descricao}
  adicionado={produtosAdicionados.includes(produto.id)}
  onToggleAdicionar={toggleProdutoCarrinho}
/>
```

### Fluxo de Interação

1. **Usuário clica** no botão "Adicionar"
2. **handleClick** chama `onToggleAdicionar(id)`
3. **toggleProdutoCarrinho** adiciona ID ao array
4. **Re-render** com `adicionado={true}`
5. **Botão muda** para verde com "✓ No Carrinho"
6. **Badge aparece** no canto superior direito
7. **Contador** atualiza no rodapé

---

## 🎨 Styled Components Criados

### 1. `CardWrapper`
Container com posicionamento relativo para o badge.

### 2. `BadgeStatus`
Badge "✓ Adicionado" que aparece quando o produto está no carrinho.

### 3. `CardContainer`
Container principal do card com hover animado.

### 4. `ImagemContainer`
Wrapper da imagem com overflow hidden.

### 5. `ImagemProduto`
Imagem com zoom no hover do card pai.

### 6. `InfoContainer`
Container das informações com flex-grow.

### 7. `NomeProduto`
Título do produto estilizado.

### 8. `DescricaoProduto`
Descrição do produto com grow automático.

### 9. `CardFooter`
Footer responsivo com preço e botão.

### 10. `PrecoProduto`
Preço destacado em roxo/azul.

### 11. `BotaoAdicionar` ⭐
**Botão com estilização dinâmica baseada em `adicionado`:**
- Cores condicionais
- Animações condicionais
- Texto dinâmico

---

## 🔍 Exemplo de Estilização Dinâmica

### Código Completo do Botão

```jsx
const BotaoAdicionar = styled.button`
  /* Cor dinâmica baseada em props */
  background: ${props => props.adicionado ? '#198754' : '#6c757d'};
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;

  &:hover {
    opacity: 0.9;
    /* Hover condicional */
    transform: ${props => props.adicionado ? 'none' : 'translateY(-2px)'};
    box-shadow: ${props => props.adicionado ? 'none' : '0 4px 8px rgba(0, 0, 0, 0.2)'};
  }

  &:active {
    transform: translateY(0);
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
```

### Uso

```jsx
<BotaoAdicionar adicionado={adicionado} onClick={handleClick}>
  {adicionado ? '✓ No Carrinho' : '+ Adicionar'}
</BotaoAdicionar>
```

---

## 📊 Métricas

### Componentes Styled
- **Total**: 11 styled components
- **Com props dinâmicas**: 2 (BotaoAdicionar, BadgeStatus)
- **Com animações**: 2 (BotaoAdicionar, CardContainer)
- **Com media queries**: 1 (CardFooter)

### Linhas de Código
- **CardProduto.jsx**: ~165 linhas
- **Estilos**: ~120 linhas
- **Lógica**: ~20 linhas
- **Comentários**: ~25 linhas

---

## 🎓 Conceitos de CSS-in-JS Aplicados

### ✅ Aula 1: Fundamentos CSS-in-JS
- Template literals para estilos
- Escopo local automático
- Classes geradas dinamicamente
- JavaScript + CSS integrados

### ✅ Aula 2: Styled Components
- Sintaxe `styled.elemento`
- Nesting com `&`
- Props para estilização
- Referência entre componentes

### ✅ Aula 3: Emotion (conceitos similares)
- Template literals
- Props dinâmicas
- Componentização
- Animações embutidas

---

## 🔗 Arquivos Relacionados

- [CardProduto.jsx](../src/components/CardProduto.jsx) - Componente refatorado
- [CatalogoProdutos.jsx](../src/pages/CatalogoProdutos.jsx) - Página que usa o componente
- [package.json](../package.json) - Dependências (styled-components)

---

## 🚦 Testando a Aplicação

### 1. Testar Estilização Dinâmica
1. Abra a aplicação em http://localhost:5173
2. Clique em "Adicionar" em qualquer produto
3. Observe:
   - Botão muda de cinza para verde
   - Texto muda para "✓ No Carrinho"
   - Badge aparece no canto superior direito
   - Animação de pulsação no botão
   - Contador de carrinho aumenta

### 2. Testar Toggle
1. Clique novamente no botão verde
2. Observe:
   - Botão volta para cinza
   - Texto volta para "+ Adicionar"
   - Badge desaparece
   - Contador diminui

### 3. Testar Responsividade
1. Redimensione a janela do navegador
2. Observe o layout se adaptando
3. Em mobile: botão fica full-width

### 4. Testar Hover
1. Passe o mouse sobre os cards
2. Veja:
   - Card se eleva
   - Imagem faz zoom
   - Botão tem sombra (apenas se não adicionado)

---

## 💡 Próximos Passos (Opcional)

- [ ] Implementar temas com ThemeProvider
- [ ] Adicionar dark mode
- [ ] Criar variantes de botões
- [ ] Implementar animações de entrada
- [ ] Adicionar carregamento skeleton
- [ ] Persistir carrinho no localStorage

---

## 📖 Referências

- [Styled Components Docs](https://styled-components.com/)
- [CSS-in-JS Benefits](https://cssinjs.org/)
- [React Documentation](https://react.dev/)

---

**Refatoração concluída com sucesso! 🎉**

Todos os conceitos de CSS-in-JS, Styled Components e estilização dinâmica foram aplicados.
