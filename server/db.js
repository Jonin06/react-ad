import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'news.db');

sqlite3.verbose();
export const db = new sqlite3.Database(dbPath);

export function initDb() {
  db.serialize(() => {
    db.run(
      `CREATE TABLE IF NOT EXISTS news (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        body TEXT NOT NULL,
        author TEXT,
        category TEXT,
        image TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`
    );

    db.get('SELECT COUNT(*) AS count FROM news', (err, row) => {
      if (err) return;
      if (row.count === 0) {
        const stmt = db.prepare(
          'INSERT INTO news (title, body, author, category, image, created_at) VALUES (?, ?, ?, ?, ?, ?)'
        );

        const demo = [
          {
            title: 'Открытие нового культурного центра в Назрани',
            body: 'В Назрани открылся современный культурный центр, где будут проходить выставки местных художников, концерты и образовательные мероприятия для молодежи.',
            author: 'Пресс-служба правительства Ингушетии',
            category: 'Культура',
            image:
              'https://images.pexels.com/photos/3184164/pexels-photo-3184164.jpeg',
            created_at: new Date().toISOString()
          },
          {
            title: 'Развитие туристической инфраструктуры в Джейрахском районе',
            body: 'Власти республики объявили о запуске программы по развитию туристических маршрутов в Джейрахском районе. Планируется создание новых смотровых площадок и туристических троп.',
            author: 'Редакция',
            category: 'Туризм',
            image:
              'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg',
            created_at: new Date().toISOString()
          },
          {
            title: 'Молодёжный форум в Магасе собрал активистов со всей республики',
            body: 'В столице Ингушетии прошёл молодёжный форум, на котором обсудили вопросы образования, цифрового развития и сохранения культурного наследия.',
            author: 'Министерство по делам молодежи',
            category: 'Общество',
            image:
              'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg',
            created_at: new Date().toISOString()
          }
        ];

        for (const n of demo) {
          stmt.run(n.title, n.body, n.author, n.category, n.image, n.created_at);
        }
        stmt.finalize();
      }
    });
  });
}



