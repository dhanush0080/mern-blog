const express = require('express');
const cors = require('cors');
const postRoutes = require('./routes/posts');

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/posts', postRoutes);

module.exports = app;
