import React, { useEffect, useState } from 'react';
import NewsForm from '../components/NewsForm.jsx';
import NewsList from '../components/NewsList.jsx';

const API_URL = 'http://localhost:4000/api/news';

export default function HomePage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNews = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Не удалось загрузить новости');
      const data = await res.json();
      setNews(data);
    } catch (e) {
      setError(e.message || 'Ошибка при загрузке новостей');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  const handleCreate = async (item) => {
    setError('');
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    if (!res.ok) throw new Error('Не удалось сохранить новость');
    const created = await res.json();
    setNews((prev) => [created, ...prev]);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить эту новость?')) return;
    try {
      setError('');
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        let message = 'Не удалось удалить новость';
        try {
          const data = await res.json();
          if (data?.error) message = data.error;
        } catch {
          // ignore parse error
        }
        throw new Error(message);
      }
      setNews((prev) => prev.filter((n) => n.id !== id));
    } catch (e) {
      setError(e.message || 'Ошибка при удалении новости');
    }
  };

  return (
    <>
      <section className="left-column">
        <NewsForm onCreate={handleCreate} />
      </section>
      <section className="right-column">
        {loading && <div className="info">Загрузка новостей...</div>}
        {error && <div className="error">{error}</div>}
        {!loading && !error && (
          <NewsList items={news} onDelete={handleDelete} showPreviewOnly />
        )}
      </section>
    </>
  );
}


