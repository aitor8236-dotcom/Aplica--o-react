# 🎨 Guia de Uso - Styled Components

## 🚀 Como Usar a Aplicação Refatorada

A aplicação foi refatorada para utilizar **Styled Components** (CSS-in-JS), trazendo estilos dinâmicos e componentização avançada.

---

## 🎯 Nova Funcionalidade: Carrinho de Compras

### 1. **Adicionar Produto ao Carrinho**

Clique no botão **"+ Adicionar"** em qualquer produto:

- ✅ Botão muda para **verde** (#198754)
- ✅ Texto muda para **"✓ No Carrinho"**
- ✅ Badge **"✓ Adicionado"** aparece no canto do card
- ✅ Animação de **pulsação** no botão
- ✅ Contador de carrinho aparece no rodapé

### 2. **Remover Produto do Carrinho**

Clique novamente no botão verde **"✓ No Carrinho"**:

- ❌ Botão volta para **cinza** (#6c757d)
- ❌ Texto volta para **"+ Adicionar"**
- ❌ Badge desaparece
- ❌ Contador é atualizado

### 3. **Visualizar Contadores**

No rodapé da página, você encontra:

- **Total de produtos**: Quantidade total no catálogo
- **No carrinho** (verde): Quantidade de produtos selecionados

---

## 🎨 Recursos Visuais com Styled Components

### ✨ Animações

1. **Hover nos Cards**
   - Card se eleva (translateY)
   - Sombra aumenta
   - Imagem faz zoom suave

2. **Botão de Adicionar**
   - Hover com elevação (apenas se não adicionado)
   - Pulsação ao adicionar ao carrinho
   - Transições suaves

3. **Badge de Status**
   - Fade in/out suave
   - Posição absoluta no canto superior direito

4. **Contador de Carrinho**
   - Slide in animado ao aparecer

### 📱 Responsividade

**Desktop (> 768px)**
- Grid com múltiplas colunas
- Layout horizontal no footer do card
- Preço e botão lado a lado

**Mobile (< 768px)**
- Grid com uma coluna
- Layout vertical no footer
- Botão full-width
- Contadores empilhados

---

## 🧪 Testando os Conceitos

### Teste 1: Estilização Dinâmica com Props

```jsx
// O botão muda baseado na prop 'adicionado'
<BotaoAdicionar adicionado={true}>   // Verde
<BotaoAdicionar adicionado={false}>  // Cinza
```

**Como testar:**
1. Adicione um produto
2. Veja a mudança de cor
3. Remova o produto
4. Veja voltar ao cinza

### Teste 2: Animações Condicionais

```jsx
// Animação só acontece quando adicionado=true
${props => props.adicionado && `
  animation: pulse 0.5s ease;
`}
```

**Como testar:**
1. Clique em "Adicionar"
2. Observe a animação de pulsação
3. Clique novamente
4. Botão não pulsa (apenas muda cor)

### Teste 3: Nesting CSS

```jsx
// Imagem faz zoom quando o card tem hover
${CardContainer}:hover & {
  transform: scale(1.05);
}
```

**Como testar:**
1. Passe o mouse sobre qualquer card
2. Veja a imagem fazer zoom
3. Remova o mouse
4. Imagem volta ao tamanho normal

### Teste 4: Media Queries

```jsx
@media (max-width: 768px) {
  flex-direction: column;
}
```

**Como testar:**
1. Redimensione a janela do navegador
2. Veja o layout se adaptando
3. Em mobile: botões ficam empilhados

---

## 🎓 Conceitos CSS-in-JS Demonstrados

### 1. **Template Literals**
```jsx
const Button = styled.button`
  background: blue;
  color: white;
`
```

### 2. **Props Dinâmicas**
```jsx
background: ${props => props.primary ? 'blue' : 'gray'};
```

### 3. **Nesting**
```jsx
&:hover {
  opacity: 0.8;
}
```

### 4. **Referências entre Componentes**
```jsx
${OutroComponente}:hover & {
  transform: scale(1.1);
}
```

### 5. **Animações Inline**
```jsx
@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}
```

---

## 🔄 Fluxo de Dados

```
CatalogoProdutos (Estado)
    ↓
produtosAdicionados = [1, 3, 5]
    ↓
CardProduto (Props)
    ↓
adicionado={produtosAdicionados.includes(id)}
    ↓
BotaoAdicionar (Styled Component)
    ↓
background: ${props => props.adicionado ? verde : cinza}
```

---

## 📊 Componentes da Aplicação

### Componentes React
1. **App.jsx** - Componente raiz
2. **CatalogoProdutos.jsx** - Página principal
3. **CardProduto.jsx** - Card com Styled Components ⭐
4. **FormularioProduto.jsx** - Formulário de cadastro
5. **ProdutoCard.jsx** - Card antigo (mantido para comparação)

### Styled Components no CardProduto
1. CardWrapper
2. BadgeStatus
3. CardContainer
4. ImagemContainer
5. ImagemProduto
6. InfoContainer
7. NomeProduto
8. DescricaoProduto
9. CardFooter
10. PrecoProduto
11. BotaoAdicionar ⭐ (com props dinâmicas)

---

## 🎯 Checklist de Teste

### Funcionalidades Básicas
- [ ] Carregamento inicial dos produtos (2 segundos)
- [ ] Exibição de 6 produtos mockados
- [ ] Formulário adiciona novos produtos
- [ ] Contador de produtos funciona

### Styled Components
- [ ] Cards usam styled-components (inspecione no DevTools)
- [ ] Classes auto-geradas (ex: `sc-bdVaJa`)
- [ ] Estilos aplicados corretamente
- [ ] Sem arquivos .css para CardProduto

### Estilização Dinâmica
- [ ] Botão cinza quando não adicionado
- [ ] Botão verde quando adicionado
- [ ] Badge aparece/desaparece corretamente
- [ ] Animação de pulsação funciona
- [ ] Hover diferenciado entre estados

### Responsividade
- [ ] Layout adapta em diferentes tamanhos
- [ ] Botões ficam full-width no mobile
- [ ] Grid ajusta número de colunas
- [ ] Contadores empilham no mobile

### Animações
- [ ] Card eleva no hover
- [ ] Imagem faz zoom no hover
- [ ] Botão pulsa ao adicionar
- [ ] Transições suaves

---

## 🐛 Possíveis Problemas

### Problema: Classes estranhas no HTML
```html
<div class="sc-bdVaJa fHkLmP">
```

**Solução:** Isso é NORMAL! Styled Components gera classes únicas automaticamente.

### Problema: Estilos não aparecem
1. Verifique se `styled-components` está instalado
2. Rode `npm install` novamente
3. Reinicie o servidor (`npm run dev`)

### Problema: Botão não muda de cor
1. Verifique se a prop `adicionado` está sendo passada
2. Abra o console para ver erros
3. Inspecione o elemento no DevTools

---

## 🎨 Comparação Visual

### Botão Não Adicionado
```
┌─────────────────────┐
│                     │
│  Cinza #6c757d     │
│  + Adicionar       │
│  Hover: Eleva      │
│                     │
└─────────────────────┘
```

### Botão Adicionado
```
┌─────────────────────┐
│  ✓ Adicionado      │  ← Badge
│                     │
│  Verde #198754     │
│  ✓ No Carrinho     │
│  Hover: Sem efeito │
│                     │
└─────────────────────┘
```

---

## 📖 Documentação Adicional

- [REFATORACAO_CSS-IN-JS.md](REFATORACAO_CSS-IN-JS.md) - Documentação técnica completa
- [README.md](README.md) - Documentação geral do projeto
- [Styled Components Docs](https://styled-components.com/) - Documentação oficial

---

## 🎉 Experimente!

1. Adicione produtos ao carrinho
2. Observe as mudanças visuais
3. Teste a responsividade
4. Adicione novos produtos pelo formulário
5. Veja como os novos produtos também funcionam!

---

**Divirta-se explorando CSS-in-JS com Styled Components! 🚀**
