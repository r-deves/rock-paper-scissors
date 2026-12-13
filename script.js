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
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice == 'rock') {
        if (computerChoice == 'paper') {
            return 'computer';
        } else if (computerChoice == 'scissors') {
            return 'human';
        }
    } else if (humanChoice == 'paper') {
        if (computerChoice == 'scissors') {
            return 'computer';
        } else if (computerChoice == 'rock') {
            return 'human';
        }
    } else {
        if (computerChoice == 'rock') {
            return 'computer';
        } else if (computerChoice == 'paper') {
            return 'human';
        }
    }

    return "tie";
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        result = playRound(humanChoice, computerChoice);
        
        switch (result) {
            case 'human':
                console.log(`Human wins, ${humanChoice} beats ${computerChoice}.`);
                humanScore++;
                break;
            case 'computer':
                console.log(`Computer wins, ${computerChoice} beats ${humanChoice}.`);
                computerScore++;
                break
            case 'tie':
                console.log('It was a tie.');
        }
    }

    if (humanScore > computerScore) {
        console.log("Human wins the game!");
    } else if (computerScore > humanScore) {
        console.log("Computer wins the game!");    
    } else {
        console.log("Game ends with a tie!");
    }
}

playGame();
