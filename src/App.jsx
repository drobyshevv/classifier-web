import React, { useState } from "react";
import { searchArticles } from "./api/classifier";
import ArticleCard from "./components/ArticleCard";

export default function App() {
  const [query, setQuery] = useState("нейронные сети");
  const [maxResults, setMaxResults] = useState(10);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [totalFound, setTotalFound] = useState(null);
  const [error, setError] = useState(null);

  async function onSearch(e) {
    if (e) e.preventDefault();
    setError(null);
    setLoading(true);
    setResults([]);
    setTotalFound(null);

    try {
      const data = await searchArticles(query, maxResults);
      // логируем полный ответ — удобно для отладки
      console.info("Ответ от бэкенда:", data);

      // Ожидаем { results: [...], totalFound?: number } (как у тебя в curl)
      const items = Array.isArray(data.results) ? data.results : [];
      setResults(items);
      setTotalFound(typeof data.totalFound === "number" ? data.totalFound : items.length);
    } catch (err) {
      console.error("Ошибка при запросе:", err);
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Поиск статей</h1>
        <p className="subtitle">Введите тему (например «нейронные сети») — сервис вернёт от 1 до 50 статей</p>
      </header>

      <main className="container">
        <form className="controls" onSubmit={onSearch}>
          <div className="control-left">
            <label className="label">Тема</label>
            <input
              className="input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Например: нейронные сети"
            />
          </div>

          <div className="control-right">
            <label className="label">Макс результатов</label>
            <select className="select" value={maxResults} onChange={e => setMaxResults(Number(e.target.value))}>
              {Array.from({length:50},(_,i)=>i+1).map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            <button className="btn" type="submit" disabled={loading}>{loading ? "Поиск..." : "Найти"}</button>
          </div>
        </form>

        <div className="meta">
          <div>{totalFound != null ? `Найдено: ${totalFound}` : ""}</div>
          <div className="error">{error ? `Ошибка: ${error}` : ""}</div>
        </div>

        <section className="results">
          {loading && <div className="hint">Загрузка...</div>}
          {!loading && results.length === 0 && totalFound === null && <div className="hint">Нажмите «Найти» для запроса.</div>}
          {!loading && results.length === 0 && totalFound !== null && <div className="hint">Ничего не найдено.</div>}

          <div className="list">
            {results.map((it) => (
              <ArticleCard key={it.documentId || `${it.titleRu}-${Math.random()}`} item={it} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
