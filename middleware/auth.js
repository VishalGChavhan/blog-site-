// Guard: user must be logged in
exports.isLoggedIn = (req, res, next) => {
  if (req.session && req.session.user) return next();
  req.session.error = 'Please log in to access that page.';
  res.redirect('/auth/login');
};

// Guard: user must be an admin
exports.isAdmin = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === 'admin') return next();
  req.session.error = 'You do not have permission to access that area.';
  res.redirect('/');
};