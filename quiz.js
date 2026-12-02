// Lab 4 - JavaScript Console Quiz Game
// Run: open the browser console (F12), paste this entire file, press Enter.

// 1. Array of question objects
const quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which keyword declares a block-scoped variable that can be reassigned?", answer: "let" },
  { question: "What is the result of 2 + '2' in JavaScript? (type the value)", answer: "22" },
  { question: "Which array method adds an element to the END of an array?", answer: "push" },
  { question: "Which built-in function shows a pop-up message to the user?", answer: "alert" },
  { question: "What symbol is used for strict equality comparison?", answer: "===" }
];

// 2. Function that runs the whole quiz
function runQuiz() {
  // 3. Score initialization
  let score = 0;

  // 4. Loop through every question
  for (let i = 0; i < quizQuestions.length; i++) {
    const current = quizQuestions[i];

    // 5. Ask the question
    const response = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + current.question
    );

    // 6. Normalize input (null if the user pressed Cancel)
    const userAnswer = (response || "").toLowerCase().trim();

    // 7. Check the answer
    if (userAnswer === current.answer.toLowerCase()) {
      score++;
      // 8. Immediate feedback
      alert("✅ Correct!");
    } else {
      alert("❌ Wrong! The correct answer is: " + current.answer);
    }
  }

  // 9. Final score
  alert("Quiz finished!\nYour score: " + score + " out of " + quizQuestions.length);
  console.log("Final score: " + score + "/" + quizQuestions.length);
}

runQuiz();
