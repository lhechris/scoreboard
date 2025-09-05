const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const app = express();

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

let scoreData = {
  team1: { name: 'AS Labarthe', score: 0 },
  team2: { name: 'Lezat', score: 0 },
  timer: { running: false, time: 600 },
  period : 1

};

wss.on('connection', (ws) => {
  ws.send(JSON.stringify(scoreData));

  ws.on('message', (message) => {
    const data = JSON.parse(message);
    scoreData = data;
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(scoreData));
      }
    });
  });
});

setInterval(() => {
    if (scoreData.timer.running) {
        scoreData.timer.time--;
        if (scoreData.timer.time <= 0) {
            scoreData.timer.time = 0;
            scoreData.timer.running = false;
        }
        broadcast(scoreData);
  }
}, 1000)

function broadcast(data) {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}



app.use(express.static('public'));

server.listen(3000, () => {
  console.log('Serveur WebSocket sur http://localhost:3000');
});


