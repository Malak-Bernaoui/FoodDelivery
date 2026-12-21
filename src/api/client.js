const BASE_URL = 'https://dummyjson.com';

export async function request(path, { method = 'GET', body, token, timeout = 10000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const url = path.startsWith('http') ? path : `${BASE_URL}${path}`;
    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      throw new Error(data?.message || data?.error?.message || `Erreur serveur (${res.status})`);
    }
    return data;
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('Le serveur met trop de temps à répondre.');
    if (e.message === 'Network request failed') throw new Error('Pas de connexion internet.');
    throw e;
  } finally {
    clearTimeout(timer);
  }
}