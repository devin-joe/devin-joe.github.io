const gameBoard = document.getElementById("game-board")
const inputBoard = document.getElementById("input-board")
const results = document.getElementById("results")
const resultsClose = document.getElementById("results-close")
const resultsCopy = document.getElementById("results-copy")
const dayNumber = 21 // TODO

let guess = []
let guesses = [guess]
let gameOver = false
let answer = "d"

function updateBoard() {
    rows = gameBoard.getElementsByClassName("guess-row")
    for (let i = 0; i < rows.length; i++) {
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
}

function showResults() {
    results.showModal()
}

function hideResults() {
    results.close()
}

function copyResults() {
    const text = `Devinle #${String(dayNumber)}
I guessed the secret Devin in 1 try! 💪
🟩
devinjoe.dev/devinle`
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
    // TODO check if guess is valid
    guess.pop()
    updateBoard()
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

    if (key === "Del") {
        key = "Backspace"
    } 

    document.dispatchEvent(new KeyboardEvent("keyup", {'key': key}))
})

resultsClose.addEventListener('click', () => {
    hideResults()
})

resultsCopy.addEventListener('click', () => {
    copyResults()
})

