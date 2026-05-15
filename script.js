const state = {
  players: [],
  currentTurn: 0,
  turnCount: 0,
};

const elements = {
  setup: document.getElementById('setup'),
  game: document.getElementById('game'),
  turnName: document.getElementById('turnName'),
  diceResult: document.getElementById('diceResult'),
  playerStatus: document.getElementById('playerStatus'),
  logBox: document.getElementById('logBox'),
  questionBox: document.getElementById('questionBox'),
};

function startGame() {
  const names = [
    document.getElementById('p1').value.trim(),
    document.getElementById('p2').value.trim(),
    document.getElementById('p3').value.trim(),
    document.getElementById('p4').value.trim(),
  ].filter(Boolean);

  if (names.length === 0) {
    alert('Masukkan setidaknya satu nama pemain untuk memulai.');
    return;
  }

  state.players = names.map((name, index) => ({
    name,
    score: 0,
    position: 0,
    colorClass: `pawn${index + 1}`,
  }));
  state.currentTurn = 0;
  state.turnCount = 1;

  elements.setup.classList.add('hidden');
  elements.game.classList.remove('hidden');
  elements.questionBox.classList.add('hidden');
  elements.diceResult.textContent = '-';
  renderTurn();
  renderPlayerStatus();
  renderLog(`Permainan dimulai dengan ${state.players.length} pemain.`);
}

function rollDice() {
  if (!state.players.length) return;

  const roll = Math.floor(Math.random() * 6) + 1;
  const player = state.players[state.currentTurn];

  player.position += roll;
  player.score += roll;

  elements.diceResult.textContent = roll;
  renderLog(`${player.name} melempar dadu dan mendapat ${roll}.`);
  renderPlayerStatus();

  state.currentTurn = (state.currentTurn + 1) % state.players.length;
  state.turnCount += 1;
  renderTurn();
}

function renderTurn() {
  if (!state.players.length) return;
  elements.turnName.textContent = state.players[state.currentTurn].name;
}

function renderPlayerStatus() {
  if (!state.players.length) return;

  elements.playerStatus.innerHTML = state.players
    .map(player => {
      return `<div class="player-card ${player.colorClass}">
        ${player.name}: Posisi ${player.position}, Skor ${player.score}
      </div>`;
    })
    .join('');
}

function renderLog(message) {
  const line = document.createElement('div');
  line.textContent = message;
  elements.logBox.prepend(line);
}

window.startGame = startGame;
window.rollDice = rollDice;
