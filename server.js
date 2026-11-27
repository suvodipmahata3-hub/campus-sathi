const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
app.use(cors());
app.use(express.json());

let DB_FILE = 'db.json';
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ present: 0, total: 0, lostItems: [], orders: [] }));
}
function getDB() { return JSON.parse(fs.readFileSync(DB_FILE)); }
function saveDB(data) { fs.writeFileSync(DB_FILE, JSON.stringify(data)); }

app.get('/', (req, res) => { res.send('Campus Saathi Backend Cholche'); });

app.get('/attendance', (req, res) => {
  let db = getDB();
  let percent = db.total === 0 ? 0 : Math.round(db.present / db.total * 100);
  res.json({ present: db.present, total: db.total, percent: percent });
});

app.post('/attendance', (req, res) => {
  let db = getDB();
  db.total++;
  if (req.body.isPresent) db.present++;
  saveDB(db);
  res.json({ message: 'Save hoye geche!', present: db.present, total: db.total });
});

app.get('/lost', (req, res) => { res.json(getDB().lostItems); });

app.post('/lost', (req, res) => {
  let db = getDB();
  db.lostItems.unshift({ item: req.body.item, place: req.body.place });
  saveDB(db);
  res.json({ message: 'Post hoye geche!' });
});

app.listen(3000, () => { console.log('Backend cholche: http://localhost:3000'); });