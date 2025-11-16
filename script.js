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

console.log(getComputerChoice())