const computerChoiceDisplay = document.getElementById("computer-choice");
const userChoiceDisplay = document.getElementById("user-choice");
const resultDisplay = document.getElementById("result");
const possibleChoices = document.querySelectorAll('button')
let computerChoice
let userChoice
let result


possibleChoices.forEach(possible => possible.addEventListener('click', (e) => {
    userChoice = e.target.id
    userChoiceDisplay.innerHTML = userChoice
    generatecomputerChoice()
    getResult()
}))

function generatecomputerChoice() {
    const random = Math.floor(Math.random() * 3) + 1
    if ( random === 1) {
        computerChoice = "rock"
    }if (random === 2) {
        computerChoice = "scissors"
    }if (random === 3) {
        computerChoice ="paper"
    }
        computerChoiceDisplay.innerHTML = computerChoice
}
function getResult() {
    if (computerChoice === userChoice) {
        result = "it's Draw!";
    } else if (
        (computerChoice === "rock" && userChoice === "scissors") ||
        (computerChoice === "scissors" && userChoice === "paper") ||
        (computerChoice === "paper" && userChoice === "rock")
    ) {
        result = "U Win!";
    } else {
        result = "U Lost!";
    }
    resultDisplay.innerHTML = result
}  