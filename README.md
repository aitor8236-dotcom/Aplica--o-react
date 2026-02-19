# 🛍️ Catálogo de Produtos - Aplicação React

Uma aplicação front-end desenvolvida em React para exibir e gerenciar um catálogo de produtos. Projeto criado para aplicar conceitos de componentes reutilizáveis, JSX, props, state, formulários controlados, hooks (useEffect) e **CSS-in-JS com Styled Components**.

## 🎨 NOVO: Refatoração com Styled Components

A aplicação foi **refatorada** para utilizar **CSS-in-JS** com **Styled Components**, implementando:

✨ **Estilização Dinâmica**
- Botão que muda de cor baseado na prop `adicionado`
- Verde (#198754) quando no carrinho
- Cinza (#6c757d) quando não adicionado

✨ **Carrinho Interativo**
- Adicione/remova produtos do carrinho
- Badge de status "✓ Adicionado"
- Contador de produtos no carrinho
- Animação de pulsação ao adicionar

✨ **11 Styled Components**
- Template literals para estilos
- Props dinâmicas
- Nesting CSS
- Animações embutidas

➡️ **Veja:** [REFATORACAO_CSS-IN-JS.md](REFATORACAO_CSS-IN-JS.md) para documentação técnica completa  
➡️ **Guia:** [GUIA_STYLED_COMPONENTS.md](GUIA_STYLED_COMPONENTS.md) para guia de uso

---

## 📋 Requisitos Implementados

### ✅ 1. Estrutura do Projeto
- ✔️ Criado com **Vite** para melhor performance
- ✔️ Organização em pastas: `components/`, `pages/`, `src/`

### ✅ 2. Componentes Reutilizáveis
- ✔️ **ProdutoCard**: Componente original com CSS tradicional
- ✔️ **CardProduto**: Componente refatorado com Styled Components ⭐
- ✔️ Recebe props: nome, preço, imagem, descrição e **adicionado**
- ✔️ Design responsivo e animado
- ✔️ 11 styled components individuais

### ✅ 3. Listagem Dinâmica
- ✔️ Uso de `useState` para gerenciar a lista de produtos
- ✔️ Renderização dinâmica com `.map()`
- ✔️ Grid responsivo para exibição dos produtos

### ✅ 4. Formulário de Cadastro
- ✔️ Formulário controlado com React
- ✔️ Campos: nome, preço, descrição e imagem (opcional)
- ✔️ Validação de campos obrigatórios
- ✔️ Feedback visual ao adicionar produtos

### ✅ 5. Simulação de API com useEffect
- ✔️ Hook `useEffect` para carregar produtos iniciais
- ✔️ Simulação de delay de requisição (2 segundos)
- ✔️ Estado de carregamento com spinner animado
- ✔️ Mensagem "Carregando..." durante o fetch

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação
\`\`\`bash
# As dependências já foram instaladas, mas se precisar reinstalar:
npm install
\`\`\`

### Executar em Desenvolvimento
\`\`\`bash
npm run dev
\`\`\`

A aplicação estará disponível em `http://localhost:5173`

### Build para Produção
\`\`\`bash
npm run build
\`\`\`

## 📁 Estrutura de Arquivos

\`\`\`
Aplicação react/
├── src/
│   ├── components/
│   │   ├── ProdutoCard.jsx           (CSS tradicional)
│   │   ├── ProdutoCard.css
│   │   ├── CardProduto.jsx           (Styled Components) ⭐
│   │   ├── FormularioProduto.jsx
│   │   └── FormularioProduto.css
│   ├── pages/
│   │   ├── CatalogoProdutos.jsx
│   │   └── CatalogoProdutos.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md                          (este arquivo)
├── REFATORACAO_CSS-IN-JS.md          (docs técnicas) ⭐
├── GUIA_STYLED_COMPONENTS.md         (guia de uso) ⭐
└── GUIA_USO.md
\`\`\`

## 🎨 Funcionalidades

### 1. Visualização de Produtos
- Cards visuais com imagem, nome, descrição e preço
- Efeito hover nos cards com elevação
- Zoom na imagem ao hover
- Layout em grid responsivo
- Contador total de produtos

### 2. Carrinho de Compras ⭐ NOVO
- **Adicionar/remover produtos do carrinho**
- Botão com estilização dinâmica:
  - Verde (#198754) quando adicionado
  - Cinza (#6c757d) quando não adicionado
- Badge "✓ Adicionado" no card
- Animação de pulsação ao adicionar
- Contador de produtos no carrinho

### 3. Adicionar Novos Produtos
- Formulário intuitivo para cadastro
- Validação de campos obrigatórios
- URL de imagem opcional (usa placeholder se não fornecida)
- Limpeza automática do formulário após envio

### 4. Carregamento Simulado
- Spinner de carregamento animado
- Simulação de requisição API (2 segundos)
- Feedback visual durante o carregamento

### 5. Estado Vazio
- Mensagem amigável quando não há produtos
- Incentivo para adicionar o primeiro produto

## 🛠️ Tecnologias Utilizadas

- **React 18.3** - Biblioteca JavaScript para interfaces
- **Vite 6.0** - Build tool e dev server
- **Styled Components 6.1** - CSS-in-JS ⭐
- **CSS3** - Estilização com animações e gradientes
- **Hooks**: useState, useEffect

## 📚 Conceitos Aplicados

### React Fundamentals
1. **Componentes Funcionais**: Todos os componentes são funções
2. **Props**: Passagem de dados entre componentes (incluindo props dinâmicas)
3. **State**: Gerenciamento de estado com useState
4. **Formulários Controlados**: Inputs controlados pelo state
5. **useEffect**: Efeitos colaterais e ciclo de vida
6. **Renderização Condicional**: Exibição baseada em condições
7. **Renderização de Listas**: Uso de .map() e keys
8. **Event Handlers**: Manipulação de eventos do usuário

### CSS-in-JS com Styled Components ⭐
9. **Template Literals**: Estilos escritos com template strings
10. **Props Dinâmicas**: Estilos que mudam baseado em props
11. **Nesting CSS**: Seletores aninhados com `&`
12. **Referências entre Componentes**: Um styled component referencia outro
13. **Animações Inline**: @keyframes dentro do JS
14. **Media Queries**: Responsividade embutida nos componentes
15. **Componentização CSS**: Cada elemento visual é um componente

## 🎯 Melhorias Futuras

### Funcionalidades
- [ ] Persistência do carrinho no localStorage
- [ ] Edição e remoção de produtos
- [ ] Filtros e busca de produtos
- [ ] Ordenação por preço/nome
- [ ] Categorias de produtos
- [ ] Página de checkout do carrinho

### Styled Components
- [ ] Implementar ThemeProvider para temas
- [ ] Adicionar dark mode
- [ ] Criar variantes de botões (primary, secondary, danger)
- [ ] Skeleton loading com styled-components
- [ ] Migrar todos componentes para CSS-in-JS
- [ ] Carrinho de compras funcional
- [ ] Integração com API real

## 📝 Licença

Projeto desenvolvido para fins educacionais.

---

Desenvolvido com ❤️ usando React + Vite
