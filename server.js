const express = require('express')
const fs = require('fs')
const path = require('path')
const app = express()

app.use(express.json())
app.use(express.static('public'))

const DB = path.join(__dirname, 'data.json')

function readDB() {
  try { return JSON.parse(fs.readFileSync(DB, 'utf8')) }
  catch { return { calls: [] } }
}

function writeDB(data) {
  fs.writeFileSync(DB, JSON.stringify(data, null, 2))
}

// Auth simples por PIN
const USERS = {
  'gestor': { pin: '0000', role: 'gestor', name: 'Gestor' },
  'c1':     { pin: '1111', role: 'closer', name: 'Closer 1 · Consultivo' },
  'c2':     { pin: '2222', role: 'closer', name: 'Closer 2 · Fechamento' },
  'c3':     { pin: '3333', role: 'closer', name: 'Closer 3 · Reativação' },
}

app.post('/api/login', (req, res) => {
  const { user, pin } = req.body
  const u = USERS[user]
  if (!u || u.pin !== pin) return res.status(401).json({ error: 'Usuário ou PIN inválido' })
  res.json({ user, role: u.role, name: u.name })
})

app.get('/api/calls', (req, res) => {
  const { user, role } = req.query
  const db = readDB()
  if (role === 'gestor') return res.json(db.calls)
  const closer = user?.toUpperCase()
  res.json(db.calls.filter(c => c.closer === closer))
})

app.post('/api/calls', (req, res) => {
  const db = readDB()
  const call = { ...req.body, id: Date.now() }
  db.calls.push(call)
  writeDB(db)
  res.json({ ok: true, call })
})

app.delete('/api/calls', (req, res) => {
  writeDB({ calls: [] })
  res.json({ ok: true })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log('Emagridez app rodando na porta', PORT))
