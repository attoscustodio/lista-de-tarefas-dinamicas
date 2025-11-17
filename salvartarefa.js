import { criarItemLista } from "./scripts/criarItemLista.js"
import { verificarListaVazia } from "./scripts/verificarListaVazia.js"
const bttnSalvar = document.querySelector(".button-item")
const listaTarefas = document.querySelector(".lista")



bttnSalvar.addEventListener("click", (evento) => {

    evento.preventDefault() // evitando funcionalidade nativa do formulario, para nao atualizar a pagina e perder os dados antigos sempre que adicionar uma nova tarefa ou apertar o botao dnv

    var itemLista = criarItemLista()
    listaTarefas.appendChild(itemLista)
    verificarListaVazia(listaTarefas)


})


verificarListaVazia(listaTarefas)