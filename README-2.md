# Lab 4 – JavaScript Console Quiz Game

A simple quiz game that runs entirely in the browser console (no HTML/DOM).

## Features
- Questions and answers stored in the `quizQuestions` array of objects
- `runQuiz()` function loops through questions with a `for` loop
- Input collected with `prompt()`, feedback given with `alert()`
- Answers compared using `toLowerCase()` and `trim()` (case/space-insensitive)
- Score tracked and shown at the end (6 questions)

## How to run
1. Open any browser and press `F12` (or Ctrl+Shift+J) to open the Console.
2. Paste the full contents of `quiz.js` and press Enter.
3. Answer each prompt; see feedback after each question and the final score at the end.

## Possible improvements
Multiple-choice options, per-question timer, hints, high scores in localStorage, restart option.
