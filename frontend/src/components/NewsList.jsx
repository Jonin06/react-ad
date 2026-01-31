import React from 'react';
import { useNavigate } from 'react-router-dom';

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

function getPreviewText(body) {
  if (!body) return '';
  if (body.length <= 160) return body;
  return `${body.slice(0, 160).trim()}…`;
}

export default function NewsList({ items, onDelete, showPreviewOnly = false }) {
  const navigate = useNavigate();

  if (!items || items.length === 0) {
    return <div className="info">Пока нет опубликованных новостей.</div>;
  }

  return (
    <div className="news-list">
      {items.map((n) => (
        <article key={n.id} className="news-card">
          <div className="news-content wide">
            <div className="news-meta">
              <span className="news-date">{formatDate(n.created_at)}</span>
              {n.category && <span className="news-category">{n.category}</span>}
              {n.author && <span className="news-author">Автор: {n.author}</span>}
            </div>
            <div className="news-main-row">
              <div className="news-main-text">
                <button
                  className="news-title-button"
                  type="button"
                  onClick={() => navigate(`/news/${n.id}`)}
                >
                  {n.title}
                </button>
                {!showPreviewOnly && <p className="news-text">{n.body}</p>}
                {showPreviewOnly && (
                  <p className="news-text muted">{getPreviewText(n.body)}</p>
                )}
              </div>
              <div className="news-actions">
                {n.image && (
                  <div className="news-thumb-wrapper">
                    <img src={n.image} alt={n.title} className="news-thumb" />
                  </div>
                )}
                <button
                  type="button"
                  className="link-button danger"
                  onClick={() => onDelete && onDelete(n.id)}
                >
                  Удалить
                </button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

