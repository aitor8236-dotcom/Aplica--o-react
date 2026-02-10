## 📘 Guia de Uso da Aplicação

### Como Usar o Catálogo de Produtos

#### 1️⃣ Primeira Execução
Ao abrir a aplicação, você verá:
- Uma mensagem de "Carregando produtos..." por 2 segundos
- Um spinner animado indicando o carregamento
- Após o carregamento, 6 produtos iniciais serão exibidos

#### 2️⃣ Visualizando Produtos
Cada card de produto exibe:
- **Imagem**: Foto do produto
- **Nome**: Título do produto
- **Descrição**: Detalhes sobre o produto
- **Preço**: Valor em reais (R$)
- **Botão**: "Adicionar ao Carrinho" (visual apenas)

#### 3️⃣ Adicionando Novos Produtos

**Campos do Formulário:**
- **Nome do Produto** * (obrigatório)
  - Exemplo: "Smartphone Samsung Galaxy"
  
- **Preço (R$)** * (obrigatório)
  - Exemplo: 1999.99
  - Use ponto para decimais
  
- **Descrição** * (obrigatório)
  - Exemplo: "Smartphone com tela de 6.5 polegadas..."
  
- **URL da Imagem** (opcional)
  - Exemplo: https://exemplo.com/imagem.jpg
  - Se deixar vazio, será usado um placeholder

**Processo:**
1. Preencha os campos obrigatórios (marcados com *)
2. Clique em "➕ Adicionar Produto"
3. O produto aparecerá imediatamente no catálogo
4. O formulário será limpo automaticamente
5. Um alerta confirmará o cadastro

#### 4️⃣ Contador de Produtos
No final da página, você encontra:
- Total de produtos cadastrados no catálogo
- Atualizado automaticamente ao adicionar produtos

### 🎨 Recursos Visuais

#### Animações
- **Cards**: Efeito de elevação ao passar o mouse
- **Botões**: Mudança de opacidade no hover
- **Spinner**: Animação de rotação durante carregamento

#### Responsividade
- **Desktop**: Grid com múltiplas colunas
- **Tablet**: Grid com 2 colunas
- **Mobile**: Grid com 1 coluna (lista vertical)

### 🔍 Observações Importantes

1. **Validação**: O formulário NÃO será enviado se campos obrigatórios estiverem vazios
2. **Imagens**: Se não fornecer URL, será exibido um placeholder
3. **Preços**: Devem ser números positivos
4. **IDs**: Gerados automaticamente usando timestamp (Date.now())

### 💡 Conceitos React Demonstrados

#### State (useState)
\`\`\`jsx
const [produtos, setProdutos] = useState([])
const [carregando, setCarregando] = useState(true)
\`\`\`
- Gerencia o estado dos produtos e carregamento

#### Props
\`\`\`jsx
<ProdutoCard
  nome={produto.nome}
  preco={produto.preco}
  imagem={produto.imagem}
  descricao={produto.descricao}
/>
\`\`\`
- Passa dados do pai para o componente filho

#### useEffect
\`\`\`jsx
useEffect(() => {
  setTimeout(() => {
    setProdutos(produtosIniciais)
    setCarregando(false)
  }, 2000)
}, [])
\`\`\`
- Executa na montagem do componente
- Simula carregamento assíncrono de API

#### Formulários Controlados
\`\`\`jsx
<input
  value={nome}
  onChange={(e) => setNome(e.target.value)}
/>
\`\`\`
- React controla o valor dos inputs
- Estado sincronizado com o formulário

#### Renderização de Listas
\`\`\`jsx
{produtos.map((produto) => (
  <ProdutoCard key={produto.id} {...produto} />
))}
\`\`\`
- Renderiza dinamicamente usando .map()
- Cada item tem uma key única

### 🧪 Testando a Aplicação

1. **Teste o carregamento inicial**
   - Recarregue a página (F5)
   - Observe o spinner por 2 segundos

2. **Teste o formulário**
   - Tente enviar sem preencher os campos
   - Veja a validação funcionando
   - Adicione um produto completo

3. **Teste a responsividade**
   - Redimensione a janela do navegador
   - Observe o grid se adaptando

4. **Teste com imagens customizadas**
   - Use URLs de imagens da internet
   - Exemplo: https://picsum.photos/300/200

### 📊 Dados Mockados

Os produtos iniciais incluem:
- Notebook Dell Inspiron (R$ 3.499,99)
- Mouse Logitech MX Master (R$ 399,90)
- Teclado Mecânico RGB (R$ 599,00)
- Monitor LG UltraWide 29" (R$ 1.299,99)
- Cadeira Gamer DT3 Sports (R$ 899,90)
- Webcam Logitech C920 (R$ 449,00)

Todos com imagens do Unsplash!

### 🐛 Troubleshooting

**Problema**: Imagens não carregam
- **Solução**: Verifique a URL da imagem
- Use URLs de serviços como Unsplash, Pexels ou Picsum

**Problema**: Produto não é adicionado
- **Solução**: Certifique-se de preencher todos os campos obrigatórios
- Verifique se o preço é um número válido

**Problema**: Formulário não limpa
- **Solução**: Isso é um bug. Recarregue a página (F5)

---

**Divirta-se explorando o catálogo! 🎉**
