// ===== GLOBAL VARIABLES =====
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let currentCategory = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let timerInterval = null;
let timeLeft = 30;
let quizScore = null;


// Quiz Database
const quizDatabase = {
    education: [
        { question: "Which is the largest planet in our solar system?", options: ["Earth", "Mars", "Jupitor", "Saturn"], correct: 2 },
        { question: "Who was the first US president?", options: ["Adams", "Jefferson", "Washington", "Lincoln"], correct: 2 },
        { question: "Which country built the Great Wall?", options: ["India", "China", "Japan", "Korea"], correct: 1 },
        { question: "What is the chemical symbol of Gold?", options: ["Ag", "Au", "Gd", "Go"], correct: 1 },
        { question: "In which year did World War II end?", options: ["1940", "1950", "1945", "1939"], correct: 2 },
        { question: "What is the process by which plants make food?", options: ["Respiration", "Digestion", "Photosynthesis", "Transpiration"], correct: 2 },
        { question: "Who was the first man to walk on the Moon?", options: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "Michael Collins"], correct: 1 },
        { question: "Which element has the atomic number 1?", options: ["Helium", "Oxygen", "Hydrogen", "Carbon"], correct: 2 },
        { question: "What is the longest river in the world?", options: ["Amazon", "Nile", "Mississippi", "Yangtze"], correct: 1 },
        { question: "What part of the cell contains genetic material?", options: ["Cytoplasm", "Nucleus", "Cell membrane", "Ribosome"], correct: 1 }
    ],
    fun: [
        { question: "Which movie features a character named 'Simba'?", options: ["Finding Nemo", "The Lion King", "Aladdin", "Frozen"], correct: 1 },
        { question: "What would you do if you found a wallet on the road?", options: ["Keep it", "Ignore it", "Find the owner", "Give it to a friend"], correct: 2 },
        { question: "In which year was the first iPhone released?", options: ["2005", "2006", "2007", "2008"], correct: 2 },
        { question: "If it takes 5 machines 5 minutes to make 5 items, how long for 100 machines to make 100 items?", options: ["5 minutes", "100 minutes", "20 minutes", "10 minutes"], correct: 0 },
        { question: "What is the most important thing in friendship?", options: ["Money", "Trust", "Fun", "Time"], correct: 1 },
        { question: "What comes once in a minute, twice in a moment, but never in a thousand years'?", options: ["The letter M", "Time", "Second", "Clock"], correct: 0 },
        { question: "Who wrote the Harry Potter series?", options: ["J.R.R. Tolkien", "J.K. Rowling", "Stephen King", "George R.R. Martin"], correct: 1 },
        { question: "What has a head, a tail, but no body?", options: ["Snake", "Coin", "Comet", "Fish"], correct: 1 },
        { question: "What do bees make?", options: ["Milk", "Honey", "Water", "Juice"], correct: 1 },
        { question: "Which is the fastest land animal ?", options: ["Lion", "Tiger", "Cheetah", "Horse"], correct: 2 }
    ],
    iqtest: [
        { question: "Which number should come next? 3, 6, 9, 12, ?", options: ["13", "14", "15", "16"], correct: 2 },
        { question: "If all Bloops are Goops and all Goops are Loots, are all Bloops definitely Loots?", options: ["Yes", "No", "Maybe", "Not sure"], correct: 0 },
        { question: "Which word is the odd one out? Apple, Banana, Carrot, Date", options: ["Apple", "Carrot", "Banana", "Date"], correct: 1 },
        { question: "Complete the analogy: Book is to Reading as Fork is to...", options: ["Eating", "Cooking", "Cutting", "Serving"], correct: 0 },
        { question: "If you rearrange the letters 'CIFAIPC' you would have the name of a(n):", options: ["City", "Animal", "Ocean", "Country"], correct: 2 },
        { question: "Which number is missing? 2, 4, 8, 16, ?", options: ["24", "30", "32", "36"], correct: 2 },
        { question: "If yesterday was tomorrow, today would be Friday. What day is today?", options: ["Sunday", "Wednesday", "Friday", "Saturday"], correct: 0 },
        { question: "Which shape does not belong? Square, Circle, Triangle, Cube", options: ["Square", "Circle", "Triangle", "Cube"], correct: 3 },
        { question: "What comes next in the pattern? 1, 1, 2, 3, 5, 8, ?", options: ["11", "12", "13", "14"], correct: 2 },
        { question: "If a pizza is cut into 8 slices and you eat 3, what fraction is left?", options: ["3/8", "5/8", "3/5", "5/3"], correct: 1 }
    ],
    tech: [
        { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Markup Language", "Hyper Transfer Markup", "Home Tool Markup"], correct: 0 },
        { question: "Which company developed JavaScript?", options: ["Microsoft", "Netscape", "Google", "Apple"], correct: 1 },
        { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"], correct: 0 },
        { question: "Which language is primarily used for Android development?", options: ["Swift", "Kotlin", "Python", "C#"], correct: 1 },
        { question: "What is the purpose of a firewall?", options: ["Speed up internet", "Block unauthorized access", "Store data", "Process graphics"], correct: 1 },
        { question: "What does 'HTTP' stand for?", options: ["Hyper Text Transfer Protocol", "High Tech Transfer Program", "Hyper Transfer Text Process", "Home Tool Transfer Path"], correct: 0 },
        { question: "Which company created React?", options: ["Google", "Facebook", "Microsoft", "Amazon"], correct: 1 },
        { question: "What is the latest version of HTML?", options: ["HTML4", "XHTML", "HTML5", "HTML6"], correct: 2 },
        { question: "What does 'SQL' stand for?", options: ["Structured Query Language", "Simple Query Language", "System Query Logic", "Standard Question Language"], correct: 0 },
        { question: "Which of these is not a programming language?", options: ["Python", "Java", "HTML", "C++"], correct: 2 }
    ]
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Load theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.className = savedTheme === 'dark' ? 'dark-mode' : 'light-mode';
    
    // Initialize components based on current page
    initNavbar();
    initThemeToggle();
    
    // Page-specific initialization
    const path = window.location.pathname;
    
    if (path.includes('quiz.html')) {
        initQuizPage();
    } else if (path.includes('leaderboard.html')) {
        initLeaderboardPage();
    } else if (path.includes('login.html')) {
        initLoginPage();
    } else {
        initHomePage();
    }
});

