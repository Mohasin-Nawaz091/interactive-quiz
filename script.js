
        const quizData = [
            {
                question: "What does 'DOM' stand for in web development?",
                options: ["Document Object Model", "Data Oriented Module", "Design Output Manager", "Digital Object Material"],
                answer: "Document Object Model"
            },
            {
                question: "Which of the following is NOT a JavaScript framework or library?",
                options: ["React", "Angular", "Vue", "Laravel"],
                answer: "Laravel"
            },
            {
                question: "What is the primary purpose of a CSS 'flexbox'?",
                options: ["To manage state in React components", "To efficiently align items in one dimension", "To create 3D graphics", "To query a database"],
                answer: "To efficiently align items in one dimension"
            },
            {
                question: "In Python, which keyword is used to define a function?",
                options: ["func", "define", "def", "function"],
                answer: "def"
            },
            {
                question: "What HTTP status code means 'Not Found'?",
                options: ["200", "404", "500", "403"],
                answer: "404"
            }
        ];

        let currentQuestionIndex = 0;
        let score = 0;
        let userAnswers = new Array(quizData.length).fill(null);
        const TIME_LIMIT = 60;
        let timeLeft = TIME_LIMIT;
        let timerInterval = null;

        const homeScreen = document.getElementById('homeScreen');
        const quizScreen = document.getElementById('quizScreen');
        const resultScreen = document.getElementById('resultScreen');

        const startButton = document.getElementById('startButton');
        const nextButton = document.getElementById('nextButton');
        const submitButton = document.getElementById('submitButton');
        const restartButton = document.getElementById('restartButton');

        const questionText = document.getElementById('questionText');
        const optionsContainer = document.getElementById('optionsContainer');
        const progressBar = document.getElementById('progressBar');
        const questionCountSpan = document.getElementById('questionCount');
        const timerValueSpan = document.getElementById('timerValue');
        const scoreText = document.getElementById('scoreText');
        const feedbackMessage = document.getElementById('feedbackMessage');
        const resultIcon = document.getElementById('resultIcon');

   
        function formatTime(seconds) {
            if (seconds < 0) return '0s';
            return `${seconds}s`;
        }
        

        function startTimer() {
            timeLeft = TIME_LIMIT;
            timerValueSpan.textContent = formatTime(timeLeft);

            if (timerInterval) {
                clearInterval(timerInterval);
            }

            timerInterval = setInterval(() => {
                timeLeft--;
                timerValueSpan.textContent = formatTime(timeLeft);
                
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    timerValueSpan.textContent = "Time's Up!";
                  
                    showResults();
                }
            }, 1000);
        }

        
        function updateProgress() {
            const totalQuestions = quizData.length;
            const progress = (currentQuestionIndex + 1) / totalQuestions * 100;
            progressBar.style.width = `${progress}%`;
            questionCountSpan.textContent = `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;
        }

      
        function renderQuestion() {
            const q = quizData[currentQuestionIndex];
            questionText.textContent = q.question;
            optionsContainer.innerHTML = ''; 

            q.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.textContent = option;
                button.className = 'option-button w-full text-left p-4 rounded-lg bg-white shadow-sm transition duration-150 ease-in-out focus:outline-none';
                button.setAttribute('data-index', index);
                button.onclick = () => selectOption(index, button);
                
                
                if (userAnswers[currentQuestionIndex] === index) {
                    button.classList.add('selected');
                }
                
                optionsContainer.appendChild(button);
            });

            updateNavigationButtons();
            updateProgress();
        }

       
        function selectOption(selectedIndex, selectedButton) {
         
            document.querySelectorAll('.option-button').forEach(btn => {
                btn.classList.remove('selected');
            });


            selectedButton.classList.add('selected');

    
            userAnswers[currentQuestionIndex] = selectedIndex;

            updateNavigationButtons();
        }
        
       
        function updateNavigationButtons() {
            const isAnswered = userAnswers[currentQuestionIndex] !== null;
            
            if (currentQuestionIndex === quizData.length - 1) {
          
                nextButton.classList.add('hidden');
                submitButton.classList.remove('hidden');
                submitButton.disabled = !isAnswered;
            } else {
                nextButton.classList.remove('hidden');
                submitButton.classList.add('hidden');
                nextButton.disabled = !isAnswered;
            }
        }
      
       
        function showResults() {
          
            clearInterval(timerInterval);
            
            score = 0;
            userAnswers.forEach((answerIndex, qIndex) => {
  
                if (answerIndex !== null) {
                    const selectedOption = quizData[qIndex].options[answerIndex];
                    if (selectedOption === quizData[qIndex].answer) {
                        score++;
                    }
                }
            });

            scoreText.textContent = `${score} / ${quizData.length}`;
            
            let message = "";
            let iconPath = "";

            if (score === quizData.length) {
                message = "Perfect Score! You are a Tech Master!";
                iconPath = 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z';
                resultIcon.classList.remove('text-yellow-500', 'text-red-500');
                resultIcon.classList.add('text-green-500');
            } else if (score >= quizData.length / 2) {
                message = "Good job! You have a solid foundation.";
                iconPath = 'M5 13l4 4L19 7'; 
                resultIcon.classList.remove('text-green-500', 'text-red-500');
                resultIcon.classList.add('text-yellow-500');
            } else {
                message = "Keep practicing! You'll get there.";
                iconPath = 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z'; // X mark circle (Red)
                resultIcon.classList.remove('text-green-500', 'text-yellow-500');
                resultIcon.classList.add('text-red-500');
            }
            
            feedbackMessage.textContent = message;
            resultIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${iconPath}"></path>`;


            quizScreen.classList.add('hidden');
            resultScreen.classList.remove('hidden');
        }

        
        function initializeQuiz() {
            currentQuestionIndex = 0;
            score = 0;
            userAnswers = new Array(quizData.length).fill(null);
            timeLeft = TIME_LIMIT;
            
            timerValueSpan.textContent = formatTime(TIME_LIMIT);
            progressBar.style.width = '0%';
            questionCountSpan.textContent = `Question 1 of ${quizData.length}`;
        }
        

        startButton.addEventListener('click', () => {
            initializeQuiz(); 
            startTimer();
            renderQuestion();
            homeScreen.classList.add('hidden');
            quizScreen.classList.remove('hidden');
        });

        nextButton.addEventListener('click', () => {
            if (currentQuestionIndex < quizData.length - 1) {
                currentQuestionIndex++;
                renderQuestion();
            }
        });

        submitButton.addEventListener('click', () => {
            showResults();
        });

        restartButton.addEventListener('click', () => {
            initializeQuiz();
            resultScreen.classList.add('hidden');
            homeScreen.classList.remove('hidden');
        });

        document.addEventListener('DOMContentLoaded', () => {
       
            quizScreen.classList.add('hidden');
            resultScreen.classList.add('hidden');
            homeScreen.classList.remove('hidden');
        });