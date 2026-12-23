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

let humanScore = 0;
let computerScore = 0;

const choices = document.querySelector(".choices");
const results = document.querySelector(".results");

function startNewGame() {
    humanScore = 0;
    computerScore = 0;
    while (results.firstChild) {
        results.removeChild(results.firstChild);
    }
}

choices.addEventListener("click", (e) => {
    if (humanScore == 5 || computerScore == 5) {
        startNewGame();
    }

    const humanChoice = e.target.textContent;
    let computerChoice = getComputerChoice();

    const winner = playRound(humanChoice, computerChoice);
    const round = document.createElement("p");

    computerChoice = computerChoice[0].toUpperCase() 
        + computerChoice.slice(1);

    if (winner === "human") {
        humanScore++;
        round.textContent = `Human wins! ${humanChoice} 
            beats ${computerChoice}. ${humanScore}-${computerScore}`;
    } else if (winner === "computer") {
        computerScore++;
        round.textContent = `Computer wins. ${computerChoice} 
            beats ${humanChoice}. ${humanScore}-${computerScore}`;
    } else {
        round.textContent = "It was a tie.";
    }
    
    results.append(round);

    const gameWinner = document.createElement("p");
    if (humanScore == 5) {
        gameWinner.textContent = "Human wins the game!";
        results.append(gameWinner);
    } else if (computerScore == 5) {
        gameWinner.textContent = "Computer wins the game!";
        results.append(gameWinner);
    } 
});
