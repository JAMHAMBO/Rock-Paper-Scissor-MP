let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".imgPNG");
let button = document.querySelector(".button");
let compScores = document.querySelector(".compScore");
let userScores = document.querySelector(".userScore");
let reset = document.querySelector(".reset");

function genCompChoice() {
    let options = ["rock", "paper", "scissors"];
    let randomNo = Math.floor(Math.random() * 3);
    return options[randomNo];
}

function userWins() {
    userScore = userScore + 1;
    userScores.textContent = userScore;
    button.style.background = "green";
}

function compWins() {
    compScore = compScore + 1;
    compScores.textContent = compScore;
    button.style.background = "red";
}

function result(userChoice, compChoice) {

    if (userChoice === compChoice) {
        console.log("It's a DRAW!!");
        button.textContent = "It's a DRAW!!";
        button.style.background = "#081b31";
    }

    // Rock
    else if (userChoice === "rock" && compChoice === "paper") {
        console.log("You LOST!! PAPER defeats ROCK");
        button.textContent = "You LOST!! PAPER defeats ROCK";
        compWins();
    }

    else if (userChoice === "rock" && compChoice === "scissors") {
        console.log("You WON!! ROCK defeats SCISSORS");
        button.textContent = "You WON!! ROCK defeats SCISSORS!!"
        userWins();
    }

    // Paper
    else if (userChoice === "paper" && compChoice === "rock") {
        console.log("You WON!! PAPER defeats ROCK");
        button.textContent = "You WON!! PAPER defeats ROCK";
        userWins();

    }

    else if (userChoice === "paper" && compChoice === "scissors") {
        console.log("You LOST!! SCISSORS defeats PAPER");
        button.textContent = "You LOST!! SCISSORS defeats PAPER";
        compWins();
    }

    // Scissors
    else if (userChoice === "scissors" && compChoice === "rock") {
        console.log("You LOST!! ROCK defeats SCISSORS");
        button.textContent = "You LOST!! ROCK defeats SCISSOR";
        compWins();
    }

    else if (userChoice === "scissors" && compChoice === "paper") {
        console.log("You WON!! SCISSORS defeats PAPER");
        button.textContent = "You WON!! SCISSORS defeats PAPER";
        userWins();

    }
}

choices.forEach((imgPNG) => {
    imgPNG.addEventListener("click", () => {
        let userChoice = imgPNG.id;
        let compChoice = genCompChoice();
        console.log("User Choice: " + userChoice);
        console.log("Computer Choice: " + compChoice);
        result(userChoice, compChoice);
    })
});

reset.addEventListener("click", () => {
    userScores.textContent = 0;
    userScore = 0;
    compScores.textContent = 0;
    compScore = 0;
    button.textContent = "Pick Your Move";
    button.style.background = "#081b31";
})

