import { useState } from 'react'
import './FormularioProduto.css'

function FormularioProduto({ onAdicionarProduto }) {
  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [descricao, setDescricao] = useState('')
  const [imagem, setImagem] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validação dos campos obrigatórios
    if (!nome.trim() || !preco || !descricao.trim()) {
      alert('Por favor, preencha todos os campos obrigatórios!')
      return
    }

    // Criar novo produto
    const novoProduto = {
      id: Date.now(),
      nome: nome.trim(),
      preco: parseFloat(preco),
      descricao: descricao.trim(),
      imagem: imagem.trim() || 'https://via.placeholder.com/300x200?text=Sem+Imagem'
    }

    // Chamar função de callback para adicionar produto
    onAdicionarProduto(novoProduto)

    // Limpar formulário
    setNome('')
    setPreco('')
    setDescricao('')
    setImagem('')
  }

  return (
    <div className="formulario-container">
      <h2>📝 Adicionar Novo Produto</h2>
      <form onSubmit={handleSubmit} className="formulario-produto">
        <div className="form-group">
          <label htmlFor="nome">Nome do Produto *</label>
          <input
            type="text"
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Notebook Dell"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="preco">Preço (R$) *</label>
          <input
            type="number"
            id="preco"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            placeholder="Ex: 2999.99"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="descricao">Descrição *</label>
          <textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descreva o produto..."
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="imagem">URL da Imagem (opcional)</label>
          <input
            type="url"
            id="imagem"
            value={imagem}
            onChange={(e) => setImagem(e.target.value)}
            placeholder="https://exemplo.com/imagem.jpg"
          />
        </div>

        <button type="submit" className="btn-submit">
          ➕ Adicionar Produto
        </button>
      </form>
    </div>
  )
}

export default FormularioProduto
