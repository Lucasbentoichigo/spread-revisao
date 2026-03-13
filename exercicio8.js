const produto = {
 nome: "Notebook",
 preco: 3000
}

produtoAtualizado = {
    ...produto,
    preco:3500
}

console.log(produtoAtualizado);
