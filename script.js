const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");
const levelText = document.getElementById("level");
const message = document.getElementById("message");

let score = 0;
let lives = 3;
let level = 1;

let targetX = 0;
let targetY = 0;

const gridSize = 12;
const canvasSize = 600;
const cellSize = canvasSize / gridSize;

function drawGrid(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.strokeStyle = "#444";
    ctx.lineWidth = 1;

    for(let i=0;i<=gridSize;i++){

        ctx.beginPath();
        ctx.moveTo(i*cellSize,0);
        ctx.lineTo(i*cellSize,canvasSize);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0,i*cellSize);
        ctx.lineTo(canvasSize,i*cellSize);
        ctx.stroke();
    }

    ctx.fillStyle = "white";
    ctx.font = "16px Arial";

    for(let i=0;i<gridSize;i++){

        ctx.fillText(i, i*cellSize+20, 20);
        ctx.fillText(i, 5, i*cellSize+30);
    }
}

function drawAlien(x,y){

    ctx.font = "35px Arial";

    ctx.fillText(
        "👾",
        x*cellSize+8,
        y*cellSize+38
    );
}

function newRound(){

    drawGrid();

    targetX = Math.floor(Math.random()*gridSize);
    targetY = Math.floor(Math.random()*gridSize);

    drawAlien(targetX,targetY);

    setTimeout(()=>{
        drawGrid();
    },1000);

    setTimeout(()=>{
        askQuestion();
    },1200);
}

function askQuestion(){

    let answer = prompt(
        "Enter alien coordinates as x,y"
    );

    if(answer === null){
        return;
    }

    let parts = answer.split(",");

    if(parts.length !== 2){

        wrongAnswer();
        return;
    }

    let x = parseInt(parts[0]);
    let y = parseInt(parts[1]);

    if(x === targetX && y === targetY){

        score += 10;

        message.innerHTML = "✅ Correct!";

    }else{

        lives--;

        message.innerHTML =
        `❌ Wrong! Alien was at (${targetX}, ${targetY})`;
    }

    updateUI();

    if(lives <= 0){

        gameOver();
        return;
    }

    if(score % 50 === 0 && score !== 0){

        level++;
    }

    setTimeout(()=>{

        message.innerHTML = "";
        newRound();

    },1500);
}

function wrongAnswer(){

    lives--;

    updateUI();

    if(lives <= 0){

        gameOver();

    }else{

        message.innerHTML = "❌ Invalid answer!";

        setTimeout(()=>{

            message.innerHTML = "";
            newRound();

        },1500);
    }
}

function updateUI(){

    scoreText.textContent = score;
    livesText.textContent = lives;
    levelText.textContent = level;
}

function gameOver(){

    message.innerHTML =
    `💀 Game Over! Final Score: ${score}`;
}

function startGame(){

    score = 0;
    lives = 3;
    level = 1;

    updateUI();

    message.innerHTML = "";

    newRound();
}

function toggleFullscreen(){

    if(!document.fullscreenElement){

        document.documentElement.requestFullscreen();

    }else{

        if(document.exitFullscreen){

            document.exitFullscreen();
        }
    }
}

drawGrid();
