const express = require('express');
const router = express.Router();

// ---------- In-memory "database" ----------
let posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"],
  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"],
  },
];

// GET all posts, optionally filter by tag and/or author
// Example: GET /api/posts?tag=japan&author=ravi
router.get('/api/posts', (req, res) => {
  const { tag, author } = req.query;
  let result = [...posts];

  if (tag) {
    result = result.filter(post =>
      post.tags.some(item => item.toLowerCase() === String(tag).toLowerCase())
    );
  }
  if (author) {
    result = result.filter(post =>
      post.author.toLowerCase() === String(author).toLowerCase()
    );
  }

  return res.status(200).json(result);
});

// GET one post
router.get('/api/posts/:id', (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find(item => item.id === id);
  if (!Number.isInteger(id) || !post) {
    return res.status(404).json({ message: 'Post not found' });
  }
  return res.status(200).json(post);
});

// POST create a post
router.post('/api/posts', (req, res) => {
  const { title, content, author, destination, tags } = req.body;
  if (!title || !content || !author || !destination || !Array.isArray(tags)) {
    return res.status(400).json({
      message: 'title, content, author, destination and tags (array) are required',
    });
  }

  const newPost = {
    id: posts.length ? Math.max(...posts.map(post => post.id)) + 1 : 1,
    title,
    content,
    author,
    destination,
    tags,
  };
  posts.push(newPost);
  return res.status(201).json(newPost);
});

// PUT update a post
router.put('/api/posts/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex(item => item.id === id);
  if (!Number.isInteger(id) || index === -1) {
    return res.status(404).json({ message: 'Post not found' });
  }

  const allowedFields = ['title', 'content', 'author', 'destination', 'tags'];
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      if (field === 'tags' && !Array.isArray(req.body.tags)) {
        return res.status(400).json({ message: 'tags must be an array' });
      }
      posts[index][field] = req.body[field];
    }
  }
  return res.status(200).json(posts[index]);
});

// DELETE a post
router.delete('/api/posts/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex(item => item.id === id);
  if (!Number.isInteger(id) || index === -1) {
    return res.status(404).json({ message: 'Post not found' });
  }
  const deletedPost = posts.splice(index, 1)[0];
  return res.status(200).json({ message: 'Post deleted successfully', post: deletedPost });
});

module.exports = router;
