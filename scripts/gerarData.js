function gerarData () {

      const diaSemana = new Date().toLocaleDateString("pt-BR", {weekday: "long"} )
    const data = new Date().toLocaleDateString()
    const hora = new Date().toLocaleTimeString("pt-BR", {hour: "numeric", minute: "numeric"})
    
    const dataCompleta = `${diaSemana}  ${data} às ${hora}`

    return dataCompleta

} 

export default gerarData