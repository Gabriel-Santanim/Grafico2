const botao = document.getElementById("btnGerar");
let listaAlunos = [];

botao.addEventListener("click", function() {
    gerarGrafico();
    gerarGraficoGeral();
});

function gerarGrafico(){

  let nome = document.getElementById("nome").value;
  let n1 = Number(document.getElementById("nota1").value);
  let n2 = Number(document.getElementById("nota2").value);
  let n3 = Number(document.getElementById("nota3").value);
  let n4 = Number(document.getElementById("nota4").value);

  let media = (n1 + n2 + n3 + n4) / 4;

  let situacao = "";
  let corSituacao = "";

  if (media >= 7) {
    situacao = "Aprovado";
    corSituacao = "green";
  } else if (media >= 5) {
    situacao = "Recuperação";
    corSituacao = "orange";
  } else {
    situacao = "Reprovado";
    corSituacao = "red";
  }

  if(nome !== "") {
    listaAlunos.push({ nome: nome, media: media, cor: corSituacao });
  }

  const canvas = document.getElementById("grafico");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const notas = [n1, n2, n3, n4, media];
  const cores = ["blue", "blue", "blue", "blue", corSituacao];
  const labels = ["Nota 1", "Nota 2", "Nota 3", "Nota 4", "Média"];

  for (let i = 0; i < notas.length; i++) {
    let altura = notas[i] * 20;
    let x = 50 + (i * 100);
    
    ctx.fillStyle = cores[i];
    ctx.fillRect(x, 280 - altura, 60, altura);

    ctx.fillStyle = "black";
    ctx.font = "14px Arial";
    ctx.fillText(labels[i], x, 300);
    ctx.fillText(notas[i].toFixed(1), x + 15, 275 - altura);
  }

  ctx.font = "bold 18px Arial";
  ctx.fillStyle = corSituacao;
  ctx.fillText("Aluno: " + nome, 50, 40);
  ctx.fillText("Situação: " + situacao, 50, 70);
}

function gerarGraficoGeral() {
  const canvas = document.getElementById("graficoMedias");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let xPos = 50;

  listaAlunos.forEach((aluno) => {
    let alturaBarra = aluno.media * 20;

    ctx.fillStyle = aluno.cor; 
    ctx.fillRect(xPos, 280 - alturaBarra, 40, alturaBarra);

    ctx.fillStyle = "black";
    ctx.font = "12px Arial";
    ctx.fillText(aluno.nome, xPos, 300);
    ctx.fillText(aluno.media.toFixed(1), xPos + 5, 275 - alturaBarra);

    xPos += 70;
  });
}