const button = document.querySelector("button")
const preco = document.getElementById("preco")
const quantidade = document.getElementById("quantidade")
const dinheiro = document.getElementById("dinheiro")
const resultado = document.getElementById("resultado")

button.addEventListener("click", calcularTroco)

function calcularTroco() {
    const total = preco.valueAsNumber * quantidade.valueAsNumber
    const valorPago = dinheiro.valueAsNumber

    if (valorPago >= total) {
        const troco = valorPago - total
        resultado.textContent = `TROCO = R$ ${troco.toFixed(2)}`
    } else {
        const falta = total - valorPago
        resultado.textContent = `Falta = R$ ${falta.toFixed(2)}`
    }
}