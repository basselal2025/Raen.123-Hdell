const letters = "abcdefghijklmnopqrstuvwxyz1234567890";

let lettersArray = Array.from(letters);


let lettersContainer = document.querySelector(".letters");

lettersArray.forEach(letters => {
    let span = document.createElement("span");

    let theLetter = document.createTextNode(letters)

span.appendChild(theLetter);

span.className = `letter-box`;

lettersContainer.appendChild(span);

});

const words = {
    programing: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
    movies: ["prestige", "inception", "parasite", "Interstellar", "whiplash", "memento", "Coco", "Up"],
    people: ["Albert Einstein", "Hitchcock", "Alexander", "Cleopatra", "Mahatma Ghandi"],
    countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"]
}

let allkeys = Object.keys(words);

let randomPropNumber = Math.floor(Math.random() * allkeys.length);

let randomPropName = allkeys[randomPropNumber];

let randomPropValue = words[randomPropName];

let randomPropValueNumber = Math.floor(Math.random() * randomPropValue.length);

let randomPropValueValue = randomPropValue[randomPropValueNumber];

document.querySelector(".game-info .category span").innerHTML = randomPropName ;

let lettersguess = document.querySelector(".letters-guess");

let lettersAndSpace = Array.from(randomPropValueValue);

lettersAndSpace.forEach(letters => {
    let emptyspan = document.createElement("span");

    if (letters === ` `) {
        emptyspan.className = `has-space`;
    }

    lettersguess.appendChild(emptyspan);

});

let guessSpans = document.querySelectorAll(".letters-guess Span")

let worngAttempts = 0;

let theDrow = document.querySelector(".hangman-draw");

let gameOver = false;

function playAudio(id) {
    try {
        let audioEl = document.getElementById(id);
        if (audioEl) {
            audioEl.play().catch(() => {});
        }
    } catch (err) {
        console.warn(`تعذر تشغيل الصوت: ${id}`, err);
    }
}

document.addEventListener("click", (e) => {

    if (gameOver) return;

    let theStatus = false;

    if (e.target.className === `letter-box`) {
        e.target.classList.add("clicked");

        let theClickedLetter = e.target.innerHTML.toLowerCase();

        let theChosenWord = Array.from(randomPropValueValue.toLowerCase());


  theChosenWord.forEach((wordLetter, wordIndex) => {

    if(theClickedLetter == wordLetter) {

        theStatus = true;
        guessSpans.forEach((span, spanIndex) => {

            if ( wordIndex === spanIndex) {
                span.innerHTML = theClickedLetter;
            }
        })
    }

  });

if (theStatus !== true) {

    worngAttempts++;

    theDrow.classList.add(`Wrong-${worngAttempts}`);

playAudio("fail");

if (worngAttempts === 8) {
    endGame();

    lettersContainer.classList.add("finished")
}

} else {
    playAudio("success");

    checkForWin();

}

    }
});

function checkForWin() {

    let didWin = true;

    guessSpans.forEach((span) => {
        if (!span.classList.contains("has-space") && span.innerHTML === "") {
            didWin = false;
        }
    });

    if (didWin) {
        winGame();
    }
}

function winGame() {

    gameOver = true;

    playAudio("win");

    lettersContainer.classList.add("finished");

    let div = document.createElement("div");

    let divText = document.createTextNode(`مبروك! فزت باللعبة ولم يشنق ريان`);

    div.appendChild(divText);

    div.className = `popup popup-win`;

    document.body.appendChild(div);

}

function endGame() {

    gameOver = true;

    let div = document.createElement("div");

    let divText = document.createTextNode(`لقد تم شنقك والكلمه هيا :${randomPropValueValue}`);

    div.appendChild(divText); 

    div.className = `popup`;

    document.body.appendChild(div);

}