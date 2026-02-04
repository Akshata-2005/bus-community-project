const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let posts = [];

// Get all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// Create post
app.post("/posts", (req, res) => {
  const post = {
    id: Date.now(),
    destination: req.body.destination,
    story: req.body.story,
    likes: 0,
    comments: []
  };
  posts.push(post);
  res.json(post);
});

// Like post
app.post("/posts/:id/like", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (post) post.likes++;
  res.json(post);
});

// Add comment
app.post("/posts/:id/comment", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (post) post.comments.push(req.body.comment);
  res.json(post);
});

// Delete post (moderation)
app.delete("/posts/:id", (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.json({ success: true });
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
