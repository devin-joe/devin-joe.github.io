const gameBoard = document.getElementById("game-board")
const inputBoard = document.getElementById("input-board")
const results = document.getElementById("results")
const resultsClose = document.getElementById("results-close")
const resultsCopy = document.getElementById("results-copy")
const resultsShow = document.getElementById("results-show")
const playUnlimited = document.getElementById("play-unlimited")

const lastDay = parseInt(localStorage.getItem("dayNumber"), 10)
const dayNumber = getDayNumber()
if (lastDay != dayNumber) {
    localStorage.removeItem("guess")
    localStorage.removeItem("gameOver")
}

localStorage.setItem("dayNumber", dayNumber)

const guessString = localStorage.getItem("guess")
let guess = null
if (guessString === null) {
    guess = []
} else {
    guess = [...localStorage.getItem("guess")]
}
let gameOver = (localStorage.getItem("gameOver") === "true")
if (gameOver === null) {
    gameOver = false
}
let answer = "d"

function updateBoard() {
    rows = gameBoard.getElementsByClassName("guess-row")
    // for (let i = 0; i < rows.length; i++) {
    for (let i = 0; i < 1; i++) {
        row = rows[i]
        boxes = row.getElementsByClassName("guess-box")
        for (let j = 0; j < boxes.length; j++) {
            box = boxes[j]
            if (guess[j] === "d") {
                box.style.backgroundImage = "url(/images/devin2_smal.jpg)"
                box.classList.add("guess-box-devin")
                box.classList.remove("guess-box-blank")
            }
            else {
                box.classList.add("guess-box-blank")
                box.classList.remove("guess-box-devin")
                // Idk why I have to manually remove the background but I do
                box.style.backgroundImage = "none"
            }
            if (gameOver) {
                box.classList.add("guess-box-correct")
            }
        }
    }
    if (gameOver) {
        setTimeout(() => {
            showResults()
        }, 750)
    }
    localStorage.setItem("guess", guess.join(""));
    localStorage.setItem("gameOver", gameOver);
}

function showResults() {
    results.showModal()
    resultsShow.classList.remove("hidden")
    resultsShow.style.display = "block"
    playUnlimited.classList.remove("hidden")
    playUnlimited.style.display = "block"
    inputBoard.classList.add("hidden")
    inputBoard.style.display = "none"
}

function hideResults() {
    results.close()
}

function copyResults() {
    const text = `Devinle #${String(dayNumber)}
I guessed the secret Devin in 1 try! 💪
🟩
https://devinle.devinjoe.dev`
    navigator.clipboard.writeText(text).then(() => {
        const originalText = resultsCopy.innerText
        resultsCopy.innerText = "Results copied!"
        setTimeout(() => {
            resultsCopy.innerText = originalText;
        }, 2000);
    }).catch(err => {
    console.error("Failed to copy text: ", err);
    });
}

function addToGuess(letter) {
    if (gameOver) { return }
    if (guess.length >= answer.length) {
        return
    }
    guess.push(letter)
    updateBoard()
}

function submit() {
    if (gameOver) { return }
    if (guess.length != answer.length) {
        return
    }
    if (String(guess) === answer) {
        gameOver = true
    } else {
        guess = []
    }
    updateBoard()
}

function backspace() {
    if (gameOver) { return }
    guess.pop()
    updateBoard()
}

function getDayNumber() {
    const nyDateString = new Date().toLocaleDateString("en-US", {
        timeZone: "America/New_York"
    });
    const [mm, dd, yyyy] = nyDateString.split("/").map(str => parseInt(str, 10))
    const nyDate = new Date(yyyy, mm - 1, dd)
    const startDate = new Date(2026, 11, 14)
    const diffMs = nyDate - startDate
    const msPerDay = 1000 * 60 * 60 * 24;
    return Math.floor(diffMs / msPerDay) + 1
}

document.addEventListener("keyup", (e) => {
    if (gameOver) { return }
    
    let pressedKey = String(e.key)

    if (pressedKey === "d") {
        addToGuess("d")
        return
    }

    if (pressedKey === "Enter") {
        submit()
        return
    }

    if (pressedKey === "Backspace") {
        backspace()
        return
    }
})

inputBoard.addEventListener("click", (e) => {
    if (gameOver) { return }
    const target = e.target

    if (!target.classList.contains("input-key")) {
        return
    }

    if (target.id === "devin") {
        key = "d"
    }
    else if (target.id === "del") {
        key = "Backspace"
    }
    else if (target.id === "enter") {
        key = "Enter"
    }
    document.dispatchEvent(new KeyboardEvent("keyup", {'key': key}))
})

resultsClose.addEventListener('click', () => {
    hideResults()
})

resultsCopy.addEventListener('click', () => {
    copyResults()
})

resultsShow.addEventListener('click', () => {
    showResults()
})

// Update board once to display stored results
updateBoard()
