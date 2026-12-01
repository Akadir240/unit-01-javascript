"use strict";

const EXAM_DATE = new Date("2026, 10, 26");

let msg = document.getElementById("screenMsg");

function checkScreen() {
  if (window.innerWidth < 600) {
    msg.textContent = "This app is best viewed on a larger screen.";
  } else {
    msg.textContent = "Window width: " + window.innerWidth + "px";
  }
}

function startApp() {
  checkScreen();

  // Checkpoint 3
  document.getElementById("nextBtn").addEventListener("click", nextCard);
  document.getElementById("card").addEventListener("mouseover", highlightCard);
  document.getElementById("card").addEventListener("mouseout", unhighlightCard);
  document.addEventListener("keydown", checkKey);

  showCard(current);

  document.getElementById("shuffleBtn").addEventListener("click", shuffleCard);
  document.getElementById("gotBtn").addEventListener("click", markGot);
  document.getElementById("missBtn").addEventListener("click", markMissed);
  document.getElementById("resetBtn").addEventListener("click", resetScore);

  updateScore();
  showCountDown();


}

function getDomain(objective) {
  switch (objective.charAt(0)) {
    case "1": return "Operators, Methods, and Keywords";
    case "2": return "Variables, Data Types, and Functions";
    case "3": return "Decisions and Loops";
    case "4": return "Document Object Model";
    case "5": return "HTML Forms";
    default: return "Unknown Domain";
  }
}



function card(question, answer, objective) {
  this.question = question;
  this.answer = answer;
  this.objective = objective;
  this.getLabel = function () {
    return this.objective + " | " + getDomain(this.objective);
  }
}


let deck = [
  new card('"5" + 3', "53", "1.1"),
  new card("let a = 5; let b = a++; what is the value of b?", "5", "1.1"),
  new card("typeof null", "object", "2.1"),
  new card("typeof NaN", "number", "2.1"),
  new card('5 == "5"', "true", "3.1"),
  new card('"5" === 5', "false", "3.1"),
  new card("NaN === NaN", "false", "3.1"),
  new card('(parseInt("3.9"))', "3", "2.1"),
  new card("(2.5).toFixed(1) returns what type?", "string", "2.1"),
  new card("Math.round(-2.5)", "-2", "2.1")
]

let current = 0

function showCard(index) {
  let card = deck[index];
  document.getElementById("cardLabel").textContent = deck[index].getLabel();
  document.getElementById("cardQuestion").textContent = deck[index].question;
  document.getElementById("cardAnswer").textContent = deck[index].answer;
  document.getElementById("cardAnswer").style.display = "none";
  document.getElementById("cardNumber").textContent = "Card " + (index + 1) + " of " + deck.length;
}

function flipCard() {
  if (document.getElementById("cardAnswer").style.display === "none") {
    document.getElementById("cardAnswer").style.display = "block";
  } else {
    document.getElementById("cardAnswer").style.display = "none";
  }
}

function nextCard() {
  current++;
  if (current % deck.length) {
    current = 0;
  }
  showCard(current);
}

function highlightCard() {
  let card = document.getElementById("card");
  card.className = "card highlight";
}

function unhighlightCard() {
  let card = document.getElementById("card");
  card.className = "card";
}

function checkKey(event) {
  if (event.key === "ArrowRight") {
    nextCard();
  }
}
// Checkpoint 4
let gotIt = 0;
let missed = 0;

function getRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleCard() {
  current = Math.floor(Math.random() * deck.length - 1);
  showCard(current);
}


