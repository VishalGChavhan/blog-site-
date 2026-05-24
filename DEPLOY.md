# Deployment Guide — Personal Blog

This guide covers deploying your Node.js/Express blog to production using:

- **MongoDB Atlas** — managed cloud database (free tier available)
- **Render** — managed Node.js hosting (free tier available)

Both services have generous free tiers and require no credit card to get started.

---

## Part 1 — MongoDB Atlas (Database)

### 1.1 Create a free account

1. Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Sign up with Google or email — no credit card required
3. When asked "What are you building?", choose **"I'm learning MongoDB"** or any option

### 1.2 Create a free cluster

1. Click **"Build a Database"**
2. Choose **M0 Free** (512 MB, shared — perfect for a personal blog)
3. Select a cloud provider and region closest to you (AWS `us-east-1` is a safe default)
4. Name your cluster (e.g. `blog-cluster`) and click **"Create"**
5. Wait ~2 minutes for provisioning

### 1.3 Create a database user

1. In the left sidebar, go to **Security → Database Access**
2. Click **"Add New Database User"**
3. Choose **Password** authentication
4. Set a username (e.g. `blogapp`) and a strong password — **save these somewhere safe**
5. Under "Database User Privileges", select **"Read and write to any database"**
6. Click **"Add User"**

### 1.4 Allow network access

1. In the left sidebar, go to **Security → Network Access**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** — this sets `0.0.0.0/0`
   > This is required for Render (and most cloud hosts) since their outbound IPs change dynamically.
   > For higher security later, you can restrict to Render's static IP ranges.
4. Click **"Confirm"**

### 1.5 Get your connection string

1. In the left sidebar, go to **Deployment → Database**
2. Click **"Connect"** on your cluster
3. Choose **"Drivers"**
4. Select **Node.js** and version **5.5 or later**
5. Copy the connection string — it looks like:
   ```
   mongodb+srv://blogapp:<password>@blog-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with the password you set in step 1.3
7. Add your database name before the `?`:
   ```
   mongodb+srv://blogapp:yourpassword@blog-cluster.xxxxx.mongodb.net/personalblog?retryWrites=true&w=majority
   ```

**Keep this string private — never commit it to Git.**

---

## Part 2 — Render (Hosting)

### 2.1 Create a free account

1. Go to [https://render.com](https://render.com) and sign up
2. You can sign up with GitHub for easier repo linking

### 2.2 Option A — Deploy from GitHub (recommended)

This is the easiest path. Every `git push` auto-deploys.

1. Push your project to a GitHub repository:
   ```bash
   cd blog
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
   > Make sure `.env` is in your `.gitignore` — it already is if you used the provided `.env.example`

2. In Render, click **"New +"** → **"Web Service"**
3. Connect your GitHub account and select your repository
4. Render will auto-detect the `render.yaml` file and pre-fill the settings:
   - **Name:** `personal-blog`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node app.js`
5. Click **"Create Web Service"**

### 2.3 Option B — Deploy from ZIP (manual)

If you don't want to use GitHub:

1. In Render, click **"New +"** → **"Web Service"**
2. Choose **"Deploy from existing code"** → upload your ZIP
3. Set the following manually:
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node app.js`

### 2.4 Set environment variables

After creating the service (either option), go to your service's **Environment** tab and add:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Your full Atlas connection string from Part 1.5 |
| `SESSION_SECRET` | A long random string (e.g. run `openssl rand -hex 32` locally) |

> If you used `render.yaml`, `NODE_ENV` is already set and `SESSION_SECRET` is auto-generated. You only need to add `MONGODB_URI`.

### 2.5 Deploy

1. Click **"Save Changes"** — Render will trigger a deploy automatically
2. Watch the build logs — a successful deploy ends with:
   ```
   ✅  MongoDB connected
   🚀  Blog running at http://localhost:10000
   ```
3. Your blog is live at `https://personal-blog.onrender.com` (or your custom name)

> **Free tier note:** Render free services spin down after 15 minutes of inactivity. The first request after a spin-down takes ~30 seconds to wake up. This is normal for free tier — upgrade to the $7/month Starter plan to keep it always-on.

---

## Part 3 — Seed the database (first run)

Once deployed, run the seed script to create an admin user and sample posts.

### Option A — Run seed locally against Atlas

1. Copy `.env.example` to `.env` and fill in your Atlas URI:
   ```bash
   cp .env.example .env
   # Edit .env and set MONGODB_URI to your Atlas connection string
   ```
2. Run the seed script:
   ```bash
   npm install
   node seed.js
   ```

### Option B — Run seed via Render Shell

1. In your Render service dashboard, click **"Shell"** (top right)
2. Run:
   ```bash
   node seed.js
   ```

### Seed output

The seed script creates:
- **Admin user:** `admin@example.com` / `admin123`
- **3 sample blog posts** (published)

> **Change the admin password immediately** after first login via the profile page.

---

## Part 4 — Custom domain (optional)

### On Render

1. Go to your service → **Settings** → **Custom Domains**
2. Click **"Add Custom Domain"**
3. Enter your domain (e.g. `blog.yourdomain.com`)
4. Render gives you a CNAME record to add to your DNS provider
5. Add the CNAME at your registrar (Namecheap, Cloudflare DNS, GoDaddy, etc.)
6. SSL is provisioned automatically via Let's Encrypt — no configuration needed

---

## Part 5 — Local development

```bash
# 1. Install dependencies
cd blog
npm install

# 2. Set up environment
cp .env.example .env
# Edit .env — set MONGODB_URI (local or Atlas) and SESSION_SECRET

# 3. (Optional) Seed sample data
node seed.js

# 4. Start the dev server
npm run dev   # uses nodemon for auto-reload
# or
node app.js
```

The blog runs at [http://localhost:3000](http://localhost:3000).

---

## Environment variables reference

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB connection string (Atlas or local) |
| `SESSION_SECRET` | Yes | Secret key for signing session cookies — use a long random string in production |
| `NODE_ENV` | No | Set to `production` on Render — enables secure cookies and disables verbose errors |
| `PORT` | No | Port to listen on — Render sets this automatically; defaults to `3000` locally |

---

## Troubleshooting

**Build fails with "Cannot find module"**
→ Make sure `package.json` lists all dependencies (not devDependencies) and run `npm install` locally to regenerate `package-lock.json`.

**MongoDB connection error on Render**
→ Double-check your `MONGODB_URI` environment variable in the Render dashboard. Make sure Network Access in Atlas allows `0.0.0.0/0`.

**Sessions not persisting / logged out on every request**
→ Ensure `SESSION_SECRET` is set and consistent. On Render free tier, the service restarts periodically — sessions are stored in MongoDB via `connect-mongo` so they survive restarts as long as the DB is reachable.

**"Page not found" for all routes**
→ Check that `startCommand` is `node app.js` (not `npm start` unless you've defined that script in `package.json`).

**Free tier slow first load**
→ This is expected — Render spins down free services after 15 min of inactivity. The first request wakes it up (~30s). Upgrade to Starter ($7/mo) for always-on.