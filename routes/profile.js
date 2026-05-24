const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Post = require('../models/Post');
const { isLoggedIn } = require('../middleware/auth');

// GET /profile
router.get('/', isLoggedIn, async (req, res) => {
  try {
    const user = await User.findById(req.session.user._id).lean();
    if (!user) {
      req.session.destroy();
      return res.redirect('/auth/login');
    }
    const posts = await Post.find({ author: user._id })
      .sort({ createdAt: -1 })
      .select('title slug published createdAt readTime')
      .lean();

    res.render('profile', { title: 'My Profile', user, posts });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { title: 'Error', message: err.message });
  }
});

// POST /profile/update
router.post('/update', isLoggedIn, async (req, res) => {
  try {
    const { bio } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.session.user._id,
      { bio: bio ? bio.substring(0, 300) : '' },
      { new: true }
    );
    // Refresh session user
    req.session.user.bio = updated.bio;
    req.session.success = 'Profile updated successfully.';
    res.redirect('/profile');
  } catch (err) {
    console.error(err);
    req.session.error = 'Failed to update profile.';
    res.redirect('/profile');
  }
});

module.exports = router;
