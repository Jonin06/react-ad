import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const API_URL = 'http://localhost:4000/api/news';

function formatDate(value) {
  try {
    const d = new Date(value);
    return d.toLocaleString('ru-RU', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return value;
  }
}

export default function NewsDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('Новость не найдена');
        const data = await res.json();
        setItem(data);
      } catch (e) {
        setError(e.message || 'Ошибка при загрузке новости');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading) {
    return <div className="info">Загрузка новости...</div>;
  }

  if (error) {
    return (
      <div className="info">
        <p>{error}</p>
        <button className="link-button" onClick={() => navigate('/')}>
          Вернуться к списку новостей
        </button>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="info">
        Новость не найдена.{' '}
        <button className="link-button" onClick={() => navigate('/')}>
          На главную
        </button>
      </div>
    );
  }

  return (
    <section className="details-page">
      <button className="link-button" onClick={() => navigate('/')}>
        ← Все новости
      </button>

      <article className="news-details-card">
        <div className="news-meta">
          <span className="news-date">{formatDate(item.created_at)}</span>
          {item.category && <span className="news-category">{item.category}</span>}
          {item.author && <span className="news-author">Автор: {item.author}</span>}
        </div>

        <h2 className="news-title details-title">{item.title}</h2>

        {item.image && (
          <div className="details-image-wrapper">
            <img src={item.image} alt={item.title} className="details-image" />
          </div>
        )}

        <p className="news-text details-text">{item.body}</p>
      </article>
    </section>
  );
}



