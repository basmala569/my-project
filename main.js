  
const questions = [
    {
        category: "Entertainment: Video Games",
        question: "In Divinity: Original Sin II, what is the name of the skeletal origin character?",
        answers: ["Fane", "Lohse", "The Red Prince", "There are no skeletal origin characters"],
        correct: 0
    },
    {
        category: "Entertainment: Video Games",
        question: "In the Fallout: New Vegas add-on Lonesome Road, Ulysses wields a flag pole named The Liberator.",
        answers: ["True", "False", "Not mentioned", "Both are correct"],
        correct: 1
    },
    {
        category: "Entertainment: Television",
        question: 'In "Breaking Bad", Walter White is a high school teacher diagnosed with which form of cancer?',
        answers: ["Lung Cancer", "Testicular Cancer", "Brain Cancer", "Prostate Cancer"],
        correct: 0
    },
    {
        category: "Science: Mathematics",
        question: "In Roman Numerals, what does XL equate to?",
        answers: ["15", "90", "60", "40"],
        correct: 3
    },
    {
        category: "Entertainment: Music",
        question: "Which song is NOT by singer Tom Jones?",
        answers: ["It's Not Unusual", "Delilah", "Never Gonna Give You Up", "What's New Pussycat"],
        correct: 2
    },
    {
        category: "Entertainment: Music",
        question: "Who is the frontman of the band 30 Seconds to Mars?",
        answers: ["Jared Leto", "Gerard Way", "Matthew Bellamy", "Mike Shinoda"],
        correct: 0
    },
    {
        category: "Entertainment: Video Games",
        question: "In Danganronpa Another Episode, what is the name of the group of children who act as antagonists?",
        answers: ["Ultimate Despair", "Monokubs", "Warriors of Hope", "Future Foundation"],
        correct: 2
    },
    {
        category: "Science & Nature",
        question: "Rhinoplasty is a surgical procedure performed on which body part?",
        answers: ["Nose", "Ears", "Neck", "Chin"],
        correct: 0
    },
    {
        category: "General Knowledge",
        question: "Whose portrait appears on the United States two-dollar bill?",
        answers: ["John Quincy Adams", "Martin Van Buren", "Thomas Jefferson", "Ulysses Grant"],
        correct: 2
    },
    {
        category: "Science & Nature",
        question: "Which is the hottest planet in our solar system?",
        answers: ["Jupiter", "Mercury", "Mars", "Venus"],
        correct: 3
    }
];
 
const setupScreen = document.getElementById("setupScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
 
const playerName = document.getElementById("playerName");
const categorySelect = document.getElementById("category");
const difficultySelect = document.getElementById("difficulty");
const roundsInput = document.getElementById("rounds");
 
const startBtn = document.getElementById("startBtn");
const answersBox = document.getElementById("answers");
 
const questionText = document.getElementById("questionText");
const categoryText = document.getElementById("categoryText");
const difficultyText = document.getElementById("difficultyText");
const timerText = document.getElementById("timer");
const roundText = document.getElementById("roundText");
const roundNumber = document.getElementById("roundNumber");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("score");
 
let gameQuestions = [];
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let timer;
let timeLeft = 15;
let answered = false;
let player = "";
 
function startGame() {
    player = playerName.value.trim();
 
    if (player === "") {
        document.getElementById("setupError").textContent = "Please enter your name first!";
        return;
    }
 
    let rounds = Number(roundsInput.value);
 
    if (!Number.isInteger(rounds) || rounds < 1 || rounds > 50) {
        document.getElementById("setupError").textContent = "Enter a number between 1 and 50!";
        return;
    }
 
    document.getElementById("setupError").textContent = "";
 
    let selectedCategory = categorySelect.value;
 
    let availableQuestions = [...questions];
 
    if (selectedCategory !== "Random Category") {
        let filtered = availableQuestions.filter(q => q.category === selectedCategory);
 
        if (filtered.length > 0) {
            availableQuestions = filtered;
        }
    }
 
    availableQuestions.sort(() => Math.random() - 0.5);
 
    gameQuestions = [];
 
    while (gameQuestions.length < rounds) {
        gameQuestions.push(...availableQuestions);
        availableQuestions = [...questions].sort(() => Math.random() - 0.5);
    }
 
    gameQuestions = gameQuestions.slice(0, rounds);
 
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
 
    setupScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
 
    showQuestion();
}
 
function showQuestion() {
    clearInterval(timer);
 
    answered = false;
    timeLeft = 15;
 
    const q = gameQuestions[currentQuestion];
    const total = gameQuestions.length;
    const number = currentQuestion + 1;
 
    questionText.textContent = q.question;
    categoryText.textContent = q.category;
    difficultyText.textContent = "● " + difficultySelect.value;
    timerText.textContent = timeLeft;
 
    roundText.textContent = `Round ${number}/${total}`;
    roundNumber.textContent = `◎ ${number}/${total}`;
 
    progressBar.style.width = `${(number / total) * 100}%`;
 
    scoreText.textContent = score;
 
    answersBox.innerHTML = "";
 
    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-btn";
 
        const numberBox = document.createElement("span");
        numberBox.className = "answer-number";
        numberBox.textContent = index + 1;
 
        const answerText = document.createElement("span");
        answerText.textContent = answer;
 
        button.appendChild(numberBox);
        button.appendChild(answerText);
 
        button.addEventListener("click", () => chooseAnswer(index));
 
        answersBox.appendChild(button);
    });
 
    startTimer();
}
 
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerText.textContent = timeLeft;
 
        if (timeLeft <= 0) {
            clearInterval(timer);
            chooseAnswer(-1);
        }
    }, 1000);
}
 
function chooseAnswer(selected) {
    if (answered) return;
 
    answered = true;
    clearInterval(timer);
 
    const q = gameQuestions[currentQuestion];
    const buttons = answersBox.querySelectorAll(".answer-btn");
 
    buttons.forEach((button, index) => {
        button.disabled = true;
 
        if (index === q.correct) {
            button.classList.add("correct");
        }
 
        if (index === selected && selected !== q.correct) {
            button.classList.add("wrong");
        }
    });
 
    if (selected === q.correct) {
        score++;
        correctAnswers++;
        scoreText.textContent = score;
    }
 
    setTimeout(() => {
        currentQuestion++;
 
        if (currentQuestion < gameQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}
 
function showResults() {
    clearInterval(timer);
 
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
 
    const total = gameQuestions.length;
    const accuracy = Math.round((correctAnswers / total) * 100);
 
    document.getElementById("resultName").textContent = `Well done, ${player}!`;
    document.getElementById("finalScore").textContent = score;
    document.getElementById("resultAccuracy").textContent =
        `Correct Answers: ${correctAnswers} / ${total} (${accuracy}%)`;
 
    let bestScore = Number(localStorage.getItem("quizMasterBest")) || 0;
 
    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem("quizMasterBest", bestScore);
    }
 
    document.getElementById("highScore").textContent = `High Score: ${bestScore}`;
}
 
startBtn.addEventListener("click", startGame);
 
document.getElementById("playAgain").addEventListener("click", () => {
    clearInterval(timer);
    resultScreen.classList.add("hidden");
    setupScreen.classList.remove("hidden");
});
 
document.addEventListener("keydown", event => {
    if (quizScreen.classList.contains("hidden") || answered) return;
 
    const number = Number(event.key);
 
    if (number >= 1 && number <= 4) {
        chooseAnswer(number - 1);
    }
});
 