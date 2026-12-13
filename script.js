function getComputerChoice() {
    const choice = Math.floor(Math.random() * 3)  + 1;
    switch (choice) {
        case 1:
            return 'rock';
        case 2:
            return 'paper';
        default:
            return 'scissors';
    }
}

function getHumanChoice() {
  return prompt("What's your choice?");
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    let startingHumanScore = humanScore;
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice == 'rock') {
        if (computerChoice == 'paper') {
            computerScore++;
        } else if (computerChoice == 'scissors') {
            humanScore++;
        }
    } else if (humanChoice == 'paper') {
        if (computerChoice == 'scissors') {
            computerScore++;
        } else if (computerChoice == 'rock') {
            humanScore++;
        }
    } else {
        if (computerChoice == 'rock') {
            computerScore++;
        } else if (computerChoice == 'paper') {
            humanScore++;
        }
    }
    
    if (startingHumanScore != humanScore) {
        console.log(`You win, ${humanChoice} beats ${computerChoice}!`);
    } else if (humanChoice != computerChoice) {
        console.log(`You lose, ${computerChoice} beats ${humanChoice}!`);
    } else {
        console.log('It was a tie.')
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }
}

playGame();
