import './App.css';
import ProdutoForm from './components/ProdutoForm/ProdutoForm';
import ListaProdutos from './components/ListaProdutos/ListaProdutos';
import { useState } from "react";

function App() {

  const [produtos, setProdutos] = useState([
    { id: 1, nome: "Mouse", preco: 80, quantidade: 20 },
    { id: 2, nome: "Teclado", preco: 150, quantidade: 10 }
  ]);

  const [produtoEditando, setProdutoEditando] = useState(null);

  function adicionarProduto(novoProduto) {
    setProdutos([...produtos, novoProduto]);
  }

  function removerProduto(id) {
    const novosProdutos = produtos.filter(
      (produto) => produto.id !== id
    );

    setProdutos(novosProdutos);
  }

  function iniciarEdicao(produto) {
    setProdutoEditando(produto);
  }

  function atualizarProduto(produtoAtualizado) {
    const listaAtualizada = produtos.map((produto) =>
      produto.id === produtoAtualizado.id
        ? produtoAtualizado
        : produto
    );

    setProdutos(listaAtualizada);
    setProdutoEditando(null);
  }

  return (
    <div className="App">
      <h1>Sistema de Produtos</h1>

      <ProdutoForm
        onAdicionar={adicionarProduto}
        onAtualizar={atualizarProduto}
        produtoEditando={produtoEditando}
      />

      <ListaProdutos
        produtos={produtos}
        onRemover={removerProduto}
        onEditar={iniciarEdicao}
      />
    </div>
  );
}

export default App;