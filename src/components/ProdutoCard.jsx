import './ProdutoCard.css'

function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <div className="produto-card">
      <div className="produto-imagem">
        <img src={imagem} alt={nome} />
      </div>
      <div className="produto-info">
        <h3 className="produto-nome">{nome}</h3>
        <p className="produto-descricao">{descricao}</p>
        <div className="produto-footer">
          <span className="produto-preco">
            R$ {parseFloat(preco).toFixed(2)}
          </span>
          <button className="btn-comprar">Adicionar ao Carrinho</button>
        </div>
      </div>
    </div>
  )
}

export default ProdutoCard