function updateScore() {
    if (document.getElementById("scoreMsg").textContent === "") {
        document.getElementById("scoreMsg").textContent = "No cards scored yet.";
    } else {
        document.getElementById("scoreMsg").textContent = gotIt + " of " + (gotIt + missed) + " correct (" + Math.round((gotIt / (gotIt + missed)) * 100) + "%)"
    }


    if (Math.round((gotIt / (gotIt + missed)) * 100).toFixed(1) >= 90) {
        document.getElementById("scoreMsg").textContent += "Exam ready!";
    } else if (Math.round((gotIt / (gotIt + missed)) * 100).toFixed(1) >= 80) {
        document.getElementById("scoreMsg").textContent += "Almost there. Keep flipping.";
    } else if (Math.round((gotIt / (gotIt + missed)) * 100).toFixed(1) >= 70) {
        document.getElementById("scoreMsg").textContent += "Flip your missed cards again.";
    }
}

function markGot() {
  gotIt += 1;
  current++;
  updateScore();

}

function markMissed() {
  missed += 1;
  current++;
  updateScore();


}

function resetScore() {
  let reset = confirm("Reset your score to 0?")
  if (reset === true){
    gotIt = 0;
    missed = 0;
    document.getElementById("scoreMsg").style.display = ""
    updateScore();
  }
  }


function showCountDown() {
  let date = new Date();
  document.getElementById("countdown").textContent = Math.ceil((EXAM_DATE - date) / (1000 * 60 * 60 * 24)) + "days until exam day" + EXAM_DATE.toLocaleDateString
    ("en-US");
  if (date >= EXAM_DATE) {
    document.getElementById("countdown").textContent = "Exam day is here" + EXAM_DATE.toLocaleDateString("en-US") + " You've got this";
  }
}


//Checkpoint 5

function renderList() {
    document.getElementById("cardList").innerHTML = "";
    for (let i = 0; i < deck.length; i++) {
        let li = document.createElement("li");
        li.textContent = deck[i].question + " [" + deck[i].answer + "]";
        document.getElementById("cardList").appendChild(li);
    }
    document.getElementById("cardCount").textContent = deck.length;
}
function searchDeck() {
    let search = document.getElementById("searchBox").value.toLowerCase();
    let lists = document.getElementsByTagName("li");
// couldn't write it simpler
    for (let i = 0; i < lists.length; i++) {
        if (search.trim() === "") {
            lists[i].classList = "";
            document.getElementById("searchMsg").textContent = "";
        }
        else if (lists[i].textContent.toLowerCase().includes(search.trim())) {
            lists[i].classList = "match";
        } else {
            lists[i].classList = "";
            document.getElementById("searchMsg").textContent = "";
        }
    }
    document.getElementById("searchMsg").textContent = document.getElementsByClassName("match").length + " matches found for " + '"' + search + '"';
}

// Checkpoint 6
function showHint() {
    document.getElementById("hintMsg").textContent = "Tip: copy the code exactly, quotes and all.";
}
function hideHint() {
    document.getElementById("hintMsg").textContent = "";
}
//5A
function showDomain() {
    const objective = document.getElementById("objectiveSelect").value;

    if (objective === "") {
        document.getElementById("domainMsg").textContent = "";
    } else {
        document.getElementById("domainMsg").textContent = "Domain: " + getDomain(objective);
    }
}
//5A,5B,5C
function addCard() {
    const question = document.forms["addForm"].elements["question"].value.trim();
    const answer = document.getElementById("answerInput").value.trim();
    const objective = document.getElementById("objectiveSelect").value;

    try {
        if (question === "") {
            throw new Error("Type a question first.");
        }

        if (answer === "") {
            throw new Error("Type an answer first.");
        }

        if (objective === "") {
            throw new Error("Pick an exam objective.");
        }

        for (let i = 0; i < deck.length; i++) {
            if (deck[i].question.toLowerCase() === question.toLowerCase()) {
                throw new Error("That card is already in your deck.");
                break;
            }
        }

        deck.push(new Card(question, answer, objective));

        document.getElementById("formError").textContent = "";

        document.forms["addForm"].elements["question"].value = "";
        document.getElementById("answerInput").value = "";

        renderList();

    } catch (err) {
        document.getElementById("formError").textContent = err.message;
    } finally {
        document.getElementById("cardCount").textContent = deck.length;
    }

    return false;
}