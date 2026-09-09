let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");



const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    // console.log("game was draw");
    msg.innerText = "Game Was Draw!"
    msg.style.backgroundColor = "yellow";
};

const showWinner = (userWin) => {
    if (userWin) {
        // console.log("you win");
        userScore++;
        userScorePara.innerText= userScore;
        msg.innerText = "Your Win!"
        msg.style.backgroundColor = "blue";
    } else {
          computerScore++;
        compScorePara.innerText= computerScore;
        // console.log("you lose");
        msg.innerText = "Your Lose!"
        msg.style.backgroundColor = "green";
    }
};

const playGame = (userChoice) => {
    console.log("user choice is", userChoice);

    const compChoice = genCompChoice();
    console.log("comp choice =", compChoice);

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});