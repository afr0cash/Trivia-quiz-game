// Trivia Quiz Game
class TriviaQuiz {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.selectedCategory = 'general';
        this.selectedDifficulty = 'easy';
        this.timer = 30;
        this.timerInterval = null;
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;
        this.init();
    }

    init() {
        this.loadQuestions();
        this.setupEventListeners();
        this.renderCategories();
    }

    setupEventListeners() {
        // Category selection
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.selectedCategory = card.getAttribute('data-category');
            });
        });

        // Difficulty selection
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.selectedDifficulty = btn.getAttribute('data-difficulty');
            });
        });

        // Start quiz
        document.getElementById('start-quiz-btn').addEventListener('click', () => {
            this.startQuiz();
        });

        // Answer selection
        document.addEventListener('click', (e) => {
            if (e.target.closest('.answer-option') && !e.target.closest('.answer-option').classList.contains('disabled')) {
                this.selectAnswer(e.target.closest('.answer-option'));
            }
        });

        // Next question
        document.getElementById('next-question-btn').addEventListener('click', () => {
            this.nextQuestion();
        });

        // Hint button
        document.getElementById('hint-btn').addEventListener('click', () => {
            this.showHint();
        });

        // Close hint modal
        document.getElementById('close-hint-modal').addEventListener('click', () => {
            this.closeModal('hint-modal');
        });

        // Play again
        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.resetQuiz();
        });

        // Change category
        document.getElementById('change-category-btn').addEventListener('click', () => {
            this.showStartScreen();
        });
    }

    loadQuestions() {
        // Demo questions for different categories
        const questionBank = {
            general: [
                {
                    question: "What is the capital of France?",
                    answers: ["London", "Berlin", "Paris", "Madrid"],
                    correct: 2,
                    hint: "It's known as the City of Light",
                    difficulty: "easy"
                },
                {
                    question: "Which planet is known as the Red Planet?",
                    answers: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1,
                    hint: "It's the fourth planet from the Sun",
                    difficulty: "easy"
                },
                {
                    question: "What is the largest ocean on Earth?",
                    answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
                    correct: 3,
                    hint: "It covers about one-third of Earth's surface",
                    difficulty: "easy"
                },
                {
                    question: "Who painted the Mona Lisa?",
                    answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                    correct: 2,
                    hint: "He was a Renaissance artist and inventor",
                    difficulty: "medium"
                },
                {
                    question: "What is the chemical symbol for gold?",
                    answers: ["Go", "Gd", "Au", "Ag"],
                    correct: 2,
                    hint: "It comes from the Latin word 'aurum'",
                    difficulty: "medium"
                },
                {
                    question: "In which year did World War II end?",
                    answers: ["1943", "1944", "1945", "1946"],
                    correct: 2,
                    hint: "It ended in the same year the atomic bombs were dropped",
                    difficulty: "medium"
                },
                {
                    question: "What is the speed of light in vacuum?",
                    answers: ["299,792,458 m/s", "300,000,000 m/s", "299,000,000 m/s", "301,000,000 m/s"],
                    correct: 0,
                    hint: "It's approximately 3 × 10^8 meters per second",
                    difficulty: "hard"
                },
                {
                    question: "Who wrote '1984'?",
                    answers: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "J.D. Salinger"],
                    correct: 0,
                    hint: "He also wrote 'Animal Farm'",
                    difficulty: "hard"
                },
                {
                    question: "What is the smallest prime number?",
                    answers: ["0", "1", "2", "3"],
                    correct: 2,
                    hint: "It's the only even prime number",
                    difficulty: "hard"
                },
                {
                    question: "Which element has the atomic number 1?",
                    answers: ["Helium", "Hydrogen", "Lithium", "Carbon"],
                    correct: 1,
                    hint: "It's the lightest element",
                    difficulty: "easy"
                }
            ],
            science: [
                {
                    question: "What is H2O commonly known as?",
                    answers: ["Hydrogen", "Oxygen", "Water", "Salt"],
                    correct: 2,
                    hint: "You drink it every day",
                    difficulty: "easy"
                },
                {
                    question: "What is the hardest natural substance on Earth?",
                    answers: ["Gold", "Diamond", "Iron", "Platinum"],
                    correct: 1,
                    hint: "It's often used in engagement rings",
                    difficulty: "medium"
                },
                {
                    question: "What gas do plants absorb from the atmosphere?",
                    answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                    correct: 2,
                    hint: "Plants use it for photosynthesis",
                    difficulty: "easy"
                },
                {
                    question: "What is the study of weather called?",
                    answers: ["Geology", "Meteorology", "Astronomy", "Biology"],
                    correct: 1,
                    hint: "Meteorologists study this",
                    difficulty: "medium"
                },
                {
                    question: "What is the closest star to Earth?",
                    answers: ["Proxima Centauri", "The Sun", "Alpha Centauri", "Sirius"],
                    correct: 1,
                    hint: "It's the center of our solar system",
                    difficulty: "easy"
                }
            ],
            history: [
                {
                    question: "In which year did the Titanic sink?",
                    answers: ["1910", "1911", "1912", "1913"],
                    correct: 2,
                    hint: "It happened in the early 20th century",
                    difficulty: "medium"
                },
                {
                    question: "Who was the first person to walk on the moon?",
                    answers: ["Buzz Aldrin", "Neil Armstrong", "Michael Collins", "Yuri Gagarin"],
                    correct: 1,
                    hint: "He said 'That's one small step for man...'",
                    difficulty: "medium"
                },
                {
                    question: "Which war was fought between 1939 and 1945?",
                    answers: ["World War I", "World War II", "Korean War", "Vietnam War"],
                    correct: 1,
                    hint: "It involved most of the world's nations",
                    difficulty: "easy"
                },
                {
                    question: "Who invented the telephone?",
                    answers: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Guglielmo Marconi"],
                    correct: 1,
                    hint: "His middle name is Graham",
                    difficulty: "medium"
                },
                {
                    question: "In which year did the Berlin Wall fall?",
                    answers: ["1987", "1988", "1989", "1990"],
                    correct: 2,
                    hint: "It happened in the late 1980s",
                    difficulty: "hard"
                }
            ],
            sports: [
                {
                    question: "How many players are on a basketball team on the court at once?",
                    answers: ["4", "5", "6", "7"],
                    correct: 1,
                    hint: "It's the same number as fingers on one hand",
                    difficulty: "easy"
                },
                {
                    question: "Which country won the FIFA World Cup in 2018?",
                    answers: ["Brazil", "Germany", "France", "Argentina"],
                    correct: 2,
                    hint: "They won it in Russia",
                    difficulty: "medium"
                },
                {
                    question: "What is the maximum score in a single frame of bowling?",
                    answers: ["20", "25", "30", "10"],
                    correct: 2,
                    hint: "It's called a strike",
                    difficulty: "easy"
                },
                {
                    question: "How many Grand Slam tournaments are there in tennis?",
                    answers: ["2", "3", "4", "5"],
                    correct: 2,
                    hint: "They include Wimbledon and US Open",
                    difficulty: "medium"
                },
                {
                    question: "What is the length of a marathon in kilometers?",
                    answers: ["40.195", "41.195", "42.195", "43.195"],
                    correct: 2,
                    hint: "It's approximately 26.2 miles",
                    difficulty: "hard"
                }
            ]
        };

        // Filter questions by category and difficulty
        const categoryQuestions = questionBank[this.selectedCategory] || questionBank.general;
        this.questions = categoryQuestions.filter(q => q.difficulty === this.selectedDifficulty);
        
        // If not enough questions, mix difficulties
        if (this.questions.length < 10) {
            this.questions = categoryQuestions.slice(0, 10);
        }
        
        // Shuffle questions
        this.questions = this.shuffleArray(this.questions).slice(0, 10);
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    renderCategories() {
        const categories = [
            { name: 'General', icon: 'fas fa-globe', category: 'general' },
            { name: 'Science', icon: 'fas fa-flask', category: 'science' },
            { name: 'History', icon: 'fas fa-landmark', category: 'history' },
            { name: 'Sports', icon: 'fas fa-futbol', category: 'sports' }
        ];

        const container = document.getElementById('categories-grid');
        container.innerHTML = categories.map(cat => `
            <div class="category-card" data-category="${cat.category}">
                <i class="${cat.icon}"></i>
                <h3>${cat.name}</h3>
            </div>
        `).join('');

        // Set first category as active
        document.querySelector('.category-card').classList.add('active');
    }

    startQuiz() {
        this.loadQuestions();
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;
        this.showQuizScreen();
        this.displayQuestion();
        this.startTimer();
    }

    showQuizScreen() {
        document.getElementById('start-screen').classList.remove('active');
        document.getElementById('quiz-screen').classList.add('active');
        document.getElementById('results-screen').classList.remove('active');
    }

    showStartScreen() {
        document.getElementById('start-screen').classList.add('active');
        document.getElementById('quiz-screen').classList.remove('active');
        document.getElementById('results-screen').classList.remove('active');
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        if (!question) {
            this.showResults();
            return;
        }

        // Update progress
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;
        document.getElementById('total-questions').textContent = this.questions.length;

        // Update question
        document.getElementById('question-text').textContent = question.question;
        document.getElementById('question-category').textContent = this.selectedCategory.toUpperCase();

        // Update answers
        const answersContainer = document.getElementById('answers-container');
        const letters = ['A', 'B', 'C', 'D'];
        answersContainer.innerHTML = question.answers.map((answer, index) => `
            <div class="answer-option" data-index="${index}">
                <div class="answer-letter">${letters[index]}</div>
                <div class="answer-text">${answer}</div>
            </div>
        `).join('');

        // Reset timer
        this.timer = 30;
        this.updateTimer();
        this.startTimer();

        // Hide next button
        document.getElementById('next-question-btn').style.display = 'none';
    }

    selectAnswer(answerElement) {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }

        const selectedIndex = parseInt(answerElement.getAttribute('data-index'));
        const question = this.questions[this.currentQuestionIndex];
        const correctIndex = question.correct;

        // Disable all answers
        document.querySelectorAll('.answer-option').forEach(option => {
            option.classList.add('disabled');
        });

        // Mark correct/incorrect
        answerElement.classList.add(selectedIndex === correctIndex ? 'correct' : 'incorrect');
        
        if (selectedIndex === correctIndex) {
            this.score += 10;
            this.correctAnswers++;
            // Bonus for time remaining
            this.score += Math.floor(this.timer / 3);
        } else {
            this.incorrectAnswers++;
            // Show correct answer
            document.querySelectorAll('.answer-option')[correctIndex].classList.add('correct');
        }

        // Update score
        document.getElementById('current-score').textContent = this.score;

        // Show next button
        document.getElementById('next-question-btn').style.display = 'block';
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex < this.questions.length) {
            this.displayQuestion();
        } else {
            this.showResults();
        }
    }

    startTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }

        this.timerInterval = setInterval(() => {
            this.timer--;
            this.updateTimer();

            if (this.timer <= 0) {
                clearInterval(this.timerInterval);
                // Auto-select first answer (timeout)
                const firstAnswer = document.querySelector('.answer-option');
                if (firstAnswer && !firstAnswer.classList.contains('disabled')) {
                    this.selectAnswer(firstAnswer);
                }
            }
        }, 1000);
    }

    updateTimer() {
        const timerDisplay = document.getElementById('timer');
        const timerElement = document.getElementById('timer-display');
        
        timerDisplay.textContent = this.timer;

        timerElement.classList.remove('warning', 'danger');
        if (this.timer <= 10) {
            timerElement.classList.add('danger');
        } else if (this.timer <= 15) {
            timerElement.classList.add('warning');
        }
    }

    showHint() {
        const question = this.questions[this.currentQuestionIndex];
        if (question && question.hint) {
            document.getElementById('hint-text').textContent = question.hint;
            this.openModal('hint-modal');
            // Deduct points for using hint
            this.score = Math.max(0, this.score - 2);
            document.getElementById('current-score').textContent = this.score;
        }
    }

    showResults() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }

        document.getElementById('quiz-screen').classList.remove('active');
        document.getElementById('results-screen').classList.add('active');

        // Calculate percentage
        const percentage = Math.round((this.correctAnswers / this.questions.length) * 100);

        // Update stats
        document.getElementById('correct-answers').textContent = this.correctAnswers;
        document.getElementById('incorrect-answers').textContent = this.incorrectAnswers;
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('percentage').textContent = `${percentage}%`;

        // Update icon and message based on performance
        const resultsIcon = document.getElementById('results-icon');
        const resultsTitle = document.getElementById('results-title');
        const resultsSubtitle = document.getElementById('results-subtitle');

        resultsIcon.className = 'results-icon';
        if (percentage >= 80) {
            resultsIcon.classList.add('excellent');
            resultsIcon.innerHTML = '<i class="fas fa-trophy"></i>';
            resultsTitle.textContent = 'Excellent!';
            resultsSubtitle.textContent = 'You\'re a trivia master!';
        } else if (percentage >= 60) {
            resultsIcon.classList.add('good');
            resultsIcon.innerHTML = '<i class="fas fa-medal"></i>';
            resultsTitle.textContent = 'Great Job!';
            resultsSubtitle.textContent = 'Well done!';
        } else if (percentage >= 40) {
            resultsIcon.classList.add('average');
            resultsIcon.innerHTML = '<i class="fas fa-star"></i>';
            resultsTitle.textContent = 'Good Try!';
            resultsSubtitle.textContent = 'Keep practicing!';
        } else {
            resultsIcon.classList.add('poor');
            resultsIcon.innerHTML = '<i class="fas fa-redo"></i>';
            resultsTitle.textContent = 'Keep Learning!';
            resultsSubtitle.textContent = 'Practice makes perfect!';
        }
    }

    resetQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.incorrectAnswers = 0;
        this.showStartScreen();
    }

    openModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }
}

// Initialize the quiz
let triviaQuiz;
document.addEventListener('DOMContentLoaded', () => {
    triviaQuiz = new TriviaQuiz();
});

