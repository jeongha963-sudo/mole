const squares = document.querySelectorAll(".square");
const mole = document.querySelector(".mole");
const score = document.querySelector("#score");
const timeLeft = document.querySelector("#time-left");

let timerId = null;
let hitposition;
let result= 0;
let currentTime= 60;

function randomsquare() {
    squares.forEach((square) => {
        square.classList.remove("mole");
    });

     let randomsquare=squares[Math.floor(Math.random()*9)]
     randomsquare.classList.add("mole");
    hitposition = randomsquare.id
}


squares.forEach((square) => {
    square.addEventListener("mousedown", () => {
        if(square.id==hitposition) {
            result++;
            score.textContent =result;
            hitposition = null;
        }
    });
});

function movemole() {
    timerId = setInterval(randomsquare,500);
}

movemole();

function countDown() {
    currentTime--;
    timeLeft.textContent =currentTime
    if(currentTime == 0) {
        clearInterval(countDownTimeId);
        clearInterval(timerId)
        alert("Game Over! Your final score is" + result);
    }

}


let countDownTimeId = setInterval(countDown,1000);