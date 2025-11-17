const msgListaVazia = document.querySelector(".msgListaVazia")


export function verificarListaVazia (listaTarefas) {
    const itensLista = listaTarefas.querySelectorAll("li")
    if(itensLista.length === 0) {
        msgListaVazia.style.display = "block"
    } else {
        msgListaVazia.style.display = "none"
    }
}