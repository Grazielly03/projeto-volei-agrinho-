// --- SISTEMA DE ABAS (REGRAS) ---
function openTab(evt, tabName) {
    let tabcontents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabcontents.length; i++) {
        tabcontents[i].classList.remove("active");
    }

    let tabbuttons = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabbuttons.length; i++) {
        tabbuttons[i].classList.remove("active");
    }

    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// --- SISTEMA DO QUIZ ---
const questions = [
    {
        question: "Quantos jogadores de cada equipe ficam em quadra simultaneamente?",
        answers: [
            { text: "5 jogadores", correct: false },
            { text: "6 jogadores", correct: true },
            { text: "7 jogadores", correct: false },
            { text: "11 jogadores", correct: false }
        ]
    },
    {
        question: "Qual a pontuação necessária para vencer um set normal (do 1º ao 4º)?",
        answers: [
            { text: "15 pontos", correct: false },
            { text: "21 pontos", correct: false },
            { text: "25 pontos", correct: true },
            { text: "30 pontos", correct: false }
        ]
    },
    {
        question: "Qual jogador é o especialista estritamente defensivo no vôlei?",
        answers: [
            { text: "Levantador", correct: false },
            { text: "Oposto", correct: false },
            { text: "Líbero", correct: true },
            { text: "Central", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreContainer = document.getElementById("score-container");
const questionContainer = document.getElementById("question-container");
const finalScoreElement = document.getElementById("final-score");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreContainer.classList.add("hide");
    questionContainer.classList.remove("hide");
    nextButton.classList.add("hide");
    showQuestion();
}

function showQuestion() {
    resetQuizState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("quiz-btn");
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetQuizState() {
    nextButton.classList.add("hide");
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    if (isCorrect) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("wrong");
    }
    
    Array.from(answerButtonsElement.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    if (questions.length > currentQuestionIndex + 1) {
        nextButton.classList.remove("hide");
    } else {
        setTimeout(showFinalScore, 1500);
    }
}

function showFinalScore() {
    questionContainer.classList.add("hide");
    nextButton.classList.add("hide");
    scoreContainer.classList.remove("hide");
    finalScoreElement.innerText = `${score} de ${questions.length}`;
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    showQuestion();
});

// Inicializa o quiz na carga da página
startQuiz();


// --- MINI JOGO: DEFESA ATIVA ---
let gameScore = 0;
let timeLeft = 15;
let gameInterval;
let gameActive = false;

const ball = document.getElementById("ball");
const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("game-score");
const timeDisplay = document.getElementById("game-time");
const startGameBtn = document.getElementById("start-game-btn");

function startGame() {
    gameScore = 0;
    timeLeft = 15;
    gameActive = true;
    scoreDisplay.innerText = gameScore;
    timeDisplay.innerText = timeLeft;
    
    startGameBtn.classList.add("hide");
    ball.classList.remove("hide");
    
    moveBall();
    
    gameInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.innerText = timeLeft;
        
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function moveBall() {
    if (!gameActive) return;
    
    // Calcula posições aleatórias dentro da área do jogo
    const maxX = gameArea.clientWidth - 50;
    const maxY = gameArea.clientHeight - 50;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    ball.style.left = `${randomX}px`;
    ball.style.top = `${randomY}px`;
}

ball.addEventListener("click", () => {
    if (!gameActive) return;
    gameScore++;
    scoreDisplay.innerText = gameScore;
    moveBall(); // Move para um novo lugar após o clique ("manchete")
});

function endGame() {
    clearInterval(gameInterval);
    gameActive = false;
    ball.classList.add("hide");
    startGameBtn.classList.remove("hide");
    startGameBtn.innerText = `Jogar Novamente (Fez ${gameScore} pts)`;
}