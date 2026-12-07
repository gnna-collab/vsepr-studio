
const questions = [
    {
        question: "What is the shape of CH₄?",
        answers: ["Linear", "Bent", "Tetrahedral", "Trigonal Planar"],
        correct: 2
    },
    {
        question: "What is the bond angle in linear molecules?",
        answers: ["90°", "109.5°", "120°", "180°"],
        correct: 3
    },
    {
        question: "How many lone pairs does oxygen have in H₂O?",
        answers: ["One", "Two", "Three", "Four"],
        correct: 1
    },
    {
        question: "What is the shape of NH₃?",
        answers: ["Linear", "Trigonal Pyramidal", "Bent", "Octahedral"],
        correct: 1
    },
    {
        question: "What is the geometry of BF₃?",
        answers: ["Tetrahedral", "Bent", "Trigonal Planar", "Linear"],
        correct: 2
    }
];

let current = 0;
let score = 0;
let answered = false;

function showQuestion() {
    const q = questions[current];

    document.getElementById("question").textContent = q.question;
    document.getElementById("feedback").textContent = "";
    document.getElementById("next").disabled = true;

    const box = document.getElementById("answers");
    box.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;

        button.onclick = () => {
            if (answered) return;
            answered = true;

            if (index === q.correct) {
                score++;
                button.style.background = "#315b4d";
                document.getElementById("feedback").textContent = "Correct! Great job ✨";
            } else {
                button.style.background = "#70364f";
                document.getElementById("feedback").textContent =
                    "Not quite! Correct answer: " + q.answers[q.correct];
            }

            [...box.children].forEach((b, i) => {
                b.disabled = true;
                if (i === q.correct) b.style.borderColor = "#a8d8c8";
            });

            document.getElementById("next").disabled = false;
        };

        box.appendChild(button);
    });

    answered = false;
}

document.getElementById("next").onclick = () => {
    current++;

    if (current < questions.length) {
        showQuestion();
    } else {
        document.getElementById("question").textContent =
            `Your score: ${score} / ${questions.length} ✨`;

        document.getElementById("answers").innerHTML = "";
        document.getElementById("feedback").textContent =
            "You completed the VSEPR quiz!";

        document.getElementById("next").textContent = "Try Again ↻";
        document.getElementById("next").onclick = () => {
            current = 0;
            score = 0;
            document.getElementById("next").textContent = "Next Question →";
            document.getElementById("next").onclick = nextQuestion;
            showQuestion();
        };
    }
};

function nextQuestion() {
    current++;
    if (current < questions.length) showQuestion();
}

showQuestion();
