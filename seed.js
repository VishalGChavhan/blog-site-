/**
 * seed.js — Populate the database with sample data for first-run setup.
 * Usage: npm run seed
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User     = require('./models/User');
const Post     = require('./models/Post');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/personalblog';

const users = [
  {
    username: 'admin',
    email:    'admin@blog.com',
    password: 'admin123',
    role:     'admin',
    bio:      'Blog administrator and lead writer. Passionate about web development, open source, and clean code.',
  },
  {
    username: 'johndoe',
    email:    'john@example.com',
    password: 'password123',
    role:     'user',
    bio:      'Full-stack developer and occasional blogger. Loves coffee and late-night coding sessions.',
  },
];

const postTemplates = [
  {
    title:   'Getting Started with Node.js and Express',
    excerpt: 'A beginner-friendly guide to building your first web server with Node.js and Express.',
    content: `<p>Node.js has revolutionised server-side JavaScript development, and Express is the most popular framework built on top of it. In this guide, we'll walk through setting up a basic web server from scratch.</p>

<h2>Prerequisites</h2>
<p>Before we begin, make sure you have Node.js (v18 or higher) installed on your machine. You can download it from <a href="https://nodejs.org">nodejs.org</a>.</p>

<h2>Setting Up the Project</h2>
<p>Start by creating a new directory and initialising a Node.js project:</p>
<pre><code>mkdir my-app
cd my-app
npm init -y
npm install express</code></pre>

<h2>Creating Your First Server</h2>
<p>Create a file called <code>app.js</code> and add the following:</p>
<pre><code>const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});</code></pre>

<p>Run it with <code>node app.js</code> and visit <code>http://localhost:3000</code> in your browser. You should see "Hello, World!".</p>

<h2>Adding Routes</h2>
<p>Express makes it easy to define routes for different HTTP methods and paths. You can use <code>app.get()</code>, <code>app.post()</code>, <code>app.put()</code>, and <code>app.delete()</code> to handle different types of requests.</p>

<blockquote>Express is minimal and flexible — it gives you the tools you need without getting in your way.</blockquote>

<p>With just a few lines of code, you have a fully functional web server. From here, you can add middleware, connect to a database, and build out a complete application.</p>`,
    tags:      ['nodejs', 'express', 'javascript', 'tutorial'],
    published: true,
  },
  {
    title:   'Understanding MongoDB and Mongoose',
    excerpt: 'Learn how to model your data with Mongoose schemas and interact with MongoDB in a Node.js application.',
    content: `<p>MongoDB is a document-oriented NoSQL database that stores data in flexible, JSON-like documents. Mongoose is an elegant ODM (Object Data Modelling) library for MongoDB and Node.js.</p>

<h2>Why Mongoose?</h2>
<p>While you can interact with MongoDB directly using the native driver, Mongoose provides a higher-level abstraction with schemas, validation, middleware, and more. It makes your code more predictable and easier to maintain.</p>

<h2>Defining a Schema</h2>
<pre><code>const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name:  { type: String, required: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model('User', userSchema);
module.exports = User;</code></pre>

<h2>CRUD Operations</h2>
<p>Mongoose makes CRUD operations straightforward:</p>
<pre><code>// Create
const user = await User.create({ name: 'Alice', email: 'alice@example.com' });

// Read
const users = await User.find({});
const user  = await User.findById(id);

// Update
await User.findByIdAndUpdate(id, { name: 'Bob' });

// Delete
await User.findByIdAndDelete(id);</code></pre>

<p>Mongoose's query API is chainable and expressive, making it easy to build complex queries with filtering, sorting, and pagination.</p>`,
    tags:      ['mongodb', 'mongoose', 'database', 'nodejs'],
    published: true,
  },
  {
    title:   'Building Secure Authentication with bcrypt and Sessions',
    excerpt: 'A practical guide to implementing user authentication with hashed passwords and server-side sessions.',
    content: `<p>Authentication is one of the most critical parts of any web application. In this post, we'll implement a secure login system using bcrypt for password hashing and express-session for session management.</p>

<h2>Why Hash Passwords?</h2>
<p>Storing plain-text passwords is a serious security risk. If your database is ever compromised, all user passwords would be exposed. Bcrypt solves this by applying a one-way hashing algorithm with a configurable cost factor.</p>

<h2>Hashing a Password</h2>
<pre><code>const bcrypt = require('bcryptjs');

// Hash on registration
const salt = await bcrypt.genSalt(12);
const hash = await bcrypt.hash(plainTextPassword, salt);

// Verify on login
const isMatch = await bcrypt.compare(plainTextPassword, storedHash);</code></pre>

<h2>Setting Up Sessions</h2>
<p>Sessions allow you to persist user state across requests. With <code>express-session</code> and <code>connect-mongo</code>, sessions are stored in MongoDB so they survive server restarts.</p>

<pre><code>app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  cookie: { maxAge: 7 * 24 * 60 * 60 * 1000 }, // 7 days
}));</code></pre>

<blockquote>Never store sensitive data in cookies. Use server-side sessions and only store a session ID in the cookie.</blockquote>

<p>With these two tools combined, you have a solid foundation for secure user authentication in any Express application.</p>`,
    tags:      ['security', 'authentication', 'bcrypt', 'sessions'],
    published: true,
  },
  {
    title:   'EJS Templating: A Practical Guide',
    excerpt: 'Everything you need to know about EJS — the simple, powerful templating engine for Node.js.',
    content: `<p>EJS (Embedded JavaScript) is a simple templating language that lets you generate HTML with plain JavaScript. It's one of the most popular templating engines for Express applications.</p>

<h2>Basic Syntax</h2>
<p>EJS uses special tags to embed JavaScript in HTML:</p>
<pre><code>&lt;!-- Output escaped value --&gt;
&lt;%= user.name %&gt;

&lt;!-- Execute JavaScript (no output) --&gt;
&lt;% if (user.isAdmin) { %&gt;
  &lt;span&gt;Admin&lt;/span&gt;
&lt;% } %&gt;

&lt;!-- Include a partial --&gt;
&lt;%- include('partials/header') %&gt;</code></pre>

<h2>Passing Data to Views</h2>
<p>In Express, you pass data to EJS views through the render method:</p>
<pre><code>app.get('/profile', (req, res) => {
  res.render('profile', {
    user: req.session.user,
    posts: userPosts,
    title: 'My Profile',
  });
});</code></pre>

<h2>Partials and Layouts</h2>
<p>EJS supports partials via the <code>include</code> directive, which lets you reuse common HTML fragments like headers and footers across multiple views. This keeps your templates DRY and maintainable.</p>

<p>EJS is deliberately simple — it doesn't try to be a full framework. That simplicity is its greatest strength for server-rendered applications.</p>`,
    tags:      ['ejs', 'templating', 'express', 'javascript'],
    published: true,
  },
  {
    title:   'CSS Design Systems: Building Consistent UIs',
    excerpt: 'How to create a scalable CSS design system using custom properties, utility classes, and component patterns.',
    content: `<p>A design system is a collection of reusable components, guided by clear standards, that can be assembled to build any number of applications. At its core is a set of design tokens — colours, typography, spacing, and shadows — defined as CSS custom properties.</p>

<h2>Design Tokens with CSS Custom Properties</h2>
<pre><code>:root {
  /* Colours */
  --color-primary:   #2563eb;
  --color-text:      #1a1a1a;
  --color-muted:     #6b6b6b;
  --color-surface:   #ffffff;
  --color-border:    #e8e6e1;

  /* Typography */
  --font-body:  'Inter', system-ui, sans-serif;
  --font-serif: 'Lora', Georgia, serif;

  /* Spacing */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
}</code></pre>

