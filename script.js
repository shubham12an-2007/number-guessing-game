let inputNumber = document.querySelector("#guessInput");
let guessBtn = document.querySelector("#guessBtn");
let attemptsText = document.querySelector("#attemptsLeft");
let message = document.querySelector("#message");
let previousGuessesText = document.querySelector("#previousGuesses");

let randomNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 5;
let previousGuesses = [];

function guessNumber() {
  let userGuess = Number(inputNumber.value);

  if (!userGuess || userGuess < 1 || userGuess > 10) {
    message.textContent = "Enter a number between 1 and 10";
    return;
  }

  if (previousGuesses.includes(userGuess)) {
    message.textContent = "You already guessed that number!";
    return;
  }

  previousGuesses.push(userGuess);
  previousGuessesText.textContent = previousGuesses.join(", ");

  if (userGuess === randomNumber) {
    message.textContent = "🎉 Correct! You won the game!";
    guessBtn.disabled = true;
    return;
  }

  attempts--;
  attemptsText.textContent = attempts;

  if (userGuess < randomNumber) {
    message.textContent = "Too low! Try again.";
  } else {
    message.textContent = "Too high! Try again.";
  }

  if (attempts === 0) {
    message.textContent = `Game Over! Number was ${randomNumber}`;
    guessBtn.disabled = true;
  }

  inputNumber.value = "";
}

guessBtn.addEventListener("click", function(event) {
    event.preventDefault() ;

    guessNumber(); 
});

