const pedidos = []
const horas = []
let pedidoa = document.querySelector('#pedidosa')

const agendar = function() {
    let time = document.querySelector('#time')

    let valorPedido = document.getElementById('pedido').value.trim().toLowerCase()
    let valorHora = time.value

    if (valorHora.length == 1) {
        valorHora = '0' + valorHora
    }


    if (valorHora.length === 0 || valorPedido.length === 0 || valorHora < 0 || valorHora > 24 || valorHora % 1 !== 0 || valorHora.length > 2) {
        alert('Preencha os campos primeiro!\nHora inválida')
    } 
    else {
        if (pedidos.indexOf(valorPedido) !== -1) {
            alert('Pedido repetido!')
        } 
        else if (horas.indexOf(valorHora) !== -1) {
            alert('Hora repetida!')
        }
        else if (valorPedido.length > 12) {
            alert('Pedido muito longo:/')
        }
        else {
            pedidos.push(valorPedido)
            horas.push(valorHora)

            console.log(`${pedidos} ${horas}`)
            
            pedidoa.innerHTML = ''
            for (let n in pedidos) {
                pedidoa.innerHTML += `${pedidos[n].charAt(0).toUpperCase() + pedidos[n].slice(1)} : ${horas[n]} Horas <br>`
            }
        }
    }
}
