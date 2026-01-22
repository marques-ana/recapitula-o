
function calcular(){

    let input_esquerdo = document.getElementById('input-esquerdo')
    let input_direiro = document.getElementById('input-direito')
    let select_operacao = document.getElementById('operacao')

    let valor_esquerdo = parseFloat(input_esquerdo.value);
    let valor_direito = parseFloat(input_direiro.value);
    let operacao = select_operacao.value

    //alert(`Valor A: ${valor_esquerdo} Valor B: ${valor_direito} Operacao: ${operacao}`)
   
    if(!valor_esquerdo == null || !valor_direito){
        alert("Digite valores nos dois lados")
        return;
    }

    let resultado = 0;

    switch(operacao){
        case 'soma':
            //alert("Irá somar")
            resultado = valor_esquerdo + valor_direito
        break;
        case 'subtracao':
            //alert("Irá subtrair")
            resultado = valor_esquerdo - valor_direito
        break;
        case 'divisao':
            //alert("Irá dividir")
        break;
        case 'multiplicacao':
            //alert("Irá multiplicar")
            resultado = valor_esquerdo * valor_direito
        break;
    }

    let span_resultado = document.getElementById('resultado')
    span_resultado.innerText = resultado;


    compararValores(valor_direito,valor_esquerdo)

}

function compararValores(valor_direito,valor_esquerdo){
    let menor = 0;
    let maior = 0;

    if(valor_direito> valor_esquerdo){
        maior = valor_direito
        menor = valor_esquerdo
    }else{
        maior = valor_esquerdo
        menor = valor_direito
    }

    let span_maior = document.getElementById('maior')
    let span_menor = document.getElementById('menor')

    span_maior.innerText = maior;
    span_menor.innerText = menor;

}