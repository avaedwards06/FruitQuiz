// RETAKE BUTTON
const retakeButtons = document.querySelectorAll('.retake_button');
retakeButtons.forEach(button => {
    button.addEventListener('click', function() {
        window.location.href = '../index.html';
    });
});


// QUIZ FUNCTION CODE
const quiz = document.getElementById('fruit-form');
const quizQuestions = document.querySelectorAll('.quiz-questions');
const submitButton = document.getElementById('quiz-submit-button');
function quizResults() {
    let scores = {
        apple: 0,
        blueberry: 0,
        cherry: 0,
        grape: 0,
        lemon: 0,
        lychee: 0,
        mango: 0,
        strawberry: 0,
    }

    quizQuestions.forEach(question => {
        const chosenAnswer = question.querySelector('input[type="radio"]:checked');
        if (chosenAnswer) {
            const currValue = chosenAnswer.value;
            scores[currValue]++;
        }
    });

    let result = 'idk';
    let maxScore = 0;

    for (const type in scores) {
        if (scores[type] > maxScore) {
            maxScore = scores[type];
            result = type;
        }
    }

    if (result === 'apple') {
        window.location.href = 'Plants/apple.html';
    }
    else if (result === 'blueberry') {
        window.location.href = 'Plants/blueberry.html';
    }
    else if (result === 'cherry') {
        window.location.href = 'Plants/cherry.html';
    }
    else if (result === 'grape') {
        window.location.href = 'Plants/grape.html';
    }
    else if (result === 'lemon') {
        window.location.href = 'Plants/lemon.html';
    }
    else if (result === 'lychee') {
        window.location.href = 'Plants/lychee.html';
    }
    else if (result === 'mango') {
        window.location.href = 'Plants/mango.html';
    }
    else if (result === 'strawberry') {
        window.location.href = 'Plants/strawberry.html';
    }
    else {
        window.location.href = 'Plants/index.html';
    }
};

submitButton.addEventListener('click', quizResults);