// ===== NAVBAR FUNCTIONS =====
function initNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navMenu && navMenu.classList.contains('active') && 
            !navMenu.contains(event.target) && 
            !hamburger.contains(event.target)) {
            navMenu.classList.remove('active');
        }
    });
}

// ===== THEME TOGGLE =====
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const moonIcon = themeToggle.querySelector('.fa-moon');
    const sunIcon = themeToggle.querySelector('.fa-sun');
    
    // Set initial icons
    if (document.body.classList.contains('dark-mode')) {
        moonIcon.style.display = 'inline-block';
        sunIcon.style.display = 'none';
    } else {
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'inline-block';
    }
    
    themeToggle.addEventListener('click', function() {
        if (document.body.classList.contains('dark-mode')) {
            document.body.className = 'light-mode';
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'inline-block';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.className = 'dark-mode';
            moonIcon.style.display = 'inline-block';
            sunIcon.style.display = 'none';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// ===== HOME PAGE =====
function initHomePage() {
    const startBtn = document.getElementById('startNowBtn');
    if (startBtn) {
        startBtn.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Check if user is logged in and update nav
    updateNavForUser();
}

// ===== QUIZ PAGE =====
function initQuizPage() {
    // Get category from URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'education';
    
    // Load questions
    currentQuestions = quizDatabase[category] || quizDatabase.education;
    currentCategory = category;
    currentQuestionIndex = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    
    // Update UI
    document.getElementById('categoryBadge').textContent = category.charAt(0).toUpperCase() + category.slice(1);
    document.getElementById('questionCounter').textContent = `1/${currentQuestions.length}`;
    document.getElementById('progressFill').style.width = `${(1/currentQuestions.length) * 100}%`;
    
    // Load first question
    loadQuestion();
    
    // Start timer
    startTimer();
    
    // Add event listeners
    document.getElementById('prevBtn').addEventListener('click', previousQuestion);
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
}

function loadQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    const optionsContainer = document.getElementById('optionsContainer');
    
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('questionCounter').textContent = `${currentQuestionIndex + 1}/${currentQuestions.length}`;
    document.getElementById('progressFill').style.width = `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;
    
    // Generate options
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}.</span>
            <span class="option-text">${option}</span>
        `;
        
        // Check if already answered
        const answer = userAnswers[currentQuestionIndex];
        if (answer !== null) {
            button.disabled = true;
            if (index === question.correct) {
                button.classList.add('correct');
            } else if (index === answer.selected) {
                button.classList.add('wrong');
            }
        }
        
        button.addEventListener('click', () => selectOption(index, button));
        optionsContainer.appendChild(button);
    });
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    
    // Reset timer for new question
    if (userAnswers[currentQuestionIndex] === null) {
        resetTimer();
    }
}

function selectOption(optionIndex, button) {
    if (userAnswers[currentQuestionIndex] !== null) return;
    
    const question = currentQuestions[currentQuestionIndex];
    const isCorrect = optionIndex === question.correct;
    
    // Save answer
    userAnswers[currentQuestionIndex] = {
        selected: optionIndex,
        correct: isCorrect
    };
    
    // Play sound
    playSound(isCorrect ? 'correct' : 'wrong');
    
    // Update UI
    const allOptions = document.querySelectorAll('.option-btn');
    allOptions.forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === optionIndex && !isCorrect) {
            btn.classList.add('wrong');
        }
    });
    
    // Stop timer
    clearInterval(timerInterval);
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
        if (userAnswers[currentQuestionIndex] === null) {
            startTimer();
        }
    }
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
        if (userAnswers[currentQuestionIndex] === null) {
            startTimer();
        }
    } else {
        // Finish quiz
        finishQuiz();
    }
}

