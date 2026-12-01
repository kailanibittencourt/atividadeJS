// ==========================================
// NÍVEL 1 - FÁCIL
// ==========================================

// 1. Calculadora de dobro

function calcularDobro(numero) {
  return numero * 2;
}

console.log('1. Calculadora de dobro:');
console.log(calcularDobro(8));

// 2. Conversor de idade

function calcularIdadeEmDias(idade) {
  return idade * 365;
}

console.log('2. Conversor de idade:');
console.log(calcularIdadeEmDias(20) + ' dias');

// 3. Calculadora de pagamento

function calcularPagamento(valorProduto, quantidade) {
  return valorProduto * quantidade;
}

console.log('3. Calculadora de pagamento:');
console.log('R$ ' + calcularPagamento(25, 4));

// ==========================================
// NÍVEL 2 - MEDIANO
// ==========================================

// 4. Calculadora de IMC

function calcularIMC(peso, altura) {
  return (peso / (altura * altura)).toFixed(2);
}

console.log('4. Calculadora de IMC:');
console.log(calcularIMC(70, 1.75));

// 5. Calculadora de comissão

function calcularComissao(totalVendido, porcentagem) {
  return totalVendido * (porcentagem / 100);
}

console.log('5. Calculadora de comissão:');
console.log('R$ ' + calcularComissao(5000, 5));

// 6. Calculadora de tempo

function converterMinutos(minutos) {
  let horas = Math.floor(minutos / 60);
  let minutosRestantes = minutos % 60;

  return horas + ' horas e ' + minutosRestantes + ' minutos';
}

console.log('6. Calculadora de tempo:');
console.log(converterMinutos(150));

// ==========================================
// NÍVEL 3 - DESAFIOS DE LÓGICA
// ==========================================

// 7. Verificador de números

function verificarNumero(numero) {
  if (numero > 0) {
    return 'O número é positivo.';
  } else if (numero < 0) {
    return 'O número é negativo.';
  } else {
    return 'O número é igual a zero.';
  }
}

console.log('7. Verificador de números:');
console.log(verificarNumero(10));
console.log(verificarNumero(-5));
console.log(verificarNumero(0));

// 8. Simulador de calculadora

function calculadora(numero1, numero2, operacao) {
  switch (operacao) {
    case '+':
      return numero1 + numero2;

    case '-':
      return numero1 - numero2;

    case '*':
      return numero1 * numero2;

    case '/':
      if (numero2 === 0) {
        return 'Erro: não é possível dividir por zero.';
      }

      return numero1 / numero2;

    default:
      return 'Operação inválida.';
  }
}

console.log('8. Simulador de calculadora:');
console.log(calculadora(10, 5, '+'));
console.log(calculadora(10, 5, '-'));
console.log(calculadora(10, 5, '*'));
console.log(calculadora(10, 5, '/'));
console.log(calculadora(10, 0, '/'));

// 9. Contador de números pares

function contarPares(numero) {
  let quantidadePares = 0;

  for (let i = 1; i <= numero; i++) {
    if (i % 2 === 0) {
      quantidadePares++;
    }
  }

  return quantidadePares;
}

console.log('9. Contador de números pares:');
console.log(contarPares(10));

// 10. Sistema de tabuada

function gerarTabuada(numero, limite) {
  for (let i = 1; i <= limite; i++) {
    console.log(numero + ' x ' + i + ' = ' + numero * i);
  }
}

console.log('10. Sistema de tabuada:');
gerarTabuada(5, 10);
