import express from 'express';
import cors from 'cors';
import { db, initDb } from './db.js';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

initDb();

app.get('/api/news', (req, res) => {
  db.all('SELECT * FROM news ORDER BY datetime(created_at) DESC', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Ошибка при получении новостей' });
    }
    res.json(rows);
  });
});

app.post('/api/news', (req, res) => {
  const { title, body, author, category, image } = req.body || {};
  if (!title || !body) {
    return res.status(400).json({ error: 'Требуются заголовок и текст новости' });
  }

  const created_at = new Date().toISOString();
  const sql =
    'INSERT INTO news (title, body, author, category, image, created_at) VALUES (?, ?, ?, ?, ?, ?)';
  const params = [title, body, author || '', category || '', image || '', created_at];

  db.run(sql, params, function (err) {
    if (err) {
      return res.status(500).json({ error: 'Ошибка при сохранении новости' });
    }
    res.status(201).json({
      id: this.lastID,
      title,
      body,
      author: author || '',
      category: category || '',
      image: image || '',
      created_at
    });
  });
});

app.get('/api/news/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM news WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Ошибка при получении новости' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Новость не найдена' });
    }
    res.json(row);
  });
});

app.delete('/api/news/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM news WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Ошибка при удалении новости' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Новость не найдена' });
    }
    res.status(204).end();
  });
});

app.listen(PORT, () => {
  console.log(`API server is running on http://localhost:${PORT}`);
});