function startTimer() {
    timeLeft = 30;
    updateTimerDisplay();
    
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // Auto-move to next question if not answered
            if (userAnswers[currentQuestionIndex] === null) {
                // Mark as wrong
                userAnswers[currentQuestionIndex] = {
                    selected: -1,
                    correct: false
                };
                playSound('wrong');
                loadQuestion();
                if (currentQuestionIndex < currentQuestions.length - 1) {
                    startTimer();
                }
            }
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    updateTimerDisplay();
    startTimer();
}

function updateTimerDisplay() {
    const timerElement = document.getElementById('timerDisplay');
    if (timerElement) {
        timerElement.textContent = `00:${timeLeft < 10 ? '0' + timeLeft : timeLeft}`;
        if (timeLeft < 10) {
            timerElement.classList.add('warning');
        } else {
            timerElement.classList.remove('warning');
        }
    }
}

function finishQuiz() {
    clearInterval(timerInterval);
    
    // Calculate score
    const correctAnswers = userAnswers.filter(a => a && a.correct).length;
    const score = Math.round((correctAnswers / currentQuestions.length) * 100);
    quizScore = score;
    
    // Save to leaderboard if user is logged in
    if (currentUser) {
        saveScoreToLeaderboard(currentUser.name, score);
    }
    
    // Redirect to leaderboard with score
    window.location.href = `leaderboard.html?score=${score}`;
}

// ===== LEADERBOARD PAGE =====
function initLeaderboardPage() {
    // Get score from URL
    const urlParams = new URLSearchParams(window.location.search);
    const score = urlParams.get('score');
    
    // Show save section if there's a score
    const saveSection = document.getElementById('scoreSaveSection');
    const scoreSpan = document.getElementById('currentScore');
    
    if (score && saveSection) {
        saveSection.style.display = 'block';
        scoreSpan.textContent = score;
        quizScore = score;
    }
    
    // Load leaderboard
    loadLeaderboard();
    
    // Add save button listener
    const saveBtn = document.getElementById('saveScoreBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', saveScore);
    }
}

function loadLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];
    const leaderboardList = document.getElementById('leaderboardList');
    
    if (leaderboard.length === 0) {
        leaderboardList.innerHTML = '<p class="no-scores">No scores yet. Be the first!</p>';
        return;
    }
    
    // Sort by score (highest first)
    leaderboard.sort((a, b) => b.score - a.score);
    
    let html = '';
    leaderboard.slice(0, 10).forEach((entry, index) => {
        let medalIcon = '';
        if (index === 0) medalIcon = '<i class="fas fa-trophy"></i>';
        else if (index === 1) medalIcon = '<i class="fas fa-medal"></i>';
        else if (index === 2) medalIcon = '<i class="fas fa-medal" style="color: #CD7F32;"></i>';
        
        html += `
            <div class="leaderboard-item">
                <div class="rank">
                    ${medalIcon}
                    <span class="rank-number">${index + 1}</span>
                </div>
                <div class="player-info">
                    <span class="player-name">${entry.name}</span>
                    <span class="player-date">${new Date(entry.date).toLocaleDateString()}</span>
                </div>
                <div class="player-score">
                    <span class="score-value">${entry.score}%</span>
                </div>
            </div>
        `;
    });
    
    leaderboardList.innerHTML = html;
}

function saveScore() {
    const playerName = document.getElementById('playerName').value.trim();
    if (!playerName || !quizScore) return;
    
    saveScoreToLeaderboard(playerName, parseInt(quizScore));
    
    // Hide save section
    document.getElementById('scoreSaveSection').style.display = 'none';
    
    // Reload leaderboard
    loadLeaderboard();
}

function saveScoreToLeaderboard(name, score) {
    const leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];
    
    leaderboard.push({
        name: name,
        score: score,
        date: new Date().toISOString()
    });
    
    // Sort and keep top 10
    leaderboard.sort((a, b) => b.score - a.score);
    localStorage.setItem('leaderboard', JSON.stringify(leaderboard.slice(0, 10)));
}

// ===== LOGIN PAGE =====
function initLoginPage() {
    const form = document.getElementById('loginForm');
    const toggleBtn = document.getElementById('toggleBtn');
    const submitBtn = document.getElementById('submitBtn');
    const formTitle = document.getElementById('formTitle');
    const formSubtitle = document.getElementById('formSubtitle');
    const toggleText = document.getElementById('toggleText');
    const nameField = document.getElementById('nameField');
    const confirmField = document.getElementById('confirmField');
    
    let isLogin = true;
    
    toggleBtn.addEventListener('click', function() {
        isLogin = !isLogin;
        
        if (isLogin) {
            formTitle.textContent = 'Welcome Back!';
            formSubtitle.textContent = 'Login to continue your journey';
            submitBtn.textContent = 'Login';
            toggleText.textContent = "Don't have an account?";
            toggleBtn.textContent = 'Sign Up';
            nameField.style.display = 'none';
            confirmField.style.display = 'none';
        } else {
            formTitle.textContent = 'Create Account';
            formSubtitle.textContent = 'Join QuizDesk today';
            submitBtn.textContent = 'Sign Up';
            toggleText.textContent = 'Already have an account?';
            toggleBtn.textContent = 'Login';
            nameField.style.display = 'block';
            confirmField.style.display = 'block';
        }
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('errorMessage');
        
        if (isLogin) {
            // Login
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                currentUser = { name: user.name, email: user.email };
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                window.location.href = 'index.html';
            } else {
                errorDiv.textContent = 'Invalid email or password';
            }
        } else {
            // Signup
            const name = document.getElementById('name').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (!name || !email || !password || !confirmPassword) {
                errorDiv.textContent = 'All fields are required';
                return;
            }
            
            if (password !== confirmPassword) {
                errorDiv.textContent = 'Passwords do not match';
                return;
            }
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            
            if (users.some(u => u.email === email)) {
                errorDiv.textContent = 'Email already exists';
                return;
            }
            
            const newUser = { name, email, password };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            currentUser = { name, email };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            window.location.href = 'index.html';
        }
    });
}

// ===== SOUND FUNCTIONS =====
function playSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'correct') {
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        } else {
            oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        }
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
        console.log('Audio not supported');
    }
}

// ===== HELPER FUNCTIONS =====
function updateNavForUser() {
    if (currentUser) {
        const loginLinks = document.querySelectorAll('a[href="login.html"]');
        loginLinks.forEach(link => {
            link.textContent = 'Logout';
            link.href = '#';
            link.addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });
        });
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    window.location.href = 'index.html';
}