const pedidos = []
const horas = []
let pedidoa = document.querySelector('#pedidosa')


const agendar = function() {
    let time = document.querySelector('#time')
    let pedido = document.getElementById('pedido').value.trim().toLowerCase()
    
    if (time.length === 0 || pedido.length === 0 || time.value < 0 || time.value > 24 || time.value % 1 != 0) {
        alert('Preencha os campos primeiro!\nHora invalida')
    }
    else {
        if (pedidos.indexOf(pedido) === -1){
            pedidos.push(pedido)

        } 
        else {
            alert('Pedido repetido!')
        }

        if (horas.indexOf(time.value) === -1){
            horas.push(time.value)
        } 
        else {
           alert('Hora repetida!')
           if (pedido.indexOf(pedido) === -1) {
            pedidos.pop(pedido)
           }
        }

        console.log(`${pedidos} ${horas}`)
    }

    pedidoa.innerHTML = ''

    for (n in pedidos) {
        pedidoa.innerHTML += `${pedidos[n].charAt(0).toUpperCase() + pedidos[n].slice(1)} : ${horas[n]} Horas <br>`
    }

}