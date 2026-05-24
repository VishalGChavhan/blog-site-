const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /auth/login
router.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('login', { title: 'Sign In' });
});

// POST /auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      req.session.error = 'Please fill in all fields.';
      return res.redirect('/auth/login');
    }
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      req.session.error = 'Invalid email or password.';
      return res.redirect('/auth/login');
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      req.session.error = 'Invalid email or password.';
      return res.redirect('/auth/login');
    }
    req.session.regenerate((err) => {
      if (err) throw err;
      req.session.user = {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        bio: user.bio,
        avatar: user.avatar
      };
      req.session.success = `Welcome back, ${user.username}!`;
      const redirect = user.role === 'admin' ? '/admin' : '/';
      res.redirect(redirect);
    });
  } catch (err) {
    console.error(err);
    req.session.error = 'Something went wrong. Please try again.';
    res.redirect('/auth/login');
  }
});

// GET /auth/register
router.get('/register', (req, res) => {
  if (req.session.user) return res.redirect('/');
  res.render('register', { title: 'Create Account' });
});

// POST /auth/register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;
    if (!username || !email || !password || !confirmPassword) {
      req.session.error = 'Please fill in all fields.';
      return res.redirect('/auth/register');
    }
    if (password !== confirmPassword) {
      req.session.error = 'Passwords do not match.';
      return res.redirect('/auth/register');
    }
    if (password.length < 6) {
      req.session.error = 'Password must be at least 6 characters.';
      return res.redirect('/auth/register');
    }
    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase().trim() }, { username: username.trim() }]
    });
    if (existingUser) {
      req.session.error = 'An account with that email or username already exists.';
      return res.redirect('/auth/register');
    }
    const user = await User.create({
      username: username.trim(),
      email: email.toLowerCase().trim(),
      password
    });
    req.session.regenerate((err) => {
      if (err) throw err;
      req.session.user = {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        bio: user.bio,
        avatar: user.avatar
      };
      req.session.success = `Welcome to the blog, ${user.username}!`;
      res.redirect('/');
    });
  } catch (err) {
    console.error(err);
    req.session.error = 'Registration failed. Please try again.';
    res.redirect('/auth/register');
  }
});

// POST /auth/logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error(err);
    res.redirect('/');
  });
});

module.exports = router;
