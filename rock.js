const choices = ['👊🏻', '✋🏻', '✌🏻'];
const result = document.getElementById('results');
const score = document.getElementById('score');
const vs = document.getElementById('vs');
let playerScore = 0;
let c = 0;
function playGame(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    vs.textContent = `${playerChoice}VS${computerChoice}`;
    if (playerChoice === computerChoice) {
        result.textContent = "It's a tie!";
    }
    else if ((playerChoice === '👊🏻' && computerChoice === '✌🏻') || (playerChoice === '✋🏻' && computerChoice === '👊🏻') || (playerChoice === '✌🏻' && computerChoice === '✋🏻')) {
        result.textContent = "You win!";
        playerScore++;
    }
    else {
        result.textContent = "Computer wins!";
    c++;
    }
    score.textContent = `${playerScore}/${c}`;
}
function resetScore() {
    playerScore = 0;
    c = 0;
    score.textContent = '0/0';
    result.textContent = 'Results';
    vs.textContent = '🤜🏻VS🤛🏻';
}
