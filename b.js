function verificarVelocidade() {

    let inPermitida = document.getElementById("inPermitida")
    let inCondutor = document.getElementById("inCondutor")
    let outResultado = document.getElementById("outResultado")
    
    let permitida = Number(inPermitida.value)
    let condutor = Number(inCondutor.value)
    
    let limite = permitida * 1.2
    
    if (condutor <= permitida) {
        outResultado.textContent = "Sem Multa"
    } else if (condutor <= limite) {
        outResultado.textContent = "Multa Leve"
    } else {
        outResultado.textContent = "Multa Grave"
    }
    
    }
    
    let verificar = document.getElementById("verificar")
    verificar.addEventListener("click", verificarVelocidade)