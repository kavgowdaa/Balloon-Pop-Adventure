const gameArea = document.getElementById("gameArea");
const scoreText = document.getElementById("score");
const bestText = document.getElementById("best");
const message = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");
const timerText = document.getElementById("timer");

let score = 0;
let bestScore = 0;
let timeLeft = 30;
let gameOver = false;

const rewards = [
    "🎉 Great Job!",
    "⭐ Awesome!",
    "🚀 Amazing!",
    "🌈 Fantastic!",
    "🥳 Super Popper!",
    "✨ Wonderful!"
];

// Free pop sound
const popSound = new Audio(
    "https://www.soundjay.com/buttons/sounds/button-09.mp3"
);

function createBalloon() {

    if(gameOver) return;

    const balloon = document.createElement("div");

    balloon.classList.add("balloon");

    const isGolden = Math.random() < 0.15;

    balloon.textContent = isGolden ? "🏆" : "🎈";

    balloon.style.left =
        Math.random() * (gameArea.clientWidth - 80) + "px";

    balloon.style.bottom = "-100px";

    const duration =
        Math.random() * 3 + 4;

    balloon.style.animationDuration =
        duration + "s";

    balloon.addEventListener("click", () => {

        if(gameOver) return;

        popSound.currentTime = 0;
        popSound.play();

        if(isGolden){

            score += 5;

            message.textContent =
                "🏆 BONUS +5 Points!";

        }else{

            score += 1;

            message.textContent =
                rewards[
                    Math.floor(
                        Math.random() *
                        rewards.length
                    )
                ];
        }

        scoreText.textContent = score;

        if(score > bestScore){

            bestScore = score;

            bestText.textContent =
                bestScore;
        }

        balloon.classList.add("pop");

        setTimeout(() => {
            balloon.remove();
        }, 250);
    });

    gameArea.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, duration * 1000);
}

const balloonSpawner =
    setInterval(createBalloon, 900);

const timer = setInterval(() => {

    timeLeft--;

    timerText.textContent = timeLeft;

    if(timeLeft <= 0){

        gameOver = true;

        clearInterval(timer);
        clearInterval(balloonSpawner);

        message.textContent =
            `🎉 Game Over! Final Score: ${score}`;

    }

},1000);

resetBtn.addEventListener("click", () => {

    location.reload();

});