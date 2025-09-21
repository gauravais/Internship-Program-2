        // ==================== NAVIGATION SYSTEM ====================
        
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });

        // ==================== INTERACTIVE QUIZ - OBJECTIVE 2 ====================
        
        const quizData = [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hypertext Markup Language",
                    "High-level Text Management Language", 
                    "Home Tool Markup Language",
                    "Hyperlink and Text Markup Language"
                ],
                correct: 0,
                explanation: "HTML stands for Hypertext Markup Language, the standard markup language for web pages."
            },
            {
                question: "Which CSS property is used to change the text color of an element?",
                options: ["font-color", "text-color", "color", "foreground-color"],
                correct: 2,
                explanation: "The 'color' property in CSS is used to set the color of text content."
            },
            {
                question: "What is the correct way to create a function in JavaScript?",
                options: [
                    "function myFunction() {}",
                    "create myFunction() {}",
                    "def myFunction() {}",
                    "function = myFunction() {}"
                ],
                correct: 0,
                explanation: "Functions in JavaScript are created using the 'function' keyword followed by the function name and parentheses."
            },
            {
                question: "Which HTML element is used to define the title of a document?",
                options: ["<title>", "<head>", "<meta>", "<header>"],
                correct: 0,
                explanation: "The <title> element defines the title of the document shown in browser tabs."
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style Sheets", 
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                correct: 2,
                explanation: "CSS stands for Cascading Style Sheets, used to style and layout web pages."
            },
            {
                question: "Which method is used to add an element to the end of an array in JavaScript?",
                options: ["push()", "add()", "append()", "insert()"],
                correct: 0,
                explanation: "The push() method adds one or more elements to the end of an array."
            },
            {
                question: "What is the correct HTML element for inserting a line break?",
                options: ["<break>", "<br>", "<lb>", "<newline>"],
                correct: 1,
                explanation: "The <br> element produces a line break in text."
            },
            {
                question: "Which CSS property is used to make text bold?",
                options: ["text-weight", "font-weight", "font-bold", "text-bold"],
                correct: 1,
                explanation: "The font-weight property specifies the weight (boldness) of the font."
            },
            {
                question: "What does API stand for?",
                options: [
                    "Application Programming Interface",
                    "Advanced Programming Interface",
                    "Application Program Interface", 
                    "Advanced Program Interface"
                ],
                correct: 0,
                explanation: "API stands for Application Programming Interface, a way for different software applications to communicate."
            },
            {
                question: "Which JavaScript event occurs when the user clicks on an HTML element?",
                options: ["onchange", "onclick", "onmouseclick", "onselect"],
                correct: 1,
                explanation: "The onclick event occurs when a user clicks on an element."
            }
        ];

        let currentQuestion = 0;
        let selectedAnswers = [];
        let quizCompleted = false;

        const questionText = document.getElementById('questionText');
        const optionsContainer = document.getElementById('optionsContainer');
        const questionCounter = document.getElementById('questionCounter');
        const progressBar = document.getElementById('progressBar');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const quizContent = document.getElementById('quizContent');
        const quizResults = document.getElementById('quizResults');

        function initializeQuiz() {
            selectedAnswers = new Array(quizData.length).fill(null);
            currentQuestion = 0;
            quizCompleted = false;
            loadQuestion();
            updateProgressBar();
            updateNavigationButtons();
        }

        function loadQuestion() {
            const question = quizData[currentQuestion];
            
            questionText.textContent = question.question;
            questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
            
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.className = 'option';
                optionElement.textContent = option;
                optionElement.addEventListener('click', () => selectOption(index));
                
                // Restore previous selection
                if (selectedAnswers[currentQuestion] === index) {
                    optionElement.classList.add('selected');
                }
                
                optionsContainer.appendChild(optionElement);
            });
        }

        function selectOption(optionIndex) {
            // Clear previous selection
            optionsContainer.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Select current option
            optionsContainer.children[optionIndex].classList.add('selected');
            selectedAnswers[currentQuestion] = optionIndex;
            
            updateNavigationButtons();
        }

        function updateProgressBar() {
            const progress = ((currentQuestion + 1) / quizData.length) * 100;
            progressBar.style.width = `${progress}%`;
        }

        function updateNavigationButtons() {
            prevBtn.disabled = currentQuestion === 0;
            
            if (currentQuestion === quizData.length - 1) {
                nextBtn.textContent = selectedAnswers[currentQuestion] !== null ? 'Finish Quiz' : 'Select Answer';
                nextBtn.disabled = selectedAnswers[currentQuestion] === null;
            } else {
                nextBtn.textContent = 'Next →';
                nextBtn.disabled = selectedAnswers[currentQuestion] === null;
            }
        }

        function goToNextQuestion() {
            if (currentQuestion < quizData.length - 1) {
                currentQuestion++;
                loadQuestion();
                updateProgressBar();
                updateNavigationButtons();
            } else {
                completeQuiz();
            }
        }

        function goToPreviousQuestion() {
            if (currentQuestion > 0) {
                currentQuestion--;
                loadQuestion();
                updateProgressBar();
                updateNavigationButtons();
            }
        }

        function completeQuiz() {
            quizCompleted = true;
            calculateResults();
            showResults();
        }

        function calculateResults() {
            let correctCount = 0;
            
            selectedAnswers.forEach((answer, index) => {
                if (answer === quizData[index].correct) {
                    correctCount++;
                }
            });
            
            const percentage = Math.round((correctCount / quizData.length) * 100);
            
            document.getElementById('finalScore').textContent = `${percentage}%`;
            document.getElementById('correctAnswers').textContent = correctCount;
            document.getElementById('totalQuestions').textContent = quizData.length;
            
            let message = '';
            if (percentage >= 90) {
                message = '🏆 Outstanding! You\'re a web development expert!';
            } else if (percentage >= 80) {
                message = '🌟 Excellent work! You have solid knowledge!';
            } else if (percentage >= 70) {
                message = '👍 Good job! You\'re on the right track!';
            } else if (percentage >= 60) {
                message = '📚 Not bad! Keep studying to improve!';
            } else {
                message = '💪 Keep learning! Practice makes perfect!';
            }
            
            document.getElementById('scoreMessage').textContent = message;
        }

        function showResults() {
            quizContent.style.display = 'none';
            quizResults.style.display = 'block';
        }

        function restartQuiz() {
            quizResults.style.display = 'none';
            quizContent.style.display = 'block';
            initializeQuiz();
        }

        function reviewAnswers() {
            // Simple review implementation
            let reviewHTML = '<div style="text-align: left; max-height: 400px; overflow-y: auto;">';
            
            quizData.forEach((question, index) => {
                const userAnswer = selectedAnswers[index];
                const isCorrect = userAnswer === question.correct;
                
                reviewHTML += `
                    <div style="margin-bottom: 2rem; padding: 1rem; border: 1px solid #e9ecef; border-radius: 8px;">
                        <h4 style="color: var(--primary-green); margin-bottom: 1rem;">
                            Question ${index + 1}: ${question.question}
                        </h4>
                        <p style="margin-bottom: 0.5rem;">
                            <strong>Your answer:</strong> 
                            <span style="color: ${isCorrect ? '#28a745' : '#dc3545'};">
                                ${question.options[userAnswer] || 'No answer'}
                            </span>
                        </p>
                        <p style="margin-bottom: 0.5rem;">
                            <strong>Correct answer:</strong> 
                            <span style="color: #28a745;">
                                ${question.options[question.correct]}
                            </span>
                        </p>
                        <p style="font-size: 0.9rem; color: var(--light-gray);">
                            ${question.explanation}
                        </p>
                    </div>
                `;
            });
            
            reviewHTML += '</div>';
            
            const reviewContainer = document.createElement('div');
            reviewContainer.innerHTML = `
                <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center;">
                    <div style="background: white; padding: 2rem; border-radius: 12px; max-width: 600px; width: 90%; max-height: 80vh; overflow: hidden;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                            <h3>Quiz Review</h3>
                            <button onclick="this.closest('div').parentElement.remove()" style="background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
                        </div>
                        ${reviewHTML}
                        <div style="text-align: center; margin-top: 1rem;">
                            <button onclick="this.closest('div').parentElement.remove()" class="quiz-btn">Close Review</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(reviewContainer);
        }

        // Quiz event listeners
        nextBtn.addEventListener('click', goToNextQuestion);
        prevBtn.addEventListener('click', goToPreviousQuestion);
        document.getElementById('restartQuiz').addEventListener('click', restartQuiz);
        document.getElementById('reviewAnswers').addEventListener('click', reviewAnswers);

        // Initialize quiz on page load
        initializeQuiz();

        // ==================== API DATA FETCHING - OBJECTIVE 3 ====================
        
        const dataContainer = document.getElementById('dataContainer');
        const loadWeatherBtn = document.getElementById('loadWeatherBtn');
        const loadJokeBtn = document.getElementById('loadJokeBtn');
        const loadQuoteBtn = document.getElementById('loadQuoteBtn');
        const clearDataBtn = document.getElementById('clearDataBtn');

        // API endpoints and configurations
        const APIs = {
            weather: {
                url: 'https://api.openweathermap.org/data/2.5/weather',
                mock: true
            },
            joke: {
                url: 'https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single',
                mock: false
            },
            quote: {
                url: 'https://api.quotable.io/random?tags=technology|motivational&maxLength=150',
                mock: false
            }
        };

        function showLoading(message = 'Loading...') {
            return `
                <div class="loading">
                    <div class="spinner"></div>
                    <p style="margin-left: 1rem; color: var(--light-gray);">${message}</p>
                </div>
            `;
        }

        function showError(message) {
            return `<div class="error-message">❌ ${message}</div>`;
        }

        function showSuccess(message) {
            return `<div class="success-message">✅ ${message}</div>`;
        }

        async function fetchWeatherData() {
            const weatherCard = document.createElement('div');
            weatherCard.className = 'data-card';
            weatherCard.innerHTML = `
                <h3>🌤️ Weather Information</h3>
                ${showLoading('Fetching weather data...')}
            `;
            dataContainer.appendChild(weatherCard);

            try {
                let weatherData;
                
                if (APIs.weather.mock) {
                    // Simulate API delay
                    await new Promise(resolve => setTimeout(resolve, 1500));
                    
                    // Mock weather data
                    weatherData = {
                        name: "New York",
                        main: {
                            temp: Math.floor(Math.random() * 25) + 10,
                            humidity: Math.floor(Math.random() * 40) + 40,
                            pressure: Math.floor(Math.random() * 50) + 1000,
                            feels_like: Math.floor(Math.random() * 25) + 8
                        },
                        weather: [{
                            main: ["Clear", "Clouds", "Rain", "Snow"][Math.floor(Math.random() * 4)],
                            description: ["clear sky", "few clouds", "light rain", "snow"][Math.floor(Math.random() * 4)]
                        }],
                        wind: {
                            speed: Math.floor(Math.random() * 15) + 5
                        },
                        visibility: Math.floor(Math.random() * 5000) + 5000
                    };
                } else {
                    // Real API call (requires API key)
                    const response = await fetch(`${APIs.weather.url}?q=London&appid=YOUR_API_KEY&units=metric`);
                    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                    weatherData = await response.json();
                }

                weatherCard.innerHTML = `
                    <h3>🌤️ Weather in ${weatherData.name}</h3>
                    <div class="weather-display">
                        <div class="temp-display">${weatherData.main.temp}°C</div>
                        <p style="font-size: 1.2rem; color: var(--light-gray); margin-bottom: 1rem;">
                            ${weatherData.weather[0].description}
                        </p>
                        <div class="weather-details">
                            <div class="weather-detail">
                                <strong>Feels Like</strong>
                                ${weatherData.main.feels_like}°C
                            </div>
                            <div class="weather-detail">
                                <strong>Humidity</strong>
                                ${weatherData.main.humidity}%
                            </div>
                            <div class="weather-detail">
                                <strong>Pressure</strong>
                                ${weatherData.main.pressure} hPa
                            </div>
                            <div class="weather-detail">
                                <strong>Wind Speed</strong>
                                ${weatherData.wind.speed} m/s
                            </div>
                            <div class="weather-detail">
                                <strong>Visibility</strong>
                                ${(weatherData.visibility / 1000).toFixed(1)} km
                            </div>
                            <div class="weather-detail">
                                <strong>Condition</strong>
                                ${weatherData.weather[0].main}
                            </div>
                        </div>
                    </div>
                    ${APIs.weather.mock ? '<p style="text-align: center; color: var(--light-gray); font-size: 0.9rem; margin-top: 1rem;">📡 Using simulated data for demo</p>' : ''}
                `;

            } catch (error) {
                weatherCard.innerHTML = `
                    <h3>🌤️ Weather Information</h3>
                    ${showError('Failed to load weather data. Please try again later.')}
                    <p style="text-align: center; color: var(--light-gray); margin-top: 1rem;">
                        Error: ${error.message}
                    </p>
                `;
            }
        }

        async function fetchJokeData() {
            const jokeCard = document.createElement('div');
            jokeCard.className = 'data-card';
            jokeCard.innerHTML = `
                <h3>😄 Programming Joke</h3>
                ${showLoading('Fetching a funny joke...')}
            `;
            dataContainer.appendChild(jokeCard);

            try {
                const response = await fetch(APIs.joke.url);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const jokeData = await response.json();
                
                let jokeText;
                if (jokeData.type === 'single') {
                    jokeText = jokeData.joke;
                } else {
                    jokeText = `${jokeData.setup} ${jokeData.delivery}`;
                }

                jokeCard.innerHTML = `
                    <h3>😄 Programming Joke</h3>
                    <div class="joke-display">
                        <div class="joke-text">${jokeText}</div>
                    </div>
                    ${showSuccess('Joke loaded successfully!')}
                `;

            } catch (error) {
                // Fallback jokes if API fails
                const fallbackJokes = [
                    "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
                    "How many programmers does it take to change a light bulb? None, that's a hardware problem! 💡",
                    "Why don't programmers like nature? It has too many bugs! 🌿",
                    "What's a programmer's favorite hangout place? Foo Bar! 🍺",
                    "Why did the programmer quit his job? He didn't get arrays! 📊",
                    "What do you call a programmer from Finland? Nerdic! 🇫🇮",
                    "Why do Java developers wear glasses? Because they don't C#! 👓"
                ];
                
                const randomJoke = fallbackJokes[Math.floor(Math.random() * fallbackJokes.length)];
                
                jokeCard.innerHTML = `
                    <h3>😄 Programming Joke</h3>
                    <div class="joke-display">
                        <div class="joke-text">${randomJoke}</div>
                    </div>
                    <div class="error-message">
                        ⚠️ API unavailable - showing cached joke. Error: ${error.message}
                    </div>
                `;
            }
        }

        async function fetchQuoteData() {
            const quoteCard = document.createElement('div');
            quoteCard.className = 'data-card';
            quoteCard.innerHTML = `
                <h3>💭 Inspirational Quote</h3>
                ${showLoading('Fetching inspiring quote...')}
            `;
            dataContainer.appendChild(quoteCard);

            try {
                const response = await fetch(APIs.quote.url);
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const quoteData = await response.json();

                quoteCard.innerHTML = `
                    <h3>💭 Inspirational Quote</h3>
                    <div class="quote-display">
                        <div class="quote-text">"${quoteData.content}"</div>
                        <div class="quote-author">— ${quoteData.author}</div>
                    </div>
                    ${showSuccess('Quote loaded successfully!')}
                `;

            } catch (error) {
                // Fallback quotes if API fails
                const fallbackQuotes = [
                    { content: "The best way to predict the future is to create it.", author: "Peter Drucker" },
                    { content: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
                    { content: "Technology is best when it brings people together.", author: "Matt Mullenweg" },
                    { content: "The advance of technology is based on making it fit in so that you don't really even notice it.", author: "Bill Gates" },
                    { content: "Any sufficiently advanced technology is indistinguishable from magic.", author: "Arthur C. Clarke" },
                    { content: "The web does not just connect machines, it connects people.", author: "Tim Berners-Lee" }
                ];
                
                const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
                
                quoteCard.innerHTML = `
                    <h3>💭 Inspirational Quote</h3>
                    <div class="quote-display">
                        <div class="quote-text">"${randomQuote.content}"</div>
                        <div class="quote-author">— ${randomQuote.author}</div>
                    </div>
                    <div class="error-message">
                        ⚠️ API unavailable - showing cached quote. Error: ${error.message}
                    </div>
                `;
            }
        }

        function clearAllData() {
            const dataCards = dataContainer.querySelectorAll('.data-card');
            
            if (dataCards.length === 0) {
                const tempMessage = document.createElement('div');
                tempMessage.className = 'error-message';
                tempMessage.textContent = 'No data to clear!';
                dataContainer.appendChild(tempMessage);
                
                setTimeout(() => {
                    tempMessage.remove();
                }, 3000);
                return;
            }

            // Animate removal
            dataCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.animation = 'fadeOut 0.3s ease-out forwards';
                    setTimeout(() => card.remove(), 300);
                }, index * 100);
            });

            setTimeout(() => {
                dataContainer.innerHTML = `
                    <div style="text-align: center; color: var(--light-gray); padding: 3rem;">
                        <p>✨ All data cleared! Click the buttons above to fetch fresh data.</p>
                    </div>
                `;
            }, (dataCards.length * 100) + 300);
        }

        // API event listeners
        loadWeatherBtn.addEventListener('click', () => {
            loadWeatherBtn.disabled = true;
            loadWeatherBtn.textContent = '🔄 Loading...';
            
            fetchWeatherData().finally(() => {
                loadWeatherBtn.disabled = false;
                loadWeatherBtn.textContent = '🌤️ Get Weather';
            });
        });

        loadJokeBtn.addEventListener('click', () => {
            loadJokeBtn.disabled = true;
            loadJokeBtn.textContent = '🔄 Loading...';
            
            fetchJokeData().finally(() => {
                loadJokeBtn.disabled = false;
                loadJokeBtn.textContent = '😄 Get Joke';
            });
        });

        loadQuoteBtn.addEventListener('click', () => {
            loadQuoteBtn.disabled = true;
            loadQuoteBtn.textContent = '🔄 Loading...';
            
            fetchQuoteData().finally(() => {
                loadQuoteBtn.disabled = false;
                loadQuoteBtn.textContent = '💭 Get Quote';
            });
        });

        clearDataBtn.addEventListener('click', clearAllData);

        // ==================== RESPONSIVE MEDIA QUERIES - OBJECTIVE 1 ====================
        
        function handleResponsiveChanges() {
            const width = window.innerWidth;
            
            // Adjust quiz button layout for very small screens
            if (width < 480) {
                document.querySelectorAll('.quiz-btn').forEach(btn => {
                    btn.style.fontSize = '0.9rem';
                    btn.style.padding = '0.7rem 1.5rem';
                });
            } else {
                document.querySelectorAll('.quiz-btn').forEach(btn => {
                    btn.style.fontSize = '1rem';
                    btn.style.padding = '0.8rem 2rem';
                });
            }
            
            // Adjust API button layout
            const apiControls = document.querySelector('.api-controls');
            if (width < 600) {
                apiControls.style.flexDirection = 'column';
                apiControls.style.alignItems = 'center';
            } else {
                apiControls.style.flexDirection = 'row';
                apiControls.style.alignItems = 'flex-start';
            }
        }

        // Handle window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(handleResponsiveChanges, 250);
        });

        // ==================== ACCESSIBILITY ENHANCEMENTS ====================
        
        // Keyboard navigation for quiz
        document.addEventListener('keydown', (e) => {
            if (quizContent.style.display !== 'none') {
                switch(e.key) {
                    case 'ArrowLeft':
                        if (!prevBtn.disabled) {
                            e.preventDefault();
                            goToPreviousQuestion();
                        }
                        break;
                    case 'ArrowRight':
                        if (!nextBtn.disabled) {
                            e.preventDefault();
                            goToNextQuestion();
                        }
                        break;
                    case '1':
                    case '2':
                    case '3':
                    case '4':
                        e.preventDefault();
                        const optionIndex = parseInt(e.key) - 1;
                        const options = optionsContainer.querySelectorAll('.option');
                        if (options[optionIndex]) {
                            options[optionIndex].click();
                        }
                        break;
                }
            }
        });

        // Add focus management
        function manageFocus(element) {
            if (element && typeof element.focus === 'function') {
                element.focus();
            }
        }

        // ==================== PERFORMANCE OPTIMIZATIONS ====================
        
        // Add CSS animation for fade out
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeOut {
                from { opacity: 1; transform: translateY(0); }
                to { opacity: 0; transform: translateY(-20px); }
            }
            
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .fade-in {
                animation: fadeIn 0.5s ease-out forwards;
            }
        `;
        document.head.appendChild(style);

        // ==================== ERROR HANDLING & LOGGING ====================
        
        window.addEventListener('error', (e) => {
            console.error('Global error caught:', e.error);
        });

        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
        });

        // ==================== INITIALIZATION ====================
        
        document.addEventListener('DOMContentLoaded', () => {
            console.log('🚀 Advanced Web Development Task 3 initialized!');
            console.log('📱 Responsive design active');
            console.log('🧠 Interactive quiz loaded');
            console.log('🌐 API integration ready');
            
            // Initial responsive check
            handleResponsiveChanges();
            
            // Add fade-in animation to content cards
            setTimeout(() => {
                document.querySelectorAll('.content-card').forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('fade-in');
                    }, index * 200);
                });
            }, 100);
        });