const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// GET / — Home: list published posts
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 6;
    const skip = (page - 1) * limit;
    const tag = req.query.tag || null;
    const query = { published: true };
    if (tag) query.tags = tag;

    const [posts, total] = await Promise.all([
      Post.find(query).populate('author', 'username').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Post.countDocuments(query)
    ]);

    const totalPages = Math.ceil(total / limit);
    res.render('home', { title: 'Home', posts, page, totalPages, tag });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { title: 'Error', message: err.message });
  }
});

// GET /post/:slug — Single post
router.get('/post/:slug', async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug, published: true })
      .populate('author', 'username bio avatar')
      .lean();
    if (!post) return res.status(404).render('404', { title: 'Post Not Found' });

    // Related posts by shared tags
    const related = await Post.find({
      _id: { $ne: post._id },
      published: true,
      tags: { $in: post.tags }
    }).limit(3).select('title slug excerpt createdAt').lean();

    res.render('post', { title: post.title, post, related });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { title: 'Error', message: err.message });
  }
});

// GET /about
router.get('/about', (req, res) => {
  res.render('about', { title: 'About' });
});

module.exports = router;
