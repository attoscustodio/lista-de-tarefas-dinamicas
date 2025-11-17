import gerarData from "./gerarData.js"
const inputTarefa = document.querySelector(".input-item")

let contador = 0
let contadorTarefa = 0

export function criarItemLista() {

       

    // validação do input, para nao salvar nenhum item vazio na lista.
    if (inputTarefa.value === "") {

        alert("Impossivel salvar campo vazio!")
        return
    }


    // criando elementos e atribuindo classes e ids

    const itemLista = document.createElement("li")
    itemLista.id = "itemLista"

    const checkTarefa = document.createElement("input")
    checkTarefa.type = "checkbox"
    checkTarefa.id = "checkTarefa-" + contador++

    const nomeTarefa = document.createElement("label")
    nomeTarefa.classList.add("nomeTarefa")
    nomeTarefa.setAttribute('for', 'checkTarefa-' + contadorTarefa++)
    nomeTarefa.innerText = inputTarefa.value


    checkTarefa.addEventListener("change", () => {
        if (checkTarefa.checked) {
            nomeTarefa.classList.add("nomeChecked")
        }else {
            nomeTarefa.classList.remove("nomeChecked")
        }

    })

    const dataCompleta = gerarData()
    const printData = document.createElement("p")
    printData.innerText = dataCompleta
    printData.classList.add("texto-data")

    const containerTarefa = document.createElement("div")
    containerTarefa.classList.add("containerItemLista")
    


    // Adicionando aos elementos "Pais" seus respectivos "Filhos"

    containerTarefa.appendChild(checkTarefa)
    containerTarefa.appendChild(nomeTarefa)

    itemLista.appendChild(containerTarefa)
    itemLista.appendChild(printData)

    



    //limpa o campo de input apos inserir as informações na lista, evitando que seja adicionada duas coisas com um click duplo sem querer
    inputTarefa.value = ""


    return itemLista
}