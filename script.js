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
    const body = document.querySelector("body");
    const container = document.createElement("div");
    body.appendChild(container);

    const choices = document.createElement("div");
    container.appendChild(choices);

    const rock = document.createElement("button");
    rock.textContent = "Rock";
    const paper = document.createElement("button");
    paper.textContent = "Paper";
    const scissors = document.createElement("button");
    scissors.textContent = "Scissors";
    
    choices.appendChild(rock);
    choices.appendChild(paper);
    choices.appendChild(scissors);

    const results = document.createElement("div");

    choices.addEventListener("click", (e) => {
        if (humanScore == 5 || computerScore == 5) {
            humanScore = 0;
            computerScore = 0;
            while (results.firstChild) {
                console.log("HERE")
                results.removeChild(results.firstChild);
            }
        }

        const humanChoice = e.target.textContent;
        let computerChoice = getComputerChoice();
        const winner = playRound(humanChoice, computerChoice);

        container.append(results);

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
}

playGame();
