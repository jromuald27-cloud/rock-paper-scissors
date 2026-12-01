console.log("Welcome, You !");

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

console.log(getComputerChoice());
// Expected output: "rock", "paper" or "scissors"


function getHumanChoice() {
    let choice = prompt("Enter your choice (rock, paper, or scissors):");
    choice = choice.toLowerCase();
    if (choice === "rock" || choice === "paper" || choice === "scissors") {
        return choice;
    } 
}

console.log(getHumanChoice());
