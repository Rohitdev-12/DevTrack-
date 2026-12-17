const BASE_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api').replace(/\/$/, '');

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(BASE_URL + path, {
      ...options,
      headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers }
    });
  } catch {
    throw new Error('Cannot reach the API. Check that the backend is running.');
  }
  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message || 'Request failed (' + response.status + ').');
  if (data === null) throw new Error('Unexpected API response.');
  return data;
}
export const api = {
  list: () => request('/issues'),
  create: issue => request('/issues', { method: 'POST', body: JSON.stringify(issue) }),
  update: (id, issue) => request('/issues/' + id, { method: 'PUT', body: JSON.stringify(issue) }),
  remove: id => request('/issues/' + id, { method: 'DELETE' })
};
