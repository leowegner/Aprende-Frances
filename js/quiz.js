import { translations, currentLanguage } from './translations.js';
import { getRandomQuestions } from './data.js';

// Get result messages based on score
function getResultMessage(score, total) {
    const percentage = (score / total) * 100;
    if (percentage >= 80) {
        return translations[currentLanguage].excellent;
    } else if (percentage >= 50) {
        return translations[currentLanguage].good;
    } else {
        return translations[currentLanguage].keepPracticing;
    }
}

// Export the init function
export function init() {
    // DOM Elements
    const startScreen = document.getElementById('start-screen');
    const startButton = document.getElementById('start-button');
    const quizContainer = document.getElementById('quiz');
    const resultsContainer = document.getElementById('results');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options');
    const nextButton = document.getElementById('next-btn');
    const scoreElement = document.getElementById('score');
    const resultMessage = document.getElementById('result-message');
    const retryButton = document.getElementById('retry-button');

    // Quiz state
    let currentQuestionIndex = 0;
    let score = 0;
    let questions = [];
    let selectedOption = null;
    let answerSelected = false;

    // Start the quiz
    function startQuiz() {
        startScreen.classList.add('hidden');
        resultsContainer.classList.add('hidden');
        quizContainer.classList.remove('hidden');
        
        // Get 5 random questions
        questions = getRandomQuestions(5);
        currentQuestionIndex = 0;
        score = 0;
        showQuestion();
    }

    // Show current question
    function showQuestion() {
        // Reset state
        answerSelected = false;
        selectedOption = null;
        nextButton.classList.add('hidden');
        
        // Reset question container classes
        const questionContainer = document.querySelector('.question-container');
        if (questionContainer) {
            questionContainer.className = 'question-container';
        }
        
        // Show question
        const question = questions[currentQuestionIndex];
        questionText.textContent = question.question;
        
        // Clear previous options
        optionsContainer.innerHTML = '';
        
        // Create option buttons
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option';
            button.textContent = option;
            button.dataset.index = index;
            button.disabled = false; // Ensure options are enabled for new questions
            button.addEventListener('click', () => selectOption(button, index));
            optionsContainer.appendChild(button);
        });
    }
    
    // Handle option selection
    function selectOption(button, optionIndex) {
        if (answerSelected) return;
        
        // Get question container
        const questionContainer = document.querySelector('.question-container');
        
        // Remove selected class from all options
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // Add selected class to clicked option
        button.classList.add('selected');
        selectedOption = optionIndex;
        answerSelected = true;
        
        // Check answer
        const question = questions[currentQuestionIndex];
        const isCorrect = optionIndex === question.answer;
        
        // Apply feedback to the selected option
        if (isCorrect) {
            button.classList.add('correct');
        } else {
            button.classList.add('incorrect');
            // Highlight the correct answer
            const correctOption = optionsContainer.querySelector(`[data-index='${question.answer}']`);
            correctOption.classList.add('correct-answer');
        }

        // Disable all options
        document.querySelectorAll('.option').forEach(opt => {
            opt.disabled = true;
        });
        
        // Update score if correct
        if (isCorrect) {
            score++;
        }
        
        // Show next button
        nextButton.classList.remove('hidden');
    }
    
    // Show results
    function showResults() {
        quizContainer.classList.add('hidden');
        resultsContainer.classList.remove('hidden');
        scoreElement.textContent = score;
        
        // Set result message based on score
        resultMessage.textContent = getResultMessage(score, questions.length);
    }
    
    // Update content when language changes
    document.addEventListener('languageChanged', () => {
        if (resultsContainer.classList.contains('hidden')) {
            showQuestion();
        } else {
            showResults();
        }
    });

    // Event Listeners
    nextButton.addEventListener('click', () => {
        // Move to next question or show results
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    });
    
    // Event Listeners
    startButton.addEventListener('click', startQuiz);
    retryButton.addEventListener('click', startQuiz);

    // Initial UI state
    startScreen.classList.remove('hidden');
    quizContainer.classList.add('hidden');
    resultsContainer.classList.add('hidden');
}
