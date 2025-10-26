const express = require('express');
const cors = require('cors');
const tracks = require('./data/tracks.json');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/tracks', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  if (q) {
    const filtered = tracks.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.artist.toLowerCase().includes(q)
    );
    return res.json(filtered);
  }
  res.json(tracks);
});

app.get('/api/tracks/:id', (req, res) => {
  const id = Number(req.params.id);
  const track = tracks.find(t => t.id === id);
  if (!track) return res.status(404).json({error: 'Not found'});
  res.json(track);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
