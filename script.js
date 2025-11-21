// Perguntas do jogo
const questions = [
    { q: "Traduza: 'cat'", a: "gato" },
    { q: "Traduza: 'house'", a: "casa" },
    { q: "Traduza: 'blue'", a: "azul" },
    { q: "Complete: I ___ happy.", a: "am" },
    { q: "Complete: She ___ a teacher.", a: "is" },
    { q: "Traduza: 'dog'", a: "cachorro" },
    { q: "Traduza: 'sun'", a: "sol" },
    { q: "Complete: They ___ students.", a: "are" },
    { q: "Complete: You ___ my friend.", a: "are" },
    { q: "Traduza: 'good morning'", a: "bom dia" }

    
];

let currentIndex = 0;
let score = 0;

// função para iniciar ao clicar no botão
function startGame() {
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("gameScreen").classList.remove("hidden");
    loadQuestion();
}

// Carregar pergunta atual
function loadQuestion() {
    if (currentIndex < questions.length) {
        document.getElementById("questionText").innerText = questions[currentIndex].q;
        document.getElementById("answerInput").value = "";
    } else {
        showResult();
    }
}

// Enviar resposta
function submitAnswer(event) {
    event.preventDefault();

    const userAnswer = document.getElementById("answerInput").value.trim().toLowerCase();
    const correctAnswer = questions[currentIndex].a.toLowerCase();

    if (userAnswer === correctAnswer) {
        score++;
    }

    currentIndex++;
    loadQuestion();
}

// Mostrar resultado final
function showResult() {
    document.getElementById("gameScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");

    document.getElementById("scoreText").innerText =
        `Você acertou ${score} de ${questions.length} perguntas!`;
}

// Reiniciar jogo
function restartGame() {
    currentIndex = 0;
    score = 0;

    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("startScreen").classList.remove("hidden");
}
