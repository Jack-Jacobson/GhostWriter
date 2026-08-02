// Sample paragraph pulled from a randommly generated wikipedai article (https://en.wikipedia.org/wiki/Metal_Mulisha)
const SAMPLE_TEXT = "Metal Mulisha is an American lifestyle clothing brand which was created in 1997 by Larry Linkogle and Brian Deegan. Metal Mulisha Inc. products are sold at various retail stores and company owned stores. It also offers Metal Mulisha energy drinks under the same brand in a joint venture with Rockstar. About 450 people work for MMI. The Metal Mulisha Monster Jam truck debuted in 2012 and was in competitions until 2017 during which Todd Leduc won the Monster Jam World Finals Freestyle competition in 2014, and the World Finals Racing competition in 2015. The quick brown fox also jumped over the lazy dog and whatnot. 1 2 3 4 5 6 7 8 9 10 :)"

const typingBox = document.getElementById('typing-box');
const wpmDisplay = document.getElementById('wpm-display');
const accDisplay = document.getElementById('acc-display');

let letters = [];
let currentIndex = 0;
let startTime = null;
let erros = 0;
let totalTyped = 0;
let caret = null;

const keystrokeProfile = [];
const activeKeyDowns = new Map(); // Tracks keydown timestamps

//Initializes typing test
function init () {
    //Clear area and redraw caret
    typingBox.innerHTML = '<div id="caret"></div>';
    caret = document.getElementById('caret');

    //Render paragraph
    const words = SAMPLE_TEXT.split(' ');
    words.forEach((wordText, wIdx) => { 
        const wordDiv = document.createElement('div');
        wordDiv.classList.add('word');

        for (let i = 0; i < wordText.length; i++) {
            const span = document.createElement('span');
            span.classList.add('letter');
            span.textContent = wordText[i];
            wordDiv.appendChild(span);
        }

        if (wIdx < words.length - 1){
            const spaceSpan = document.createElement('span');
            spaceSpan.classList.add('letter', 'space');
            spaceSpan.textContent = ' ';
            wordDiv.appendChild(spaceSpan);
        }

        typingBox.appendChild(wordDiv);
    });

    //Cache letter elements array
    letters = Array.from(document.querySelectorAll('.letter'));
    
    //Place initial caret
    updateCaretPosition();
}

function updateCaretPosition(){
}