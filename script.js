// 🧠 Starter Word Guess Game — Keyboard Input Ready

// Word bank
var words = ["javascript", "array", "loop", "variable"];

// // Randomly select one word from the list
// var chosenWord = words[Math.floor(Math.random() * words.length)];

// // Track guessed letters and remaining attempts
var guessedLetters = [];
var attempts = 10;
var maskedAnswer = []

//Start game without restarting
function setGame() {
  chosenWord = words[Math.floor(Math.random() * words.length)];
  console.log(chosenWord)
  guessedLetters = [];
  attempts = 10;
  maskedAnswer = []
  for (letter of chosenWord) {
    maskedAnswer.push("_")
  }
  document.getElementById("maskedWord").innerHTML = maskedAnswer.join(" ")
}

// // Log the chosen word for debugging
// console.log("Chosen word:", chosenWord);

// // Set Blanks on page
// for (letter of chosenWord) {
//   maskedAnswer.push("_")
// }
// //console.log(maskedAnswer)
// document.getElementById("maskedWord").innerHTML = maskedAnswer.join(" ")

// 🎮 Function students will build next
function startGame(letter) {
  console.log(`You pressed: ${letter}`);
  let correctArray = chosenWord.split("");
  // TODO:
  // 2️⃣ Track guessed letters and remaining attempts.
  if (guessedLetters.includes(letter)) {
    document.getElementById("footer").innerHTML = `${letter} already guessed. Pick another!`
  } else if (correctArray.includes(letter)) {
    guessedLetters.push(letter);
    for (let index = 0; index < correctArray.length; index++) {
      if (correctArray[index] == letter) {
        maskedAnswer[index] = letter
        // console.log(maskedAnswer)
      }
    }
  } else {
    guessedLetters.push(letter);
    attempts--
  }
  document.getElementById("guessedLetters").innerHTML = guessedLetters.join(", ");
  document.getElementById("attempts").innerHTML = attempts

  // 3️⃣ Detect win or loss and display a message.
  if (maskedAnswer.join("") === chosenWord) {
    document.getElementById("maskedWord").style.color = "chartreuse"
    document.getElementById("footer").style.opacity = "100%"
    document.getElementById("footer").style.color = "chartreuse"
    document.getElementById("footer").innerHTML = "🎉 You Win!";
    // alert("You guessed the word! 🎉 " + chosenWord)
    // setGame()
  } else if (attempts <= 0) {
    maskedAnswer = correctArray;
    document.getElementById("maskedWord").style.color = "orange"
    document.getElementById("footer").innerHTML = "Try Again!";
    document.getElementById("footer").style.opacity = "100%"
    document.getElementById("footer").style.color = "orange"
    // alert(`The word was ${chosenWord.toLocaleUpperCase}. Try again!`)
    // setGame()
  }
  // 4️⃣ (Bonus) Show guessed letters and progress dynamically in the console or DOM.
  document.getElementById("maskedWord").innerHTML = maskedAnswer.join(" ")
}

setGame()

// ⌨️ Listen for keyboard input when the page loads
window.addEventListener("keydown", function (event) {
  var key = event.key.toLowerCase();

  // Only process alphabetic letters (ignore Shift, Enter, etc.)
  if (key.match(/^[a-z]$/) && attempts > 0) {
    startGame(key);
  } else {
    console.log("Please press a valid letter (A–Z).");
  }
});
