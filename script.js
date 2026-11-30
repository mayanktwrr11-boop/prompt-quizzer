const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which method converts a string into lowercase?",
        answer: "tolowercase"
    },
    {
        question: "What is the result of 10 + 5?",
        answer: "15"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: "//"
    }
];

function runQuiz() {
    let score = 0;

    alert("Welcome to Prompt Quizzer!\nAnswer all the questions to test your knowledge.");

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(
            "Question " + (i + 1) + " of " + quizQuestions.length + "\n\n" +
            quizQuestions[i].question
        );

        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct Answer! Well done.");
        } else {
            alert(
                "Incorrect Answer!\n" +
                "Correct Answer: " + quizQuestions[i].answer
            );
        }
    }

    let percentage = Math.round((score / quizQuestions.length) * 100);

    alert(
        "Quiz Completed!\n\n" +
        "Your Score: " + score + "/" + quizQuestions.length +
        "\nPercentage: " + percentage + "%"
    );

    if (score === quizQuestions.length) {
        alert("Excellent! You got all answers correct!");
    } else if (score >= quizQuestions.length / 2) {
        alert("Good job! Keep practicing.");
    } else {
        alert("Keep learning and try again!");
    }
}

runQuiz();