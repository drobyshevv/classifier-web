import React, { useState } from "react";

/**
 * ArticleCard:
 * - item: объект статьи как приходит от бэкенда
 * Показывает title, authors, year, краткое описание (abstractRu).
 *
 * abstractRu может содержать HTML — показываем его через dangerouslySetInnerHTML.
 * Если ты боишься XSS, нужно санитизировать на бэкенде или добавить DOMPurify на фронте.
 */
export default function ArticleCard({ item }) {
  const [open, setOpen] = useState(false);

  const title = item.titleRu || item.title || "Без названия";
  const authors = Array.isArray(item.authors) ? item.authors.join(", ") : (item.authors || "—");
  const year = item.year || "—";
  const docId = item.documentId || "—";
  const score = (typeof item.relevanceScore !== "undefined" && item.relevanceScore !== null)
    ? Number(item.relevanceScore).toFixed(3)
    : null;

  // Абстракт: оставляем HTML как есть. Если вдруг backend вернёт null/other, приводим к строке.
  const abstractHtml = item.abstractRu || item.abstract || "";

  return (
    <article className="card">
      <div className="card-left">
        <h3 className="card-title">{title}</h3>
        <div className="card-meta">{authors} • {year}</div>

        <div className={`card-abstract ${open ? "open" : ""}`}>
          <div dangerouslySetInnerHTML={{ __html: abstractHtml }} />
        </div>

        <div className="card-actions">
          <button className="link" onClick={() => setOpen(v => !v)}>
            {open ? "Свернуть" : "Читать описание"}
          </button>

          {score && <div className="score">Score: <strong>{score}</strong></div>}
        </div>
      </div>

      <div className="card-right">
        <div className="id">ID</div>
        <div className="docid">{docId}</div>
      </div>
    </article>
  );
}
