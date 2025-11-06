// Game symbols for different difficulties
const easySymbols = ['🎃', '🌟', '🍇', '🍓', '🍋', '🍉', '🍑', '🥝'];
const mediumSymbols = ['🎃', '🌟', '🍇', '🍓', '🍋', '🍉', '🍑', '🥝'];
const hardSymbols = ['🎃', '🌟', '🍇', '🍓', '🍋', '🍉', '🍑', '🥝', '🍒', '🍌', '🥥', '🍍'];

// Game state variables
let cards = [];
let firstCard = null, secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
let totalPairs = 0;
let timerInterval = null;
let seconds = 0;
let isPaused = false;
let hintsRemaining = 3;
let currentDifficulty = 'medium';

// Initialize the game
function initGame() {
    // Clear previous game
    const gameBoard = document.getElementById('game-board');
    gameBoard.innerHTML = '';
    
    // Get difficulty
    currentDifficulty = document.getElementById('difficulty').value;
    let symbols;
    
    // Set symbols and board layout based on difficulty
    switch(currentDifficulty) {
        case 'easy':
            symbols = easySymbols;
            gameBoard.classList.remove('hard');
            break;
        case 'medium':
            symbols = mediumSymbols;
            gameBoard.classList.remove('hard');
            break;
        case 'hard':
            symbols = hardSymbols;
            gameBoard.classList.add('hard');
            break;
    }
    
    // Create pairs of cards
    cards = [...symbols, ...symbols];
    totalPairs = symbols.length;
    
    // Shuffle the cards
    shuffleArray(cards);
    
    // Create and add each card to the game board
    cards.forEach(symbol => {
        const cardElement = createCard(symbol);
        gameBoard.appendChild(cardElement);
    });
    
    // Reset game state
    resetGameState();
    
    // Start timer
    startTimer();
    
    // Load best time
    loadBestTime();
}

// Create a card element
function createCard(symbol) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.symbol = symbol;
    card.addEventListener('click', () => flipCard(card));
    return card;
}

// Flip a card
function flipCard(card) {
    // Prevent flipping if conditions aren't met
    if (lockBoard || card === firstCard || isPaused) return;
    if (card.classList.contains('matched') || card.classList.contains('flipped')) return;
    
    // Flip the card
    card.classList.add('flipped');
    card.textContent = card.dataset.symbol;
    
    // Check if this is first or second card
    if (!firstCard) {
        firstCard = card;
    } else {
        secondCard = card;
        moves++;
        updateMoves();
        checkForMatch();
    }
}

// Check if cards match
function checkForMatch() {
    const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;
    
    if (isMatch) {
        disableCards();
        matches++;
        updateMatches();
        checkWin();
    } else {
        unflipCards();
    }
}

// Disable matched cards
function disableCards() {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    resetBoard();
}

// Unflip non-matching cards
function unflipCards() {
    lockBoard = true;
    
    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        firstCard.textContent = '';
        secondCard.textContent = '';
        resetBoard();
    }, 1000);
}

// Reset board state
function resetBoard() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
}

// Reset entire game state
function resetGameState() {
    moves = 0;
    matches = 0;
    seconds = 0;
    isPaused = false;
    hintsRemaining = 3;
    updateMoves();
    updateMatches();
    updateTimer();
    updateHints();
    updatePauseButton();
    closeWinModal();
}

