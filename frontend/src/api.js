const BASE =
  (typeof window !== 'undefined' && window.__API_URL__) ||
  import.meta.env.VITE_API_URL ||
  'http://localhost:5000';

const API = `${BASE.replace(/\/$/, '')}/api/posts`;

async function handle(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const fetchPosts = () => fetch(API).then(handle);

export const createPost = (post) =>
  fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post),
  }).then(handle);

export const deletePost = (id) => fetch(`${API}/${id}`, { method: 'DELETE' }).then(handle);
