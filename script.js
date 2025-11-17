console.log("Let's play rock, paper and scissors!")

function getComputerChoice(computerChoice){
    switch(Math.floor(Math.random() * 3)) {
    case 0:
        computerChoice = "Rock"
        break;
    case 1:
        computerChoice = "Paper"
        break;
    case 2:
        computerChoice = "Scissors"
        break;
}
    return computerChoice
}

function getHumanChoice(humanChoice){
    return humanChoice = prompt("Choose your tool:")
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log(`${humanChoice} It's a draw!`);
    }
    else if ((humanChoice === "Rock" && computerChoice === "Scissors") || 
            (humanChoice === "Paper" && computerChoice === "Rock") || 
            (humanChoice === "Scissors" && computerChoice === "Paper")) {
        console.log(`${humanChoice} beats ${computerChoice}. You win!`);
        humanScore++;        
            } 
    else {
        console.log(`${computerChoice} beats ${humanChoice}. You lose!`);
        computerScore++;
    };
}

const humanSelection = getHumanChoice()
const computerSelection = getComputerChoice()

playRound(humanSelection, computerSelection)
console.log(humanScore, computerScore)




