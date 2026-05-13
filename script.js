let score = 0;
let currentIndex = 0;
let selectedAnswer = "";

const totalQuestionsToShow = 30;

// Random question selection
const shuffledQuestions = allQuestions
    .sort(() => Math.random() - 0.5)
    .slice(0, totalQuestionsToShow);

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
    const currentQuestion = shuffledQuestions[currentIndex];
    questionEl.innerText = `${currentIndex + 1}. ${currentQuestion.question}`;
    optionsEl.innerHTML = "";
    selectedAnswer = "";

    currentQuestion.options.forEach(option => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.innerText = option;

        div.addEventListener("click", () => {
            document.querySelectorAll(".option").forEach(opt =>
                opt.classList.remove("selected")
            );

            div.classList.add("selected");
            selectedAnswer = option;
        });

        optionsEl.appendChild(div);
    });
}

nextBtn.addEventListener("click", () => {
    if(selectedAnswer === shuffledQuestions[currentIndex].answer){
        score++;
    }

    currentIndex++;

    if(currentIndex < shuffledQuestions.length){
        loadQuestion();
    } else {
        document.getElementById("quiz-box").style.display = "none";
        resultEl.innerHTML = `
            Quiz Completed! <br>
            Your Score: ${score}/${shuffledQuestions.length}
        `;
    }
});

loadQuestion();
