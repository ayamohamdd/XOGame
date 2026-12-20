const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const scoreXText = document.getElementById("score-x");
const scoreOText = document.getElementById("score-o");
const scoreDrawText = document.getElementById("score-draw");
const resetScoresBtn = document.getElementById("reset-scores");

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;
let scores = { X: 0, O: 0, draw: 0 };

function handleClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);
  if (gameOver || board[index] !== "") return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());

  const winLine = findWinLine();
  if (winLine) {
    gameOver = true;
    winLine.forEach((i) => cells[i].classList.add("win"));
    statusText.textContent = `Player ${currentPlayer} wins!`;
    addPoint(currentPlayer);
    return;
  }

  if (board.every((value) => value !== "")) {
    gameOver = true;
    statusText.textContent = "It's a draw!";
    addPoint("draw");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function findWinLine() {
  return WIN_LINES.find(
    ([a, b, c]) => board[a] !== "" && board[a] === board[b] && board[a] === board[c]
  );
}

function addPoint(key) {
  scores[key]++;
  updateScoreboard();
}

function updateScoreboard() {
  scoreXText.textContent = scores.X;
  scoreOText.textContent = scores.O;
  scoreDrawText.textContent = scores.draw;
}

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "win");
  });
  statusText.textContent = "Player X's turn";
}

function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  restartGame();
}

cells.forEach((cell) => cell.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restartGame);
resetScoresBtn.addEventListener("click", resetScores);
