function getComputerChoice() {
  let choice = Math.floor(Math.random() * 3)  + 1;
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