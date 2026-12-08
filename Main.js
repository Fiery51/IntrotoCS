const buttons = []

const button1 = document.getElementById("squareOne");
const button2 = document.getElementById("squareTwo");
const button3 = document.getElementById("squareThree");

const button4 = document.getElementById("squareFour");
const button5 = document.getElementById("squareFive");
const button6 = document.getElementById("squareSix");

const button7 = document.getElementById("squareSeven");
const button8 = document.getElementById("squareEight");
const button9 = document.getElementById("squareNine");

const board = document.getElementById("board");
const score1 = document.getElementById("score1");
const score2 = document.getElementById("score2");
const statusText = document.getElementById("statusText");

const resetScores = document.getElementById("resetScores");
const replay = document.getElementById("replay");

buttons.push(button1, button2, button3, button4, button5, button6, button7, button8, button9);

const p1Spots = [];
const p2Spots = [];

let p1Score = 0;
let p2Score = 0;

let turnNumber = 1;
let gameOver = false;

button1.addEventListener("click", () => {
    if (turnNumber % 2 == 1) {
        button1.style.backgroundColor = "green";
        p1Spots.push(1);
        endGame(p1Spots, 1);
    }
    else {
        button1.style.backgroundColor = "red";
        p2Spots.push(1);
        endGame(p2Spots, 2);
    }
    button1.disabled = true;
    turnNumber++;
});

button2.addEventListener("click", () => {
    if (turnNumber % 2 == 1) {
        button2.style.backgroundColor = "green";
        p1Spots.push(2);
        endGame(p1Spots, 1);
    }
    else {
        button2.style.backgroundColor = "red";
        p2Spots.push(2);
        endGame(p2Spots, 2);
    }
    button2.disabled = true;
    turnNumber++;
});

button3.addEventListener("click", () => {
    if (turnNumber % 2 == 1) {
        button3.style.backgroundColor = "green";
        p1Spots.push(3);
        endGame(p1Spots, 1);
    }
    else {
        button3.style.backgroundColor = "red";
        p2Spots.push(3);
        endGame(p2Spots, 2);
    }
    button3.disabled = true;
    turnNumber++;
});

button4.addEventListener("click", () => {
    if (turnNumber % 2 == 1) {
        button4.style.backgroundColor = "green";
        p1Spots.push(4);
        endGame(p1Spots, 1);
    }
    else {
        button4.style.backgroundColor = "red";
        p2Spots.push(4);
        endGame(p2Spots, 2);
    }
    button4.disabled = true;
    turnNumber++;
});

button5.addEventListener("click", () => {
    if (turnNumber % 2 == 1) {
        button5.style.backgroundColor = "green";
        p1Spots.push(5);
        endGame(p1Spots, 1);
    }
    else {
        button5.style.backgroundColor = "red";
        p2Spots.push(5);
        endGame(p2Spots, 2);
    }
    button5.disabled = true;
    turnNumber++;
});

button6.addEventListener("click", () => {
    if (turnNumber % 2 == 1) {
        button6.style.backgroundColor = "green";
        p1Spots.push(6);
        endGame(p1Spots, 1);
    }
    else {
        button6.style.backgroundColor = "red";
        p2Spots.push(6);
        endGame(p2Spots, 2);
    }
    button6.disabled = true;
    turnNumber++;
});

button7.addEventListener("click", () => {
    if (turnNumber % 2 == 1) {
        button7.style.backgroundColor = "green";
        p1Spots.push(7);
        endGame(p1Spots, 1);
    }
    else {
        button7.style.backgroundColor = "red";
        p2Spots.push(7);
        endGame(p2Spots, 2);
    }
    button7.disabled = true;
    turnNumber++;
});

button8.addEventListener("click", () => {
    if (turnNumber % 2 == 1) {
        button8.style.backgroundColor = "green";
        p1Spots.push(8);
        endGame(p1Spots, 1);
    }
    else {
        button8.style.backgroundColor = "red";
        p2Spots.push(8);
        endGame(p2Spots, 2);
    }
    button8.disabled = true;
    turnNumber++;
});

button9.addEventListener("click", () => {
    if (turnNumber % 2 == 1) {
        button9.style.backgroundColor = "green";
        p1Spots.push(9);
        endGame(p1Spots, 1);
    }
    else {
        button9.style.backgroundColor = "red";
        p2Spots.push(9);
        endGame(p2Spots, 2);
    }
    button9.disabled = true;
    turnNumber++;
});

resetScores.addEventListener("click", () =>{
    p1Score = 0
    p2Score = 0

    score1.innerText = p1Score;
    score2.innerText = p2Score;
});

replay.addEventListener("click", () =>{
    gameOver = false;
    turnNumber = 1;
    statusText.textContent = "Player 1's turn";
    p1Spots.length = 0;
    p2Spots.length = 0;
    for(const button of buttons){
        button.disabled = false;
        button.style.backgroundColor = "white";
    }
});


function endGame(list, player){
    //top row
    if((list.includes(1) && list.includes(2) && list.includes(3))
    || (list.includes(4) && list.includes(5) && list.includes(6))
    || (list.includes(7) && list.includes(8) && list.includes(9))

    || (list.includes(1) && list.includes(4) && list.includes(7))
    || (list.includes(2) && list.includes(5) && list.includes(8))
    || (list.includes(3) && list.includes(6) && list.includes(9))

    || (list.includes(1) && list.includes(5) && list.includes(9))
    || (list.includes(3) && list.includes(5) && list.includes(7))){
        gameOver = true;
        //disable all the buttons
        for(const button of buttons){
            button.disabled = true;
        }

        statusText.textContent = "Game Over";

        if(player == 1){
            p1Score += 1;
            score1.innerText = p1Score;
        }
        if(player == 2){
            p2Score += 1;
            score2.innerText = p2Score
        }
    }
}