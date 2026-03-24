// Loading Screen with Messages, Countdown, and GIF
const loadingMessages = [
    "Analyzing Aryabhatta's theory...",
    "Applying Ashish Sir's theory of exception handling...",
    "Travelling through black hole...",
    "Implementing theory of relativity...",
    "Consulting with Schrödinger's cat...",
    "Reversing entropy...",
    "Dividing by zero..."
];

let currentMessageIndex = 0;
let loadingProgress = 0;
const loadingText = document.getElementById('loading-text');
const loadingProgressFill = document.getElementById('loading-progress-fill');
const loadingPercentage = document.getElementById('loading-percentage');
const loadingLogo = document.getElementById('loading-logo');
const loadingSpinner = document.getElementById('loading-spinner');
const loadingMessagesDiv = document.getElementById('loading-messages');
const loadingProgressDiv = document.getElementById('loading-progress');
const countdownContainer = document.getElementById('countdown-container');
const countdownNumber = document.getElementById('countdown-number');
const videoContainer = document.getElementById('video-container');
const loadingScreen = document.getElementById('loading-screen');
const mainContent = document.getElementById('main-content');

// Update loading message
const messageInterval = setInterval(() => {
    currentMessageIndex = (currentMessageIndex + 1) % loadingMessages.length;
    loadingText.textContent = loadingMessages[currentMessageIndex];
}, 1500);

// Update progress bar
const progressInterval = setInterval(() => {
    loadingProgress += Math.random() * 12;
    if (loadingProgress > 100) loadingProgress = 100;
    loadingProgressFill.style.width = loadingProgress + '%';
    loadingPercentage.textContent = Math.floor(loadingProgress) + '%';
}, 300);

// After 10 seconds, start countdown
setTimeout(() => {
    clearInterval(messageInterval);
    clearInterval(progressInterval);
    
    loadingLogo.style.display = 'none';
    loadingSpinner.style.display = 'none';
    loadingMessagesDiv.style.display = 'none';
    loadingProgressDiv.style.display = 'none';
    countdownContainer.style.display = 'flex';
    
    let countdown = 1;
    countdownNumber.textContent = countdown;
    
    const countdownInterval = setInterval(() => {
        countdown++;
        if (countdown <= 5) {
            countdownNumber.textContent = countdown;
            countdownNumber.style.animation = 'none';
            setTimeout(() => {
                countdownNumber.style.animation = 'scaleUp 1s ease-in-out';
            }, 10);
        } else {
            clearInterval(countdownInterval);
            countdownContainer.style.display = 'none';
            videoContainer.style.display = 'block';
            
            // Show GIF for 3 seconds then show main content
            setTimeout(() => {
                loadingScreen.classList.add('fade-out');
                mainContent.classList.add('show');
            }, 3000);
        }
    }, 1000);
}, 10000);

// Show main content after GIF (no video end event needed)

// Avoiding Button
const avoidBtn = document.getElementById('avoid-btn');
let isAvoiding = false;

avoidBtn.addEventListener('mousemove', (e) => {
    if (isAvoiding) return;
    const rect = avoidBtn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
    
    if (distance < 100) {
        const maxX = window.innerWidth - rect.width - 40;
        const maxY = window.innerHeight - rect.height - 40;
        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;
        avoidBtn.style.position = 'fixed';
        avoidBtn.style.left = newX + 'px';
        avoidBtn.style.top = newY + 'px';
    }
});

avoidBtn.addEventListener('click', () => {
    isAvoiding = true;
    alert('That was a mistake.');
    setTimeout(() => {
        avoidBtn.style.position = 'relative';
        avoidBtn.style.left = '0';
        avoidBtn.style.top = '0';
        isAvoiding = false;
    }, 100);
});

// Report Generator
const generateBtn = document.getElementById('generate-report');
const progressContainer = document.getElementById('progress-container');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
let reportInterval;

generateBtn.addEventListener('click', () => {
    progressContainer.style.display = 'block';
    let progress = 0;
    const messages = ['Analyzing...', 'Still analyzing...', 'Almost there...', 'Just a moment...'];
    let msgIndex = 0;
    
    clearInterval(reportInterval);
    reportInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 99) {
            progress = 5;
            msgIndex = (msgIndex + 1) % messages.length;
        }
        progressFill.style.width = progress + '%';
        progressText.textContent = messages[msgIndex];
    }, 800);
});

// Contact Form
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formMessage.textContent = 'Thank you. Your information has been ignored successfully.';
    formMessage.style.display = 'block';
    contactForm.reset();
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById('dark-mode-toggle');
const darkModeStatus = document.getElementById('dark-mode-status');

