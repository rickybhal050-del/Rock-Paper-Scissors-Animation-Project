let playerScore = 0;
let computerScore = 0;
const winningScore = 5;

const choiceButtons = document.querySelectorAll('.choice-btn');
const resetButton = document.querySelector('.reset-btn');
const playerScoreElement = document.getElementById('player-score');
const computerScoreElement = document.getElementById('computer-score');
const resultMessage = document.querySelector('.result-message');
const playAgainPrompt = document.querySelector('.play-again-prompt');
const choicesContainer = document.querySelector('.choices');
const battleArea = document.querySelector('.battle-area');
const fistContainer = document.querySelector('.fist-container');
const playerFistEmoji = document.querySelector('.player-fist .fist-emoji');
const computerFistEmoji = document.querySelector('.computer-fist .fist-emoji');
const gameOverModal = document.querySelector('.game-over-modal');
const winnerMessage = document.querySelector('.winner-message');
const playAgainButton = document.querySelector('.play-again-btn');

const choiceEmojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'draw';
    }

    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    }

    return 'lose';
}

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function updateScore(winner) {
    if (winner === 'win') {
        playerScore++;
        playerScoreElement.textContent = playerScore;
        playerScoreElement.classList.add('pulse');
        setTimeout(() => {
            playerScoreElement.classList.remove('pulse');
        }, 500);
    } else if (winner === 'lose') {
        computerScore++;
        computerScoreElement.textContent = computerScore;
        computerScoreElement.classList.add('pulse');
        setTimeout(() => {
            computerScoreElement.classList.remove('pulse');
        }, 500);
    }
}

function displayResult(result) {
    resultMessage.classList.remove('show', 'win', 'lose', 'draw');
    playAgainPrompt.classList.remove('show');
    
    setTimeout(() => {
        if (result === 'win') {
            resultMessage.textContent = 'You Win! 🎉';
            resultMessage.classList.add('show', 'win');
        } else if (result === 'lose') {
            resultMessage.textContent = 'You Lose! 😢';
            resultMessage.classList.add('show', 'lose');
        } else {
            resultMessage.textContent = "It's a Draw! 🤝";
            resultMessage.classList.add('show', 'draw');
        }
        
        setTimeout(() => {
            playAgainPrompt.classList.add('show');
        }, 500);
    }, 50);
}

function animateBattle(playerChoice, computerChoice, callback) {
    choicesContainer.classList.add('hidden');
    
    fistContainer.classList.add('active');
    
    playerFistEmoji.textContent = '✊';
    computerFistEmoji.textContent = '✊';
    
    setTimeout(() => {
        fistContainer.classList.add('shaking');
    }, 100);
    
    setTimeout(() => {
        fistContainer.classList.remove('shaking');
        fistContainer.classList.add('reveal');
        
        playerFistEmoji.textContent = choiceEmojis[playerChoice];
        computerFistEmoji.textContent = choiceEmojis[computerChoice];
        
        setTimeout(() => {
            fistContainer.classList.remove('reveal');
            
            callback();
            
            setTimeout(() => {
                fistContainer.classList.add('fade-out');
                
                setTimeout(() => {
                    choicesContainer.classList.remove('hidden');
                    
                    setTimeout(() => {
                        fistContainer.classList.remove('active', 'fade-out');
                    }, 500);
                }, 200);
            }, 1000);
        }, 600);
    }, 1900);
}

function checkGameOver() {
    if (playerScore >= winningScore || computerScore >= winningScore) {
        const winner = playerScore >= winningScore ? 'Player' : 'Computer';
        winnerMessage.textContent = `${winner} wins the game!`;
        gameOverModal.removeAttribute('hidden');
        
        setTimeout(() => {
            gameOverModal.classList.add('show');
        }, 10);
        
        choiceButtons.forEach(btn => btn.disabled = true);
    }
}

function handleChoice(playerChoice) {
    choiceButtons.forEach(btn => btn.disabled = true);
    
    resultMessage.classList.remove('show');
    playAgainPrompt.classList.remove('show');
    
    const computerChoice = getComputerChoice();
    
    animateBattle(playerChoice, computerChoice, () => {
        const result = determineWinner(playerChoice, computerChoice);
        
        updateScore(result);
        
        displayResult(result);
        
        checkGameOver();
        
        if (playerScore < winningScore && computerScore < winningScore) {
            choiceButtons.forEach(btn => btn.disabled = false);
        }
    });
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreElement.textContent = '0';
    computerScoreElement.textContent = '0';
    resultMessage.classList.remove('show', 'win', 'lose', 'draw');
    resultMessage.textContent = '';
    playAgainPrompt.classList.remove('show');
    fistContainer.classList.remove('active', 'shaking', 'reveal', 'fade-out');
    playerFistEmoji.textContent = '✊';
    computerFistEmoji.textContent = '✊';
    choicesContainer.classList.remove('hidden');
    gameOverModal.classList.remove('show');
    
    setTimeout(() => {
        gameOverModal.setAttribute('hidden', '');
    }, 300);
    
    choiceButtons.forEach(btn => btn.disabled = false);
}

choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        const choice = button.getAttribute('data-choice');
        handleChoice(choice);
    });
});

resetButton.addEventListener('click', resetGame);

playAgainButton.addEventListener('click', resetGame);

document.addEventListener('keydown', (e) => {
    if (choiceButtons[0].disabled) {
        return;
    }
    
    if (e.key === 'r' || e.key === 'R') {
        handleChoice('rock');
    } else if (e.key === 'p' || e.key === 'P') {
        handleChoice('paper');
    } else if (e.key === 's' || e.key === 'S') {
        handleChoice('scissors');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && gameOverModal.classList.contains('show')) {
        resetGame();
    }
});

console.log('Rock-Paper-Scissors game loaded!');
console.log('Keyboard shortcuts: R = Rock, P = Paper, S = Scissors');
