const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');
const { isLoggedIn, isAdmin } = require('../middleware/auth');

// All admin routes require login + admin role
router.use(isLoggedIn, isAdmin);

// GET /admin — Dashboard
router.get('/', async (req, res) => {
  try {
    const [posts, userCount] = await Promise.all([
      Post.find().populate('author', 'username').sort({ createdAt: -1 }).lean(),
      User.countDocuments()
    ]);
    const publishedCount = posts.filter(p => p.published).length;
    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      posts,
      userCount,
      publishedCount,
      draftCount: posts.length - publishedCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { title: 'Error', message: err.message });
  }
});

// GET /admin/posts/new
router.get('/posts/new', (req, res) => {
  res.render('admin/new-post', { title: 'New Post' });
});

// POST /admin/posts
router.post('/posts', async (req, res) => {
  try {
    const { title, content, excerpt, tags, coverImage, published } = req.body;
    const tagsArray = tags ? tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean) : [];
    await Post.create({
      title,
      content,
      excerpt: excerpt || '',
      tags: tagsArray,
      coverImage: coverImage || '',
      published: published === 'on',
      author: req.session.user._id
    });
    req.session.success = 'Post created successfully!';
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    req.session.error = 'Failed to create post: ' + err.message;
    res.redirect('/admin/posts/new');
  }
});

// GET /admin/posts/:id/edit
router.get('/posts/:id/edit', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).lean();
    if (!post) return res.status(404).render('404', { title: 'Not Found' });
    res.render('admin/edit-post', { title: 'Edit Post', post });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { title: 'Error', message: err.message });
  }
});

// PUT /admin/posts/:id
router.put('/posts/:id', async (req, res) => {
  try {
    const { title, content, excerpt, tags, coverImage, published } = req.body;
    const tagsArray = tags ? tags.split(',').map(t => t.trim().toLowerCase()).filter(Boolean) : [];
    await Post.findByIdAndUpdate(req.params.id, {
      title,
      content,
      excerpt: excerpt || '',
      tags: tagsArray,
      coverImage: coverImage || '',
      published: published === 'on'
    });
    req.session.success = 'Post updated successfully!';
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    req.session.error = 'Failed to update post.';
    res.redirect(`/admin/posts/${req.params.id}/edit`);
  }
});

// DELETE /admin/posts/:id
router.delete('/posts/:id', async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    req.session.success = 'Post deleted.';
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    req.session.error = 'Failed to delete post.';
    res.redirect('/admin');
  }
});

// POST /admin/posts/:id/toggle — Toggle published status
router.post('/posts/:id/toggle', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Not found' });
    post.published = !post.published;
    await post.save();
    req.session.success = `Post ${post.published ? 'published' : 'unpublished'}.`;
    res.redirect('/admin');
  } catch (err) {
    console.error(err);
    req.session.error = 'Failed to toggle post status.';
    res.redirect('/admin');
  }
});

module.exports = router;
