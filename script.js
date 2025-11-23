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

// function getHumanChoice(humanChoice){
//    return humanChoice = prompt("Choose your tool:")
//}

   function scoreBoard(humanScore, computerScore) {
    console.log(`You: ${humanScore} x Computer: ${computerScore}`)
}

function finalScoreBoard(humanScore, computerScore) {
    if (humanScore > computerScore) {
        console.log(`You won! ${humanScore} x ${computerScore}`);
    }
    else {
        console.log(`You lost! ${humanScore} x ${computerScore}`);
    }
}

function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log(`It's a draw! ${humanChoice}`);
        }
        else if ((humanChoice === "Rock" && computerChoice === "Scissors") || 
                (humanChoice === "Paper" && computerChoice === "Rock") || 
                (humanChoice === "Scissors" && computerChoice === "Paper")) {
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
            humanScore++;        
                } 
        else {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
            computerScore++;
        };
    }

let humanScore = 0;
let computerScore = 0;

const bodySelection = document.querySelector("body")

const buttonDiv = document.createElement("div")
bodySelection.appendChild(buttonDiv)

const rockButton = document.createElement("button")
rockButton.textContent = "Rock"
rockButton.addEventListener("click", () => {
    let humanChoice = "Rock"
    let computerChoice = getComputerChoice()
    playRound(humanChoice, computerChoice)
    gameScore.textContent = `${humanScore} ${computerScore}`

})
buttonDiv.appendChild(rockButton)

const paperButton = document.createElement("button")
paperButton.textContent = "Paper"
paperButton.addEventListener("click", () => {
    let humanSelection = "Paper"
    let computerChoice = getComputerChoice()
    playRound(humanSelection, computerChoice)
    gameScore.textContent = `${humanScore} ${computerScore}`

})
buttonDiv.appendChild(paperButton)

const scissorsButton = document.createElement("button")
scissorsButton.textContent = "Scissors"
scissorsButton.addEventListener("click", () => {
    let humanSelection = "Scissors"
    let computerChoice = getComputerChoice()
    playRound(humanSelection, computerChoice)
    gameScore.textContent = `${humanScore} ${computerScore}`

})
buttonDiv.appendChild(scissorsButton)

const resultsDiv = document.createElement("div")
resultsDiv.textContent = "Resutls board"
bodySelection.appendChild(resultsDiv)

const gameScore = document.createElement("p")
resultsDiv.appendChild(gameScore)
gameScore.textContent = `${humanScore} ${computerScore}`




// function playGame() {

//     

//     function playRound(humanChoice, computerChoice) {
//         if (humanChoice === computerChoice) {
//             console.log(`It's a draw! ${humanChoice}`);
//         }
//         else if ((humanChoice === "Rock" && computerChoice === "Scissors") || 
//                 (humanChoice === "Paper" && computerChoice === "Rock") || 
//                 (humanChoice === "Scissors" && computerChoice === "Paper")) {
//             console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
//             humanScore++;        
//                 } 
//         else {
//             console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
//             computerScore++;
//         };
//     }
    
    // let i = 1;
    // while (i < 6) {  
    //     let humanSelection = getHumanChoice()
    //     let computerSelection = getComputerChoice()
    //     playRound(humanSelection, computerSelection)
    //     scoreBoard(humanScore, computerScore)
    //     i++;
    // }

// finalScoreBoard(humanScore, computerScore)
// }

// playGame()


