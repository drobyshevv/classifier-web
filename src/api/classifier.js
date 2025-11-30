// Базовый URL можно переопределить через Vite env variable VITE_API_BASE_URL
const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

/**
 * Делает GET-запрос к /v1/semantic/articles
 * Возвращает распарсенный JSON.
 * Бросает Error в случае non-2xx или ошибки сети.
 */
export async function searchArticles(query, maxResults = 10) {
  const q = encodeURIComponent(query);
  const m = encodeURIComponent(maxResults);
  const url = `${BASE}/v1/semantic/articles?query=${q}&max_results=${m}`;

  let res;
  try {
    res = await fetch(url, { method: "GET" });
  } catch (err) {
    // ошибка сети / CORS
    throw new Error(`Load failed: ${err.message || err}`);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}${text ? `: ${text}` : ""}`);
  }

  // Попытка распарсить JSON
  try {
    return await res.json();
  } catch (err) {
    throw new Error("Invalid JSON in response");
  }
}
