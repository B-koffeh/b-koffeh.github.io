"use strict";

const quizForm = document.querySelector("#about-me-quiz");
const quizResult = document.querySelector("#quiz-result");

if (quizForm && quizResult) {
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const answers = new FormData(quizForm);
    let score = 0;

    if (answers.get("eye-color") === "brown") {
      score += 1;
    }

    if (answers.get("height") === "5'9") {
      score += 1;
    }

    quizResult.textContent = `You got ${score} out of 2 correct!`;
  });
}