<h2>Component-Based CSS</h2>
<p>Rather than writing styles for individual pages, think in components: buttons, cards, forms, navigation. Each component is self-contained and can be composed to build complex layouts.</p>

<blockquote>Good CSS is boring CSS. Consistency and predictability matter more than cleverness.</blockquote>

<p>By investing time in a solid design system upfront, you'll spend far less time fighting CSS inconsistencies as your project grows.</p>`,
    tags:      ['css', 'design', 'frontend', 'ui'],
    published: true,
  },
  {
    title:   'Draft: Upcoming Post on REST API Design',
    excerpt: 'Notes and outline for an upcoming post about REST API best practices.',
    content: `<p>This is a draft post. Content coming soon.</p>

<h2>Planned Topics</h2>
<ul>
  <li>RESTful resource naming conventions</li>
  <li>HTTP status codes and when to use them</li>
  <li>Request/response structure</li>
  <li>Versioning strategies</li>
  <li>Authentication with JWT vs sessions</li>
  <li>Rate limiting and security headers</li>
</ul>`,
    tags:      ['api', 'rest', 'backend'],
    published: false,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('✓ Cleared existing data');

    // Create users
    const createdUsers = [];
    for (const userData of users) {
      const user = new User(userData);
      await user.save(); // triggers pre-save bcrypt hook
      createdUsers.push(user);
      console.log(`✓ Created user: ${user.username} (${user.role})`);
    }

    const adminUser = createdUsers[0];

    // Create posts
    for (const postData of postTemplates) {
      const post = new Post({
        ...postData,
        author: adminUser._id,
      });
      await post.save();
      console.log(`✓ Created post: "${post.title}" [${post.published ? 'published' : 'draft'}]`);
    }

    console.log('\n✦ Seed complete!\n');
    console.log('  Admin login:  admin@blog.com  /  admin123');
    console.log('  User login:   john@example.com  /  password123');
    console.log('\n  Start the server: npm run dev');
    console.log('  Visit: http://localhost:3000\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('✗ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();