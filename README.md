# 🛍️ Catálogo de Produtos - Aplicação React

Uma aplicação front-end desenvolvida em React para exibir e gerenciar um catálogo de produtos. Projeto criado para aplicar conceitos de componentes reutilizáveis, JSX, props, state, formulários controlados e hooks (useEffect).

## 📋 Requisitos Implementados

### ✅ 1. Estrutura do Projeto
- ✔️ Criado com **Vite** para melhor performance
- ✔️ Organização em pastas: `components/`, `pages/`, `src/`

### ✅ 2. Componentes Reutilizáveis
- ✔️ **ProdutoCard**: Componente para exibir informações de produtos
- ✔️ Recebe props: nome, preço, imagem e descrição
- ✔️ Design responsivo e animado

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
│   │   ├── ProdutoCard.jsx
│   │   ├── ProdutoCard.css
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
└── .gitignore
\`\`\`

## 🎨 Funcionalidades

### 1. Visualização de Produtos
- Cards visuais com imagem, nome, descrição e preço
- Efeito hover nos cards
- Layout em grid responsivo
- Contador total de produtos

### 2. Adicionar Produtos
- Formulário intuitivo para cadastro
- Validação de campos obrigatórios
- URL de imagem opcional (usa placeholder se não fornecida)
- Limpeza automática do formulário após envio

### 3. Carregamento Simulado
- Spinner de carregamento animado
- Simulação de requisição API
- Feedback visual durante o carregamento

### 4. Estado Vazio
- Mensagem amigável quando não há produtos
- Incentivo para adicionar o primeiro produto

## 🛠️ Tecnologias Utilizadas

- **React 18.3** - Biblioteca JavaScript para interfaces
- **Vite 6.0** - Build tool e dev server
- **CSS3** - Estilização com animações e gradientes
- **Hooks**: useState, useEffect

## 📚 Conceitos Aplicados

1. **Componentes Funcionais**: Todos os componentes são funções
2. **Props**: Passagem de dados entre componentes
3. **State**: Gerenciamento de estado com useState
4. **Formulários Controlados**: Inputs controlados pelo state
5. **useEffect**: Efeitos colaterais e ciclo de vida
6. **Renderização Condicional**: Exibição baseada em condições
7. **Renderização de Listas**: Uso de .map() e keys
8. **Event Handlers**: Manipulação de eventos do usuário
9. **CSS Modules**: Estilos isolados por componente

## 🎯 Melhorias Futuras

- [ ] Persistência de dados no localStorage
- [ ] Edição e remoção de produtos
- [ ] Filtros e busca de produtos
- [ ] Ordenação por preço/nome
- [ ] Categorias de produtos
- [ ] Carrinho de compras funcional
- [ ] Integração com API real

## 📝 Licença

Projeto desenvolvido para fins educacionais.

---

Desenvolvido com ❤️ usando React + Vite
