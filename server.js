// Servidor das salas: repassa as mensagens entre os jogadores
const http = require('http')
const aedes = require('aedes')()
const ws = require('websocket-stream')

const server = http.createServer((req, res) => res.end('Servidor do simulador ligado'))
ws.createServer({ server }, aedes.handle)
server.listen(process.env.PORT || 3000, () => console.log('ligado'))
