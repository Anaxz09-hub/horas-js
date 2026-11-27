let horasAtual = Number(prompt("Digite a hora atual: "));
const boaTarde= horasAtual >= 12 && horasAtual < 18;
 
if (boaTarde) {
    alert("Por enquanto, podemos dizer ''Boa tarde!''");
} else {
    alert("Ainda não é hora de dizer ''Boa tarde!''");
}