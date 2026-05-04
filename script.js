let valor = 0;

function sumar() {
    valor++;
    document.getElementById("contador").innerText = valor;
}

function restar() {
    valor--;
    document.getElementById("contador").innerText = valor;
}