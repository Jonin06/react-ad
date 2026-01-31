import React, { useState } from 'react';

const initialState = {
  title: '',
  body: '',
  author: '',
  category: '',
  image: ''
};

export default function NewsForm({ onCreate }) {
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) {
      setError('Заполните заголовок и текст новости');
      return;
    }
    try {
      setSubmitting(true);
      setError('');
      await onCreate(form);
      setForm(initialState);
    } catch (err) {
      setError(err.message || 'Ошибка при создании новости');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-card">
      <h2>Добавить новость</h2>
      <p className="form-subtitle">
        Заполните форму, чтобы опубликовать новую новость о событиях в Ингушетии.
      </p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit} className="news-form">
        <label className="field">
          <span>Заголовок *</span>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Например: Открытие нового культурного центра в Назрани"
          />
        </label>

        <label className="field">
          <span>Краткий текст / описание *</span>
          <textarea
            name="body"
            value={form.body}
            onChange={handleChange}
            rows={5}
            placeholder="Основная информация о событии, месте, времени и участниках"
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Автор</span>
            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Имя автора или редакции"
            />
          </label>

          <label className="field">
            <span>Категория</span>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Политика, культура, спорт и т.д."
            />
          </label>
        </div>

        <label className="field">
          <span>Ссылка на изображение</span>
          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="https://..."
          />
        </label>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Публикация...' : 'Опубликовать новость'}
        </button>
      </form>
    </div>
  );
}