darkModeToggle.addEventListener('change', () => {
    if (darkModeToggle.checked) {
        darkModeStatus.textContent = 'Dark Mode Enabled';
    } else {
        darkModeStatus.textContent = 'Enable Dark Mode';
    }
});

// Random Stats
const stats = {
    confusion: document.getElementById('confusion-index'),
    productivity: document.getElementById('productivity-lost'),
    buttons: document.getElementById('buttons-avoided'),
    crises: document.getElementById('existential-crises')
};

setInterval(() => {
    stats.confusion.textContent = Math.floor(Math.random() * 1000);
    stats.productivity.textContent = Math.floor(Math.random() * 50000).toLocaleString();
    stats.buttons.textContent = Math.floor(Math.random() * 5000).toLocaleString();
    stats.crises.textContent = Math.floor(Math.random() * 100);
}, 2000);

// IQ Slider
const iqSlider = document.getElementById('iq-slider');
const iqDisplay = document.getElementById('iq-display');

iqSlider.addEventListener('input', () => {
    iqDisplay.textContent = 'Current IQ: Banana';
});

// Cryptocurrency
const cryptoPrice = document.getElementById('crypto-price');
const priceChange = document.getElementById('price-change');
const buyCrypto = document.getElementById('buy-crypto');

setInterval(() => {
    const price = (Math.random() * 0.001).toFixed(5);
    const change = (Math.random() * 10 - 5).toFixed(2);
    cryptoPrice.textContent = '$' + price;
    priceChange.textContent = (change > 0 ? '+' : '') + change + '%';
    priceChange.style.color = change > 0 ? '#34c759' : '#ff3b30';
}, 3000);

buyCrypto.addEventListener('click', () => {
    alert('Transaction failed successfully.');
});

// Poll
const pollBtns = document.querySelectorAll('.poll-btn');
const pollResult = document.getElementById('poll-result');

pollBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        pollResult.textContent = '100% - Why am I here?';
        pollResult.style.display = 'block';
    });
});

// Reverse Scroll
const reverseScrollBtn = document.getElementById('reverse-scroll');
const scrollMode = document.getElementById('scroll-mode');
let isReversed = false;

reverseScrollBtn.addEventListener('click', () => {
    isReversed = !isReversed;
    if (isReversed) {
        document.body.classList.add('reverse-scroll');
        scrollMode.textContent = 'Reversed';
    } else {
        document.body.classList.remove('reverse-scroll');
        scrollMode.textContent = 'Normal';
    }
});

// Freeze Button
const freezeBtn = document.getElementById('freeze-btn');
const freezeOverlay = document.getElementById('freeze-overlay');
const freezeMessage = document.getElementById('freeze-message');

freezeBtn.addEventListener('click', () => {
    freezeOverlay.style.display = 'flex';
    setTimeout(() => {
        freezeOverlay.style.display = 'none';
        freezeMessage.textContent = 'Optimized Successfully.';
        freezeMessage.style.display = 'block';
        setTimeout(() => {
            freezeMessage.style.display = 'none';
        }, 3000);
    }, 4000);
});

// Logout Button
const logoutBtn = document.getElementById('logout-btn');

logoutBtn.addEventListener('click', () => {
    alert('You are now more logged in than before.');
});

// Notification Popup
const notification = document.getElementById('notification');
const notificationBtn = document.getElementById('notification-btn');

setInterval(() => {
    notification.classList.add('show');
}, 25000);

notificationBtn.addEventListener('click', () => {
    notification.classList.remove('show');
    alert('Never mind.');
});

// Chaos Mode (Ctrl + Alt + U)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.altKey && e.key === 'u') {
        e.preventDefault();
        document.body.classList.add('shake');
        
        // Random font sizes
        const elements = document.querySelectorAll('h1, h2, h3, p, button');
        elements.forEach(el => {
            el.style.fontSize = (Math.random() * 30 + 10) + 'px';
        });
        
        // Move buttons randomly
        const buttons = document.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.style.position = 'relative';
            btn.style.left = (Math.random() * 100 - 50) + 'px';
            btn.style.top = (Math.random() * 100 - 50) + 'px';
        });
        
        // Play error sound (beep)
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
        oscillator.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.2);
        
        // Reset after 5 seconds
        setTimeout(() => {
            document.body.classList.remove('shake');
            elements.forEach(el => {
                el.style.fontSize = '';
            });
            buttons.forEach(btn => {
                btn.style.position = '';
                btn.style.left = '';
                btn.style.top = '';
            });
        }, 5000);
    }
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});