// Timer functions
function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => {
        if (!isPaused) {
            seconds++;
            updateTimer();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimer() {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    document.getElementById('timer').textContent = 
        `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// Update UI functions
function updateMoves() {
    document.getElementById('moves').textContent = moves;
}

function updateMatches() {
    document.getElementById('matches').textContent = `${matches}/${totalPairs}`;
}

function updateHints() {
    document.getElementById('hint-count').textContent = hintsRemaining;
    const hintBtn = document.getElementById('hint-btn');
    if (hintsRemaining <= 0) {
        hintBtn.disabled = true;
    } else {
        hintBtn.disabled = false;
    }
}

// Pause functionality
function togglePause() {
    isPaused = !isPaused;
    updatePauseButton();
    
    const gameBoard = document.getElementById('game-board');
    if (isPaused) {
        gameBoard.style.filter = 'blur(10px)';
        gameBoard.style.pointerEvents = 'none';
    } else {
        gameBoard.style.filter = 'none';
        gameBoard.style.pointerEvents = 'auto';
    }
}

function updatePauseButton() {
    const pauseBtn = document.getElementById('pause-btn');
    const icon = pauseBtn.querySelector('.btn-icon');
    if (isPaused) {
        icon.textContent = '▶️';
        pauseBtn.childNodes[2].textContent = 'Resume';
    } else {
        icon.textContent = '⏸️';
        pauseBtn.childNodes[2].textContent = 'Pause';
    }
}

// Hint functionality
function giveHint() {
    if (hintsRemaining <= 0 || isPaused) return;
    
    // Find all unmatched cards
    const allCards = Array.from(document.querySelectorAll('.card:not(.matched)'));
    
    if (allCards.length < 2) return;
    
    // Find a matching pair
    const symbols = {};
    allCards.forEach(card => {
        const symbol = card.dataset.symbol;
        if (!symbols[symbol]) {
            symbols[symbol] = [];
        }
        symbols[symbol].push(card);
    });
    
    // Find first pair and flash them
    for (let symbol in symbols) {
        if (symbols[symbol].length >= 2) {
            symbols[symbol][0].classList.add('hint-flash');
            symbols[symbol][1].classList.add('hint-flash');
            
            setTimeout(() => {
                symbols[symbol][0].classList.remove('hint-flash');
                symbols[symbol][1].classList.remove('hint-flash');
            }, 1000);
            
            break;
        }
    }
    
    hintsRemaining--;
    updateHints();
}

// Check for win condition
function checkWin() {
    if (matches === totalPairs) {
        stopTimer();
        setTimeout(() => {
            showWinModal();
            saveBestTime();
        }, 500);
    }
}

// Win modal functions
function showWinModal() {
    const modal = document.getElementById('win-modal');
    modal.classList.add('show');
    
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const timeStr = `${minutes}:${secs.toString().padStart(2, '0')}`;
    
    document.getElementById('final-time').textContent = timeStr;
    document.getElementById('final-moves').textContent = moves;
    document.getElementById('rating').textContent = getRating();
}

function closeWinModal() {
    const modal = document.getElementById('win-modal');
    modal.classList.remove('show');
}

// Calculate rating based on moves and time
function getRating() {
    const efficiency = (totalPairs * 2) / moves; // Perfect = 1.0
    const timePerPair = seconds / totalPairs;
    
    let stars = 0;
    
    if (efficiency >= 0.9 && timePerPair <= 3) stars = 5;
    else if (efficiency >= 0.8 && timePerPair <= 5) stars = 4;
    else if (efficiency >= 0.7 && timePerPair <= 7) stars = 3;
    else if (efficiency >= 0.6 && timePerPair <= 10) stars = 2;
    else stars = 1;
    
    return '⭐'.repeat(stars);
}

// Best time management
function saveBestTime() {
    const key = `bestTime_${currentDifficulty}`;
    const currentBest = localStorage.getItem(key);
    
    if (!currentBest || seconds < parseInt(currentBest)) {
        localStorage.setItem(key, seconds);
        loadBestTime();
    }
}

function loadBestTime() {
    const key = `bestTime_${currentDifficulty}`;
    const bestTime = localStorage.getItem(key);
    
    if (bestTime) {
        const minutes = Math.floor(bestTime / 60);
        const secs = bestTime % 60;
        document.getElementById('best-time').textContent = 
            `${minutes}:${secs.toString().padStart(2, '0')}`;
    } else {
        document.getElementById('best-time').textContent = '--';
    }
}

// Shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Event listeners
document.getElementById('restart-btn').addEventListener('click', initGame);
document.getElementById('pause-btn').addEventListener('click', togglePause);
document.getElementById('hint-btn').addEventListener('click', giveHint);
document.getElementById('play-again-btn').addEventListener('click', () => {
    closeWinModal();
    initGame();
});
document.getElementById('difficulty').addEventListener('change', initGame);

// Initialize game on load
initGame();