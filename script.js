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


console.log(getComputerChoice())
console.log(getHumanChoice())


