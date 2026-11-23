"use strict";

const EXAM_DATE = new Date("2026, 10, 25");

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
}

function getDomain(objective) {
 switch(objective.charAt(0)) {
   case "1" : return "Operators, Methods, and Keywords";
   case "2" : return "Variables, Data Types, and Functions";
   case "3" : return "Decisions and Loops";
   case "4" : return "Document Object Model";
   case "5" : return "HTML Forms";
   default : return "Unknown Domain";   
 }
}



function card(question, answer, objective) {
    this.question = question;
    this.answer = answer;
    this.objective = objective;
    this.getLabel = function() { 
      return "Objective " + this.objective + " | " + getDomain(objective);
    }
}


let deck = [
new card('"5" + 3', "53", "1.1"),
new card("2","let a = 5; let b = a++; what is the value of b?", "5", "1.1"),
new card("3","typeof null", "object", "2.1"),
new card("4","typeof NaN", "number", "2.1"),
new card("5",'"5" == 5', "true", "3.1"),
new card("6",'"5" === 5', "false", "3.1"),
new card("7","NaN === NaN", "false", "3.1"),
new card("8",'(parseInt("3.9"))', "3", "2.1"),
new card("9","(2.5).toFixed(1) returns what type?", "string", "2.1"),
new card("10","Math.round(-2.5)", "-2", "2.1")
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