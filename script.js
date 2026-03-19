let players = [];
let roles = [];
let currentIndex = 0;

// Add player
function addPlayer() {
  const input = document.getElementById("nameInput");
  const name = input.value.trim();

  if (name !== "") {
    players.push(name);
    input.value = "";
    updateList();
  }
}

// Update player list
function updateList() {
  const list = document.getElementById("playerList");
  list.innerHTML = "";
  players.forEach(p => {
    list.innerHTML += "<li>" + p + "</li>";
  });
}

// Start game
function startGame() {
  if (players.length < 5) {
    alert("Need at least 5 players!");
    return;
  }

  roles = Array(players.length).fill("survivor");

  let killerIndex = Math.floor(Math.random() * players.length);
  roles[killerIndex] = "killer";

  currentIndex = 0;

  document.getElementById("setup").style.display = "none";
  document.getElementById("game").style.display = "block";

  showTurn();
}

// Show whose turn
function showTurn() {
  document.getElementById("roleText").innerText = "";
  document.getElementById("turnText").innerText =
    players[currentIndex] + ", take the phone";
}

// Reveal role
function revealRole() {
  let role = roles[currentIndex];

  if (role === "killer") {
    document.getElementById("roleText").innerText =
      "You are the KILLER 😈";
  } else {
    document.getElementById("roleText").innerText =
      "You are a SURVIVOR 😇";
  }
}

// Next player
function nextPlayer() {
  currentIndex++;

  if (currentIndex >= players.length) {
    document.getElementById("turnText").innerText =
      "All roles assigned! Start the game 👀";
    document.getElementById("roleText").innerText = "";
    return;
  }

  showTurn();
}
