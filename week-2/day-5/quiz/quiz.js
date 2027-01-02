const API_URL = 'https://opentdb.com/api.php?amount=5&category=18&type=multiple&encode=url3986';

const startButton = document.querySelector('#start-button');
const nextButton = document.querySelector('#next-button');
const statusText = document.querySelector('#quiz-status');
const quizBox = document.querySelector('#quiz-box');
const questionText = document.querySelector('#question');
const options = document.querySelector('#options');
const feedback = document.querySelector('#feedback');

let questions = [];
let current = 0;
let score = 0;

const shuffle = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
};

const showQuestion = () => {
    const { question, correct_answer: correct, incorrect_answers: incorrect } = questions[current];
    questionText.textContent = `${current + 1}. ${decodeURIComponent(question)}`;
    feedback.textContent = '';
    nextButton.hidden = true;

    const buttons = shuffle([correct, ...incorrect]).map((answer) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'add-button';
        button.textContent = decodeURIComponent(answer);
        button.dataset.correct = answer === correct;
        return button;
    });
    options.replaceChildren(...buttons);
};

const startQuiz = async () => {
    startButton.disabled = true;
    quizBox.hidden = true;
    statusText.textContent = 'Loading questions...';

    try {
        const response = await fetch(API_URL);
        // The API allows one request every 5 seconds
        if (response.status === 429) {
            throw new Error('Too many requests. Wait a few seconds and try again.');
        }
        if (!response.ok) {
            throw new Error('The quiz service is not responding.');
        }
        const data = await response.json();
        if (data.response_code !== 0) {
            throw new Error('No questions are available right now. Try again shortly.');
        }

        questions = data.results;
        current = 0;
        score = 0;
        statusText.textContent = '';
        quizBox.hidden = false;
        showQuestion();
    } catch (error) {
        console.error(error);
        statusText.textContent = error instanceof TypeError
            ? 'Could not connect. Check your internet connection.'
            : error.message;
        startButton.disabled = false;
    }
};

// Event delegation: one listener for all answer buttons
options.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const isCorrect = button.dataset.correct === 'true';
    if (isCorrect) score += 1;

    const answer = decodeURIComponent(questions[current].correct_answer);
    feedback.textContent = isCorrect ? 'Correct.' : `Incorrect. The answer is: ${answer}`;
    [...options.children].forEach((item) => { item.disabled = true; });
    nextButton.hidden = false;
});

nextButton.addEventListener('click', () => {
    current += 1;
    if (current < questions.length) {
        showQuestion();
        return;
    }
    quizBox.hidden = true;
    statusText.textContent = `Quiz finished. You scored ${score} out of ${questions.length}.`;
    startButton.textContent = 'Play again';
    startButton.disabled = false;
});

startButton.addEventListener('click', startQuiz);
