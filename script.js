const questions = [
  { question: "O que significa HTML?", answers: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyper Transfer Mode Language"], correct: 0 },
  { question: "Qual é a função do CSS?", answers: ["Criar lógica", "Estilizar páginas", "Armazenar dados", "Gerar relatórios"], correct: 1 },
  { question: "Qual linguagem é usada para interatividade?", answers: ["Python", "HTML", "JavaScript", "CSS"], correct: 2 },
  { question: "O que significa a sigla 'URL'?", answers: ["Universal Resource Link", "Uniform Resource Locator", "Unidentified Resource Link", "Unique Resource Locator"], correct: 1 },
  { question: "O que é um navegador?", answers: ["Um servidor web", "Um software para acessar sites", "Um código fonte", "Um vírus"], correct: 1 },
  { question: "Quem criou a World Wide Web?", answers: ["Elon Musk", "Bill Gates", "Tim Berners-Lee", "Steve Jobs"], correct: 2 },
  { question: "Qual tag HTML define um parágrafo?", answers: ["<div>", "<p>", "<span>", "<h1>"], correct: 1 },
  { question: "Em que ano o JavaScript foi criado?", answers: ["1990", "1995", "2000", "2005"], correct: 1 },
  { question: "CSS usa qual símbolo para classes?", answers: ["#", ".", "/", "@"], correct: 1 },
  { question: "Qual extensão de arquivo é usada para JavaScript?", answers: [".html", ".css", ".js", ".txt"], correct: 2 },
  { question: "O que o comando console.log faz?", answers: ["Mostra algo na tela", "Mostra no console", "Envia um email", "Apaga dados"], correct: 1 },
  { question: "Qual é o elemento raiz do HTML?", answers: ["<head>", "<html>", "<body>", "<main>"], correct: 1 },
  { question: "O que significa 'responsive design'?", answers: ["Design que muda conforme o dispositivo", "Design fixo", "Design em 3D", "Design para desktop"], correct: 0 },
  { question: "Para que serve o atributo 'src'?", answers: ["Definir título", "Definir a fonte de um arquivo", "Definir estilo", "Definir cor"], correct: 1 },
  { question: "O que é o GitHub Pages?", answers: ["Uma rede social", "Uma ferramenta de hospedagem de sites", "Um editor de código", "Um antivírus"], correct: 1 }
];

let currentQuestion = 0;
let score = 0;
let username = "";

const startBtn = document.getElementById("startBtn");
const quizSection = document.getElementById("quiz-section");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultSection = document.getElementById("result-section");
const summary = document.getElementById("summary");

startBtn.addEventListener("click", () => {
  username = document.getElementById("username").value.trim();
  if (!username) {
    alert("Digite seu nome!");
    return;
  }
  document.getElementById("user-section").classList.add("hidden");
  quizSection.classList.remove("hidden");
  showQuestion();
});

function showQuestion() {
  const q = questions[currentQuestion];
  questionElement.textContent = q.question;
  answersElement.innerHTML = "";

  q.answers.forEach((ans, i) => {
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.onclick = () => selectAnswer(i);
    answersElement.appendChild(btn);
  });
}

function selectAnswer(index) {
  const correct = questions[currentQuestion].correct;
  if (index === correct) score++;
  nextBtn.classList.remove("hidden");
  const buttons = answersElement.querySelectorAll("button");
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === correct) b.style.backgroundColor = "green";
    else if (i === index) b.style.backgroundColor = "red";
  });
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    nextBtn.classList.add("hidden");
    showQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  const errors = questions.length - score;
  const percent = Math.round((score / questions.length) * 100);
  let message = "";
  if (percent >= 80) message = "Excelente!";
  else if (percent >= 50) message = "Bom desempenho";
  else message = "Precisa melhorar";

  summary.innerHTML = `
    <strong>${username}</strong>, você acertou <strong>${score}</strong> de <strong>${questions.length}</strong> questões.<br>
    Aproveitamento: <strong>${percent}%</strong><br>
    <em>${message}</em>
  `;

  new Chart(document.getElementById("resultChart"), {
    type: "pie",
    data: {
      labels: ["Acertos", "Erros"],
      datasets: [{
        data: [score, errors],
        backgroundColor: ["#28a745", "#dc3545"]
      }]
    }
  });
}
