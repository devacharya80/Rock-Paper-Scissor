let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreDisplay = document.querySelector("#user-score");
const compScoreDisplay = document.querySelector("#comp-score");

const compGenerate = () => {
    const pattern = ["rock", "paper", "scissor"];
    const winPattern = Math.floor(Math.random() * 3);
    return pattern[winPattern];
};

const displayScore = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScoreDisplay.innerText = userScore;
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScoreDisplay.innerText = compScore;
        msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

const checkGame = (userChoice) => {
    const compChoice = compGenerate();
    let userWin;

    if (userChoice === compChoice) {
        msg.innerText = "Draw! Play again";
        msg.style.backgroundColor = "#081b31";
        return;
    }

    if (
        (userChoice === "rock" && compChoice === "scissor") ||
        (userChoice === "paper" && compChoice === "rock") ||
        (userChoice === "scissor" && compChoice === "paper")
    ) {
        userWin = true;
    } else {
        userWin = false;
    }

    displayScore(userWin, userChoice, compChoice);
};

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        checkGame(choice.getAttribute("id"));
    });
});
