const botao = document.getElementById("btnExecutar");

botao.addEventListener("click", exibirIntervalo);

function exibirIntervalo() {
  const inicioInput = document.getElementById("inicio");
  const fimInput = document.getElementById("fim");
  const resultado = document.getElementById("resultado");

  const inicio = Number(inicioInput.value);
  const fim = Number(fimInput.value);

  resultado.innerHTML = "";

  if (inicioInput.value === "" || fimInput.value === "") {
    resultado.innerHTML = "<strong>Preencha os dois campos.</strong>";
    return;
  }

  if (inicio > fim) {
    resultado.innerHTML =
      "<strong>O número inicial deve ser menor ou igual ao número final.</strong>";
    return;
  }

  let numeros = "";

  console.clear();
  console.log("Números do intervalo:");

  for (let i = inicio; i <= fim; i++) {
    console.log(i);
    numeros += i + "<br>";
  }

  resultado.innerHTML = numeros;
}