const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "Home Tool Markup Language", correct: false },
            { text: "Hyper Transfer Markup Language", correct: false },
            { text: "High Text Machine Language", correct: false }
        ]
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Python", correct: false },
            { text: "Java", correct: false }
        ]
    },
    {
        question: "Which language makes websites interactive?",
        answers: [
            { text: "CSS", correct: false },
            { text: "JavaScript", correct: true },
            { text: "HTML", correct: false },
            { text: "SQL", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");

const resultBox = document.getElementById("result");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    resultBox.classList.add("hide");
    document.getElementById("quiz").style.display = "block";
    showQuestion();
}

function showQuestion() {
    answersElement.innerHTML = "";

    let q = questions[currentQuestion];
    questionElement.innerText = q.question;

    q.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            if(answer.correct) {
                score++;
            }

            Array.from(answersElement.children).forEach(btn => {
                btn.disabled = true;
            });
        });

        answersElement.appendChild(button);
    });
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if(currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById("quiz").style.display = "none";
    resultBox.classList.remove("hide");
    scoreElement.innerText = score + " / " + questions.length;
}

restartButton.addEventListener("click", startQuiz);

startQuiz();