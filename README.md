# Harini Baskar — Portfolio

A dynamic full-stack portfolio built with **React + Vite** (frontend) and **Express + MongoDB** (backend).

---

## 📁 Folder Structure

```
my portfolio new/
├── client/               ← React + Vite frontend
│   ├── src/
│   │   ├── components/   ← Navbar, Hero, Sections, Contact, Footer
│   │   ├── data/         ← portfolio.js  ← Edit YOUR info here
│   │   └── styles/       ← index.css
│   ├── index.html
│   └── vite.config.js
├── server/               ← Express + MongoDB backend
│   ├── server.js
│   └── .env.example
├── package.json          ← Root scripts (runs both)
└── .gitignore
```

---

## 🚀 How to Run

### Step 1 — Install all dependencies (run ONCE)
```bash
npm run install:all
```

### Step 2 — Set up environment (optional, for contact form emails)
```bash
cp server/.env.example server/.env
# Then open server/.env and fill in your MONGO_URI and Gmail credentials
```

### Step 3 — Run the portfolio (development)
```bash
npm run dev
```

This starts both:
- 🌐 Frontend → http://localhost:5173
- ⚙️  Backend  → http://localhost:5000

---

## 📝 Edit Your Info

All your personal content is in **one file**:

```
client/src/data/portfolio.js
```

Edit name, bio, skills, projects, education, etc. there — the whole site updates automatically.

---

## 🏗️ Build for Production

```bash
npm run build
npm start
```

The Express server will serve the built React app at http://localhost:5000

---

## 🔧 Tech Stack

| Layer     | Tech                        |
|-----------|-----------------------------|
| Frontend  | React 18, Vite, CSS         |
| Backend   | Node.js, Express            |
| Database  | MongoDB + Mongoose          |
| Email     | Nodemailer (Gmail)          |
