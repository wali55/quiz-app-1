const data = [
  {
    id: 1,
    question: "What is 2 + 2?",
    options: [
      { value: "1", isCorrect: false },
      { value: "2", isCorrect: false },
      { value: "3", isCorrect: false },
      { value: "4", isCorrect: true },
    ],
  },
  {
    id: 2,
    question: "What is 2 + 3?",
    options: [
      { value: "1", isCorrect: false },
      { value: "2", isCorrect: false },
      { value: "5", isCorrect: true },
      { value: "6", isCorrect: false },
    ],
  },
  {
    id: 3,
    question: "What is 2 + 4?",
    options: [
      { value: "5", isCorrect: false },
      { value: "6", isCorrect: true },
      { value: "7", isCorrect: false },
      { value: "8", isCorrect: false },
    ],
  },
  {
    id: 4,
    question: "What is 2 + 5?",
    options: [
      { value: "5", isCorrect: false },
      { value: "6", isCorrect: false },
      { value: "7", isCorrect: true },
      { value: "8", isCorrect: false },
    ],
  },
  {
    id: 5,
    question: "What is 2 + 6?",
    options: [
      { value: "6", isCorrect: false },
      { value: "7", isCorrect: false },
      { value: "8", isCorrect: true },
      { value: "9", isCorrect: false },
    ],
  },
];

let currentQuestionIndex = 0;
let score = 0;

const scoreEl = document.getElementById("score");
scoreEl.innerText = score;

const div = document.getElementById("list");
const showQuestion = () => {
  div.innerHTML = "";
  const currObj = data[currentQuestionIndex];
  const question = document.createElement("h2");
  question.innerText = currObj?.question;
  div.appendChild(question);

  const options = currObj?.options;

  options.forEach((option) => {
    const optionBtn = document.createElement("button");
    optionBtn.innerText = option.value;

    optionBtn.addEventListener("click", () => {
      if (option.isCorrect) {
        score++;
        scoreEl.innerText = score;
        optionBtn.style.backgroundColor = "green";
      } else if (!option.isCorrect) {
        optionBtn.style.backgroundColor = "red";
      }

      const buttons = div.querySelectorAll("button");
      buttons.forEach(b => b.disabled = true);
    });

    div.appendChild(optionBtn);
  });
};

showQuestion();

const nextButton = document.getElementById("next");
nextButton.addEventListener("click", () => {
  if (currentQuestionIndex === 4) {
    nextButton.setAttribute("disabled", true);
  } else {
    currentQuestionIndex++;
    showQuestion();
  }
});

const resetButton = document.getElementById("reset");
resetButton.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.removeAttribute("disabled");
  showQuestion();
});
