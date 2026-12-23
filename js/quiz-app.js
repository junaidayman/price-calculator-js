// Quiz questions mock data
const questions = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correctAnswer: "Paris"
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Saturn", "Jupiter", "Neptune"],
        correctAnswer: "Jupiter"
    },
    {
        question: "What is the largest mammal in the world?",
        options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
        correctAnswer: "Blue Whale"
    },
    {
        question: "What is the capital of Germany?",
        options: ["Vienna", "Zurich", "Berlin", "Stockholm"],
        correctAnswer: "Berlin"
    },
    {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correctAnswer: "2"
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correctAnswer: "Au"
    },
    {
        question: "What is the hardest natural substance?",
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        correctAnswer: "Diamond"
    },
    {
        question: "What is the capital of Japan?",
        options: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
        correctAnswer: "Tokyo"
    }
];
// Quiz state variables
let currentQuestionIndex = 0;
let score = 0;

// DOM elements
const quizContainer = document.getElementById("quiz-question-section");
const questionCounter = document.getElementById("question-counter");
const questionElement = document.getElementById("quiz-question");
const optionsContainer = document.getElementById("options-list");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");

const resultsContainer = document.getElementById("result-container");
const scoreElement = document.getElementById("final-score");
const resultFeedbackElement = document.getElementById("result-feedback");
const restartButton = document.getElementById("restart-btn");

// Display Live Score
const scoreDisplayElement = document.createElement("p");
scoreDisplayElement.id = "live-score";
scoreDisplayElement.textContent = `Score: ${score} / ${questions.length}`;
quizContainer.prepend(scoreDisplayElement);

// Render the current question and options
function displayQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    // update question counter
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    // update question text
    questionElement.textContent = currentQuestion.question;

    // clear previous options and feedback
    optionsContainer.innerHTML = "";
    feedbackElement.textContent = "";

    // Hide the next button until an option is selected
    nextButton.style.display = "none";

    // Dynamically create option buttons
    currentQuestion.options.forEach(option => {
        const optionButton = document.createElement("button");
        optionButton.textContent = option;
        optionButton.classList.add("option-btn");
        optionButton.addEventListener("click", () => handleOptionClick(option, optionButton));
        optionsContainer.appendChild(optionButton);
    });
}

// Validate the selected option and provide feedback
function handleOptionClick(selectedOption, selectedButton) {
    const currentQuestion = questions[currentQuestionIndex];
    const optionButtons = optionsContainer.querySelectorAll(".option-btn");

    // Prevent selecting multiple options
    optionButtons.forEach(btn => btn.disabled = true);

    // Check if the selected option is correct
    if (selectedOption === currentQuestion.correctAnswer) {
        selectedButton.classList.add("correct");
        feedbackElement.textContent = "Correct! Well done.";
        score++;
        scoreDisplayElement.textContent = `Score: ${score} / ${questions.length}`;
    } else {
        selectedButton.classList.add("wrong");
        feedbackElement.textContent = "Incorrect! The correct answer is: " + currentQuestion.correctAnswer;

        // Highlight the correct answer
        optionButtons.forEach(btn => {
            if (btn.textContent === currentQuestion.correctAnswer) {
                btn.classList.add("correct");
            }
        });
    }

    // Show the next button after an option is selected
    nextButton.style.display = "block";
}

// Move to the next question
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

// Display the final results
function showResults() {
    quizContainer.style.display = "none";
    resultsContainer.style.display = "block";
    scoreElement.textContent = `Your Score: ${score} out of ${questions.length}`;

    // Provide feedback based on the score
    const percentage = (score / questions.length) * 100;
    let message = "";
    if (percentage === 100) {
        message = "Excellent! You got all questions correct!";
    } else if (percentage >= 75) {
        message = "Great job! You scored well.";
    } else if (percentage >= 50) {
        message = "Good effort! Keep practicing.";
    } else {
        message = "Don't worry! Try again to improve your score.";
    }
    resultFeedbackElement.textContent = message;
}

// Restart the quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultsContainer.style.display = "none";
    quizContainer.style.display = "block";

    // Reset the live score
    scoreDisplayElement.textContent = `Score: ${score} / ${questions.length}`;

    displayQuestion();
}

// Event listeners
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", restartQuiz);

// Initialize the quiz on page load
displayQuestion();