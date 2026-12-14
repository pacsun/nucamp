/*Optional Challenges
Add some CSS, SASS, or Bootstrap to make the game visually appealing, and get more hands-on practice.
Add more trivia questions to practice working with JSON syntax.
Create a scorekeeping function.
Make this a 2-player game by prompting player 1 and player 2, and keeping separate scores to determine a winner.
Get some practice with Git by setting up a repository, initializing Git in your trivia-game folder, and committing and pushing your code.
Later, you may want to add a trivia API to your code for more practice, more trivia, and more fun!
*/

const questionDiv = document.getElementById("question");
const answerDiv = document.getElementById("answer");
const feedbackDiv = document.getElementById("feedback");
let currentQuestion = null;

document.getElementById("questionBtn").addEventListener("click", () => {
  getTriviaQuestion()
    .then((question) => {
      //question=> where defined?
      // get random question
      currentQuestion = question; // update the currentQuestion
      displayQuestion(question); // display the current question and reset other vars
    })
    .catch((error) => {
      console.error(error);
    }); //log errors
});

document.getElementById("answerBtn").addEventListener("click", () => {
  let feedbackMessage;
  const userAnswer = answerDiv.value.trim().toLowerCase();
  console.log(userAnswer, currentQuestion.answer);
  if (
    currentQuestion &&
    userAnswer === currentQuestion.answer.trim().toLowerCase()
  ) {
    feedbackDiv.style.color = "green";
    feedbackMessage = "Great job! Your answer is correct!";
  } else {
    feedbackDiv.style.color = "red";
    feedbackMessage = `Sorry, that is incorrect. The correct answer is "${currentQuestion.answer}". Try another question!`;
  }
  feedbackDiv.textContent = feedbackMessage;
});

function getTriviaQuestion() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = Math.floor(Math.random() * questions.length); // get a random numbr
      const question = questions[index]; //where defined?
      if (index > questions.length) {
        reject("An error occurred while fetching the trivia question.");
      } else {
        resolve(question);
      }
    }, 1000);
  });
}

function displayQuestion(triviaQuestion) {
  questionDiv.textContent = triviaQuestion.question; //give new content to the div
  answerDiv.value = ""; //reset the answer field
  feedbackDiv.value = ""; //reset the feedback div
}
