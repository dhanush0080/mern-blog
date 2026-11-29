import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchPosts, createPost, deletePost } from './api.js';

export default function App() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ title: '', author: '', content: '' });

  const { data: posts = [], isLoading, isError, error } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  const addMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      setForm({ title: '', author: '', content: '' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    addMutation.mutate(form);
  };

  return (
    <div className="container">
      <h1>MERN Blog - CI/CD Demo</h1>

      <form className="card" onSubmit={handleSubmit}>
        <h2>Create a post</h2>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input name="author" placeholder="Author" value={form.author} onChange={handleChange} />
        <textarea
          name="content"
          placeholder="Write something..."
          rows="4"
          value={form.content}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={addMutation.isPending}>
          {addMutation.isPending ? 'Publishing...' : 'Publish'}
        </button>
        {addMutation.isError && <p className="error">{addMutation.error.message}</p>}
      </form>

      <h2>All posts</h2>
      {isLoading && <p>Loading...</p>}
      {isError && <p className="error">Could not load posts: {error.message}</p>}
      {!isLoading && !isError && posts.length === 0 && <p>No posts yet.</p>}

      {posts.map((post) => (
        <article className="card" key={post._id}>
          <h3>{post.title}</h3>
          <small>
            by {post.author || 'Anonymous'} · {new Date(post.createdAt).toLocaleString()}
          </small>
          <p>{post.content}</p>
          <button className="danger" onClick={() => deleteMutation.mutate(post._id)}>
            Delete
          </button>
        </article>
      ))}
    </div>
  );
}
