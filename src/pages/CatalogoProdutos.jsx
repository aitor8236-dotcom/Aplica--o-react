import { useState, useEffect } from 'react'
import CardProduto from '../components/CardProduto'
import FormularioProduto from '../components/FormularioProduto'
import './CatalogoProdutos.css'

// Dados mockados para simular uma API
const produtosIniciais = [
  {
    id: 1,
    nome: 'Notebook Dell Inspiron',
    preco: 3499.99,
    descricao: 'Notebook com Intel Core i5, 8GB RAM, 256GB SSD. Ideal para trabalho e estudos.',
    imagem: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300&h=200&fit=crop'
  },
  {
    id: 2,
    nome: 'Mouse Logitech MX Master',
    preco: 399.90,
    descricao: 'Mouse ergonômico sem fio com alta precisão e bateria de longa duração.',
    imagem: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop'
  },
  {
    id: 3,
    nome: 'Teclado Mecânico RGB',
    preco: 599.00,
    descricao: 'Teclado mecânico com switches blue, iluminação RGB personalizável.',
    imagem: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=200&fit=crop'
  },
  {
    id: 4,
    nome: 'Monitor LG UltraWide 29"',
    preco: 1299.99,
    descricao: 'Monitor ultrawide Full HD, ideal para multitarefas e produtividade.',
    imagem: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop'
  },
  {
    id: 5,
    nome: 'Cadeira Gamer DT3 Sports',
    preco: 899.90,
    descricao: 'Cadeira ergonômica com ajuste de altura e reclinável até 180 graus.',
    imagem: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=300&h=200&fit=crop'
  },
  {
    id: 6,
    nome: 'Webcam Logitech C920',
    preco: 449.00,
    descricao: 'Webcam Full HD 1080p com foco automático e microfone embutido.',
    imagem: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=200&fit=crop'
  }
]

function CatalogoProdutos() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [produtosAdicionados, setProdutosAdicionados] = useState([])

  // Simular carregamento de dados da API com useEffect
  useEffect(() => {
    console.log('Iniciando carregamento dos produtos...')
    
    // Simular delay de uma requisição API
    const timer = setTimeout(() => {
      setProdutos(produtosIniciais)
      setCarregando(false)
      console.log('Produtos carregados com sucesso!')
    }, 2000) // 2 segundos de delay

    // Cleanup function
    return () => clearTimeout(timer)
  }, []) // Array vazio significa que roda apenas uma vez na montagem

  // Função para adicionar novo produto
  const adicionarProduto = (novoProduto) => {
    setProdutos([...produtos, novoProduto])
    alert(`Produto "${novoProduto.nome}" adicionado com sucesso!`)
  }

  // Função para toggle (adicionar/remover do carrinho)
  const toggleProdutoCarrinho = (produtoId) => {
    setProdutosAdicionados(prevState => {
      if (prevState.includes(produtoId)) {
        // Remover do carrinho
        return prevState.filter(id => id !== produtoId)
      } else {
        // Adicionar ao carrinho
        return [...prevState, produtoId]
      }
    })
  }

  return (
    <div className="catalogo-container">
      {/* Formulário de cadastro */}
      <FormularioProduto onAdicionarProduto={adicionarProduto} />

      {/* Área de produtos */}
      <div className="produtos-section">
        <h2>🛒 Nossos Produtos</h2>
        
        {carregando ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Carregando produtos...</p>
          </div>
        ) : produtos.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum produto cadastrado ainda. Adicione o primeiro produto acima!</p>
          </div>
        ) : (
          <div className="produtos-grid">
            {produtos.map((produto) => (
              <CardProduto
                key={produto.id}
                id={produto.id}
                nome={produto.nome}
                preco={produto.preco}
                imagem={produto.imagem}
                descricao={produto.descricao}
                adicionado={produtosAdicionados.includes(produto.id)}
                onToggleAdicionar={toggleProdutoCarrinho}
              />
            ))}
          </div>
        )}
      </div>

      {/* Contador de produtos */}
      {!carregando && produtos.length > 0 && (
        <div className="counters-container">
          <div className="produtos-counter">
            Total de produtos: <strong>{produtos.length}</strong>
          </div>
          {produtosAdicionados.length > 0 && (
            <div className="carrinho-counter">
              🛒 No carrinho: <strong>{produtosAdicionados.length}</strong>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default CatalogoProdutos
