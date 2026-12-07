const bookInput = document.getElementById("books");
const submitButton = document.getElementById("button");
const message = document.getElementById("message");
const bookList = document.getElementById("bookList");

let books = [];

submitButton.addEventListener("click", function(){

    let bookName = bookInput.value.trim();

    if (bookName === ""){
        message.textContent = "Enter a book!";
        return;
    }

    books.push(bookName);

    bookList.innerHTML = "";

    for (let i = 0; i < books.length; i++){
        let newBook = document.createElement("li");
        newBook.textContent = books[i];
        bookList.appendChild(newBook);
    }

    console.log("My reading list:", books);

    console.log("Books in my reading list:");

    for (let i = 0; i < books.length; i++){
        console.log(books[i]);
    }

    message.textContent = bookName + " was successfully added!";

    bookInput.value = "";
});

const questions = [
    {
        question: "Who wrote Better Than the Movies?",
        answers: ["Lynn Painter", "Colleen Hoover", "Jenny Han", "Sarah Dessen"],
        correct: "Lynn Painter"
    },
    {
        question: "What is the sequel to Better Than the Movies?",
        answers: ["The Do-Over", "Nothing Like the Movies", "Betting on You", "Mr. Wrong Number"],
        correct: "Nothing Like the Movies"
    },
    {
        question: "Which book features the character Wes Bennett?",
        answers: ["The Love Wager", "Accidentally Amy", "Better Than the Movies", "The Do-Over"],
        correct: "Better Than the Movies"
    },
    {
        question: "Which of these is a Lynn Painter book?",
        answers: ["The Love Wager", "The Summer I Turned Pretty", "It Ends With Us", "The Fault in Our Stars"],
        correct: "The Love Wager"
    }
];

let currentQuestion = 0;
let quizScore = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const quizMessage = document.getElementById("quizMessage");
const nextButton = document.getElementById("nextButton");
const scoreElement = document.getElementById("score");

function showQuestion() {

    questionElement.textContent = questions[currentQuestion].question;

    answersElement.innerHTML = "";
    quizMessage.textContent = "";

    for (let i = 0; i < questions[currentQuestion].answers.length; i++) {

        let answerButton = document.createElement("button");

        answerButton.textContent = questions[currentQuestion].answers[i];

        answerButton.addEventListener("click", function() {

            if (answerButton.textContent === questions[currentQuestion].correct) {
                quizMessage.textContent = "Correct! Great job!";
                quizScore++;
            } else {
                quizMessage.textContent = "Not quite! Try the next question.";
            }

            let buttons = answersElement.querySelectorAll("button");

            for (let j = 0; j < buttons.length; j++) {
                buttons[j].disabled = true;
            }

            console.log("Current score:", quizScore);
        });

        answersElement.appendChild(answerButton);
    }
}

nextButton.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {

        questionElement.textContent = "Quiz complete!";
        answersElement.innerHTML = "";
        quizMessage.textContent = "You got " + quizScore + " out of " + questions.length + " correct!";

        nextButton.textContent = "Restart Quiz";

        scoreElement.textContent = "Thanks for playing!";

        console.log("Final score:", quizScore);
    }

    if (currentQuestion === questions.length) {
        nextButton.onclick = function() {
            currentQuestion = 0;
            quizScore = 0;
            nextButton.textContent = "Next Question";
            scoreElement.textContent = "";
            nextButton.onclick = null;
            showQuestion();
        };
    }
});

showQuestion();