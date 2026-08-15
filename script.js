const gameBoard = document.getElementById("game-board");
const pairsDisplay = document.getElementById("pairs");
const attemptsDisplay = document.getElementById("attempts");
const timerDisplay = document.getElementById("timer");
const restartButton = document.getElementById("restart-button");
const winMessage = document.getElementById("win-message");
const playAgainButton = document.getElementById("play-again-button");
const finalAttempts = document.getElementById("final-attempts");
const finalTime = document.getElementById("final-time");

const cardsData = [
    { symbol: "🐉", name: "Dragão" },
    { symbol: "⚔️", name: "Espada" },
    { symbol: "🛡️", name: "Escudo" },
    { symbol: "👑", name: "Coroa" },
    { symbol: "🗝️", name: "Chave" },
    { symbol: "🧿", name: "Olho" },
    { symbol: "🦇", name: "Morcego" },
    { symbol: "🥀", name: "Rosa Negra" },
    { symbol: "🔥", name: "Chama" },
    { symbol: "💀", name: "Caveira" }
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let attempts = 0;
let matchedPairs = 0;
let seconds = 0;
let timer = null;

function startGame() {
    gameBoard.innerHTML = "";
    attempts = 0;
    matchedPairs = 0;
    seconds = 0;
    firstCard = null;
    secondCard = null;
    lockBoard = false;

    clearInterval(timer);

    updateDisplay();
    updateTimer();

    const cards = [...cardsData, ...cardsData];
    cards.sort(() => Math.random() - 0.5);

    cards.forEach((cardData, index) => {
        const card = document.createElement("div");

        card.classList.add("card");

        card.dataset.name = cardData.name;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-back"></div>

                <div class="card-front">
                    <div class="card-symbol">${cardData.symbol}</div>
                    <div class="card-name">${cardData.name}</div>
                </div>
            </div>
        `;

        card.addEventListener("click", () => flipCard(card));

        gameBoard.appendChild(card);
    });

    timer = setInterval(() => {
        seconds++;
        updateTimer();
    }, 1000);
}

function flipCard(card) {
    if (
        lockBoard ||
        card === firstCard ||
        card.classList.contains("matched") ||
        card.classList.contains("flipped")
    ) {
        return;
    }

    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    attempts++;

    updateDisplay();

    checkMatch();
}

function checkMatch() {
    const isMatch =
        firstCard.dataset.name === secondCard.dataset.name;

    if (isMatch) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;

        updateDisplay();

        resetCards();

        if (matchedPairs === cardsData.length) {
            endGame();
        }

        return;
    }

    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");

        resetCards();
    }, 900);
}

function resetCards() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function updateDisplay() {
    pairsDisplay.textContent = `${matchedPairs} / ${cardsData.length}`;
    attemptsDisplay.textContent = attempts;
}

function updateTimer() {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function endGame() {
    clearInterval(timer);

    finalAttempts.textContent = attempts;
    finalTime.textContent = timerDisplay.textContent;

    setTimeout(() => {
        winMessage.classList.remove("hidden");
    }, 700);
}

restartButton.addEventListener("click", startGame);
playAgainButton.addEventListener("click", () => {
    winMessage.classList.add("hidden");
    startGame();
});

startGame();