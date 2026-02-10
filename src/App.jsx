import { useState, useEffect } from 'react'
import './App.css'
import CatalogoProdutos from './pages/CatalogoProdutos'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🛍️ Catálogo de Produtos</h1>
      </header>
      <CatalogoProdutos />
    </div>
  )
}

export default App
