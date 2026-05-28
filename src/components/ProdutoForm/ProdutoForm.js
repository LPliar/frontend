import './ProdutoForm.css';

import { useEffect, useState } from "react";
function ProdutoForm({ onAdicionar, onAtualizar, produtoEditando }) {
const [nome, setNome] = useState("");
const [preco, setPreco] = useState("");
const [quantidade, setQuantidade] = useState("");
useEffect(() => {
if (produtoEditando) {
setNome(produtoEditando.nome);
setPreco(produtoEditando.preco);
setQuantidade(produtoEditando.quantidade);
}
}, [produtoEditando]);
function handleSubmit(e) {
e.preventDefault();
const produto = {
id: produtoEditando ? produtoEditando.id : Date.now(),
nome,
preco: Number(preco),
quantidade: Number(quantidade)
};
if (produtoEditando) {
onAtualizar(produto);
} else {
onAdicionar(produto);
}
setNome("");
setPreco("");
setQuantidade("");
}
return (
<form onSubmit={handleSubmit}>
<input
placeholder="Nome"
value={nome}
onChange={(e) => setNome(e.target.value)}
/>
<input
placeholder="Preço"
value={preco}
onChange={(e) => setPreco(e.target.value)}
/>
<input
placeholder="Quantidade"
value={quantidade}
onChange={(e) => setQuantidade(e.target.value)}
/>
<button type="submit">Adicionar</button>
</form>
)

}
export default ProdutoForm;