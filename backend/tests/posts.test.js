const request = require('supertest');

jest.mock('../models/Post', () => ({
  find: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn(),
}));

const Post = require('../models/Post');
const app = require('../app');

describe('Blog API', () => {
  afterEach(() => jest.clearAllMocks());

  test('GET /api/health returns ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /api/posts returns list of posts', async () => {
    Post.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue([{ _id: '1', title: 'Hello', content: 'World' }]),
    });
    const res = await request(app).get('/api/posts');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe('Hello');
  });

  test('POST /api/posts creates a post', async () => {
    Post.create.mockResolvedValue({ _id: '2', title: 'New', content: 'Body', author: 'Me' });
    const res = await request(app)
      .post('/api/posts')
      .send({ title: 'New', content: 'Body', author: 'Me' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('New');
  });

  test('POST /api/posts without title returns 400', async () => {
    const res = await request(app).post('/api/posts').send({ content: 'No title' });
    expect(res.statusCode).toBe(400);
  });

  test('GET /api/posts/:id returns 404 when missing', async () => {
    Post.findById.mockResolvedValue(null);
    const res = await request(app).get('/api/posts/abc');
    expect(res.statusCode).toBe(404);
  });

  test('DELETE /api/posts/:id deletes a post', async () => {
    Post.findByIdAndDelete.mockResolvedValue({ _id: '1' });
    const res = await request(app).delete('/api/posts/1');
    expect(res.statusCode).toBe(200);
  });
});
