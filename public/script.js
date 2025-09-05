const ws = new WebSocket(`ws://${location.host}`);

let duree_quart_temp = 420; //10 min

let scoreData = {
  team1: { name: 'AS Labarthe', score: 0 },
  team2: { name: 'Équipe B', score: 0 },
  timer: {
    running: false,
    time: duree_quart_temp
  },
  period : 1
};

ws.onmessage = (event) => {
  scoreData = JSON.parse(event.data);
  updateDisplay();

};

function updateDisplay() {
  if (document.getElementById('team1-name')) {
    document.getElementById('team1-name').textContent = scoreData.team1.name;
    document.getElementById('team2-name').textContent = scoreData.team2.name;
  }

  if (document.getElementById('team1-score')) {
    document.getElementById('team1-score').textContent = scoreData.team1.score;
  }

  if (document.getElementById('team2-score')) {
    document.getElementById('team2-score').textContent = scoreData.team2.score;
  }

  if (document.getElementById('timer-display')) {
    document.getElementById('timer-display').textContent = formatTime(scoreData.timer.time);
  }


  if (document.getElementById('team1-name-input')) {
    document.getElementById('team1-name-input').value = scoreData.team1.name;
    document.getElementById('team2-name-input').value = scoreData.team2.name;
  }

  if (document.getElementById('period')) {
    document.getElementById('period').textContent = scoreData.period;
  }


}

function updateNames() {
  
  scoreData.team1.name = document.getElementById('team1-name-input').value;
  scoreData.team2.name = document.getElementById('team2-name-input').value;
  sendUpdate();
}


function changeScore(team, delta) {
  scoreData[team].score = Math.max(0, scoreData[team].score + delta);
  sendUpdate();
}

function resetScores() {
  scoreData.team1.score = 0;
  scoreData.team2.score = 0;
  sendUpdate();
}

function formatTime(seconds) {
  const min = String(Math.floor(seconds / 60)).padStart(2, '0');
  const sec = String(seconds % 60).padStart(2, '0');
  return `${min}:${sec}`;
}


function startTimer() {
  scoreData.timer.running = true;
  sendUpdate();
}

function pauseTimer() {
  scoreData.timer.running = false;
  sendUpdate();
}

function resetTimer() {
  scoreData.timer.running = false;
  scoreData.timer.time = duree_quart_temp;
  sendUpdate();
}

function newPeriod() {
  scoreData.period++;
  scoreData.timer.time = duree_quart_temp;
  scoreData.timer.running=false;
  sendUpdate();
}

function resetPeriod() {
  scoreData.period = 1;
  sendUpdate();
}



function sendUpdate() {
  ws.send(JSON.stringify(scoreData));
  updateDisplay();
}



