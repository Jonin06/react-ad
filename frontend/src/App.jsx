import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import NewsDetailsPage from './pages/NewsDetailsPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <div>
            <h1>Новости Ингушетии</h1>
            <p className="subtitle">
              Актуальные события, аналитика и важные сообщения из республики
            </p>
          </div>
        </header>

        <main className="main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/news/:id" element={<NewsDetailsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}


