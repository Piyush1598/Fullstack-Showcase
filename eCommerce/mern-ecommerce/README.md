# Fieldstock — MERN E-commerce (revision project)

A small, real e-commerce app: product catalog, cart, JWT auth, checkout, and
order history. Built to be read end-to-end, not just run.

```
mern-ecommerce/
├── backend/     Express API + Mongoose models
├── frontend/    React (Vite) + Tailwind
└── REVISION_NOTES.md   concept-by-concept map of where things live
```

## 1. Prerequisites

- Node.js 18+
- A MongoDB instance — either:
  - **Local**: install MongoDB Community Server and run `mongod`, or
  - **Atlas** (free, no local install): create a cluster at mongodb.com/atlas and grab its connection string.

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
# edit .env — set MONGO_URI (and change JWT_SECRET to any random string)
npm run seed        # creates an admin user + 6 sample products
npm run dev          # starts the API on http://localhost:5000
```

Seeded admin login: `admin@example.com` / `admin123`

## 3. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev          # starts React on http://localhost:3000
```

Visit `http://localhost:3000`. The Vite dev server proxies `/api/*` requests
to the Express server, so you won't hit CORS issues locally.

## 4. What's implemented

- **Auth**: register/login, bcrypt password hashing, JWT issued on login and
  verified on every protected route.
- **Products**: public list + search + detail view; admin-only create/update/delete
  (protected by `protect` + `admin` middleware — you can call these with
  Postman using the seeded admin's token).
- **Reviews**: logged-in users can leave one review per product; average
  rating recalculates on submit.
- **Cart**: client-side only, persisted to `localStorage`, no server calls
  until checkout.
- **Orders**: checkout creates an order server-side; mock "pay" button flips
  `isPaid`; order history and detail pages for the logged-in user.

## 5. Where to go from here

Things intentionally left out, worth adding yourself as practice:
- Pagination on the product list
- An actual admin dashboard UI (the API routes already exist)
- Real payment integration (Stripe) instead of the mock pay button
- Image upload instead of hardcoded image URLs
- Tests (Jest + Supertest for the API is a natural next step)

See `REVISION_NOTES.md` for a guided tour of the concepts this project
covers, file by file.
