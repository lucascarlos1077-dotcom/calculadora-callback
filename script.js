console.log("Script carregado com sucesso!");

// Funções de operação (callbacks)
function soma(a, b) {
    return a + b;
}

function subtracao(a, b) {
    return a - b;
}

function multiplicacao(a, b) {
    return a * b;
}

function divisao(a, b) {
    if (b === 0) {
        alert("ERRO: Não pode dividir por zero!");
        return "ERRO";
    }
    return a / b;
}

// Função principal que recebe um callback
function calcularComCallback(callback) {
    let n1 = document.getElementById('numero1').value;
    let n2 = document.getElementById('numero2').value;

    n1 = Number(n1);
    n2 = Number(n2);

    if (isNaN(n1) || isNaN(n2)) {
        alert("Por favor, digite números válidos!");
        return;
    }

    // Executa o callback (função de operação)
    let resultado = callback(n1, n2);

    let elementoResultado = document.getElementById('resultadoFinal');

    if (elementoResultado) {
        elementoResultado.innerHTML = resultado;
        console.log("Resultado:", resultado);
    } else {
        console.error("ERRO: Elemento 'resultadoFinal' não encontrado");
    }
}

// Funções para cada botão (adaptadores)
function calcularSoma() {
    calcularComCallback(soma);
}

function calcularSubtracao() {
    calcularComCallback(subtracao);
}

function calcularMultiplicacao() {
    calcularComCallback(multiplicacao);
}

function calcularDivisao() {
    calcularComCallback(divisao);
}

window.onload = function() {
    console.log("Página carregada!");
    console.log("Elemento resultado:", document.getElementById('resultadoFinal'));
};