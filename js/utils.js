export function calcularIdade(ano, mes, dia) {
    const hoje = new Date();
    const nascimento = new Date(ano, mes - 1, dia);
  
    let idade = hoje.getFullYear() - nascimento.getFullYear();
  
    const diferencaMes =
      hoje.getMonth() - nascimento.getMonth();
  
    if (
      diferencaMes < 0 ||
      (diferencaMes === 0 &&
        hoje.getDate() < nascimento.getDate())
    ) {
      idade--;
    }
  
    return idade;
  }