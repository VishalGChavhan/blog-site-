# ✦ Personal Blog

A clean, modern personal blog built with **Node.js**, **Express**, **EJS**, and **MongoDB**.

---

## Features

- **Public blog** — home page with post cards, single post reader, tag filtering, pagination
- **Authentication** — register, login, logout with bcrypt-hashed passwords and session management
- **User profile** — view your posts, edit your bio
- **Admin dashboard** — create, edit, publish/unpublish, and delete posts
- **Responsive design** — mobile-first, clean typography, dark admin panel

---

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) running locally **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

---

### 1. Install dependencies

```bash
cd blog
npm install
```

---

### 2. Configure environment

```bash
cp .env.example .env
```

Open `.env` and set your values:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/personalblog
SESSION_SECRET=replace-with-a-long-random-string
PORT=3000
```

> **Tip:** Generate a strong secret with:
> ```bash
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

---

### 3. Seed the database (recommended for first run)

This creates sample posts and two user accounts:

```bash
npm run seed
```

Seed credentials:

| Role  | Email                | Password    |
|-------|----------------------|-------------|
| Admin | admin@blog.com       | admin123    |
| User  | john@example.com     | password123 |

---

### 4. Start the server

**Development** (auto-restarts on file changes):
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Visit **http://localhost:3000**

---

## Project Structure

```
blog/
├── app.js                  # Express entry point
├── package.json
├── seed.js                 # Database seeder
├── .env.example
│
├── models/
│   ├── User.js             # User schema (bcrypt, roles)
│   └── Post.js             # Post schema (slug, tags, readTime)
│
├── routes/
│   ├── public.js           # Home, single post, about
│   ├── auth.js             # Login, register, logout
│   ├── profile.js          # User profile (protected)
│   └── admin.js            # Admin dashboard (admin only)
│
├── middleware/
│   └── auth.js             # isLoggedIn, isAdmin guards
│
├── views/
│   ├── partials/
│   │   ├── header.ejs      # Nav, flash messages, <head>
│   │   └── footer.ejs      # Footer, scripts, </body>
│   ├── home.ejs            # Post listing with hero
│   ├── post.ejs            # Single post reader
│   ├── login.ejs           # Login form
│   ├── register.ejs        # Registration form
│   ├── profile.ejs         # User profile page
│   ├── about.ejs           # About page
│   ├── 404.ejs             # Not found
│   ├── error.ejs           # Server error
│   └── admin/
│       ├── dashboard.ejs   # Post management table
│       ├── new-post.ejs    # Create post form
│       └── edit-post.ejs   # Edit post form
│
└── public/
    ├── css/
    │   └── style.css       # Full design system
    └── js/
        └── main.js         # Nav toggle, editor helpers
```

---

## URL Reference

| URL                          | Method | Description                  | Auth     |
|------------------------------|--------|------------------------------|----------|
| `/`                          | GET    | Home — post listing          | Public   |
| `/post/:slug`                | GET    | Single post                  | Public   |
| `/about`                     | GET    | About page                   | Public   |
| `/auth/login`                | GET    | Login form                   | Public   |
| `/auth/login`                | POST   | Submit login                 | Public   |
| `/auth/register`             | GET    | Register form                | Public   |
| `/auth/register`             | POST   | Submit registration          | Public   |
| `/auth/logout`               | POST   | Log out                      | Auth     |
| `/profile`                   | GET    | User profile                 | Auth     |
| `/profile/update`            | POST   | Update bio                   | Auth     |
| `/admin`                     | GET    | Admin dashboard              | Admin    |
| `/admin/posts/new`           | GET    | New post form                | Admin    |
| `/admin/posts`               | POST   | Create post                  | Admin    |
| `/admin/posts/:id/edit`      | GET    | Edit post form               | Admin    |
| `/admin/posts/:id`           | PUT    | Update post                  | Admin    |
| `/admin/posts/:id`           | DELETE | Delete post                  | Admin    |
| `/admin/posts/:id/toggle`    | POST   | Toggle published status      | Admin    |

---

## Making a User an Admin

After registering a new account, promote it via the MongoDB shell:

```bash
mongosh personalblog
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Runtime     | Node.js 18+                         |
| Framework   | Express 4                           |
| Templates   | EJS 3                               |
| Database    | MongoDB + Mongoose 8                |
| Auth        | bcryptjs + express-session          |
| Sessions    | connect-mongo (MongoDB-backed)      |
| Fonts       | Google Fonts (Inter + Lora)         |
| Dev tools   | nodemon, dotenv                     |