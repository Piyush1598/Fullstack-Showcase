# Revision notes

A map from "concept I should know" to the exact file that demonstrates it,
so you can jump straight to the relevant code instead of reading everything.

## Node.js / Express

| Concept | Where |
|---|---|
| App setup, middleware order | `backend/server.js` |
| Middleware chaining (`protect`, `admin` stacked on a route) | `backend/routes/productRoutes.js` |
| Custom middleware (writing your own) | `backend/middleware/authMiddleware.js` |
| Centralized error handling (`next(err)` pattern) | `backend/middleware/errorMiddleware.js` |
| Async error handling without try/catch spam | `backend/utils/asyncHandler.js` |
| Environment variables | `backend/.env.example`, loaded via `dotenv` in `server.js` |
| REST route design (resource nesting, `/products/:id/reviews`) | `backend/routes/productRoutes.js` |
| Route ordering gotchas (`/myorders` before `/:id`) | `backend/routes/orderRoutes.js` — read the comment there |

**Try this**: temporarily remove `app.use(errorHandler)` from `server.js`,
hit a route that throws, and watch the raw stack trace crash your terminal
differently. Then restore it and see how the response changes.

## MongoDB / Mongoose

| Concept | Where |
|---|---|
| Schema definition + validation | `backend/models/User.js`, `Product.js`, `Order.js` |
| Pre-save hooks (password hashing) | `backend/models/User.js` — `userSchema.pre('save', ...)` |
| Instance methods | `backend/models/User.js` — `matchPassword` |
| References between collections (`ref: 'User'`) | `backend/models/Product.js`, `Order.js` |
| `.populate()` — filling in referenced documents | `backend/controllers/orderController.js` — `getOrderById` |
| Embedded subdocuments (reviews inside a product, order items inside an order) | `backend/models/Product.js`, `Order.js` |
| Query filtering + regex search | `backend/controllers/productController.js` — `getProducts` |
| Seeding a database from a script | `backend/seeder.js` |

**Try this**: in `backend/controllers/productController.js`, add a
`?minPrice=` query param and filter `Product.find()` with a `$gte` operator.

## Auth (JWT)

| Concept | Where |
|---|---|
| Signing a token | `backend/utils/generateToken.js` |
| Verifying a token on incoming requests | `backend/middleware/authMiddleware.js` — `protect` |
| Role-based access (`admin` middleware) | `backend/middleware/authMiddleware.js` — `admin` |
| Attaching the token to outgoing requests from the client | `frontend/src/api/axios.js` — request interceptor |
| Storing auth state client-side | `frontend/src/context/AuthContext.jsx` |

**Try this**: decode a JWT at jwt.io after logging in — notice it's signed,
not encrypted. Never put sensitive data (like a password) in the payload.

## React

| Concept | Where |
|---|---|
| Context API for global state (no Redux needed here) | `frontend/src/context/AuthContext.jsx`, `CartContext.jsx` |
| Custom hooks (`useAuth`, `useCart`) | same files, bottom of each |
| `useEffect` for data fetching on mount / on dependency change | `frontend/src/pages/Home.jsx`, `ProductDetail.jsx` |
| Controlled form inputs | `frontend/src/pages/Login.jsx`, `Checkout.jsx` |
| Protected routes with React Router | `frontend/src/components/PrivateRoute.jsx` |
| URL search params as state (`?keyword=`) | `frontend/src/pages/Home.jsx` |
| Syncing state to `localStorage` as a side effect | `frontend/src/context/CartContext.jsx` |

**Try this**: open React DevTools, add an item to the cart, and watch
`CartProvider`'s state update — then refresh the page and confirm it
persisted from `localStorage`.

## The full request lifecycle, traced

Worth walking through once end-to-end: **adding a review**.

1. User types a review and clicks submit — `ProductDetail.jsx` calls
   `api.post('/products/:id/reviews', ...)`.
2. Axios interceptor (`api/axios.js`) attaches `Authorization: Bearer <token>`.
3. Vite dev proxy forwards `/api/*` to `localhost:5000`.
4. Express matches `POST /api/products/:id/reviews` in `productRoutes.js`.
5. `protect` middleware verifies the JWT, loads the user, sets `req.user`.
6. `createProductReview` controller runs, pushes the review into the
   product's `reviews` array, recalculates the average rating, saves.
7. Response JSON flows back through Express → Vite proxy → Axios → React.
8. `ProductDetail.jsx` re-fetches the product to show the new review.

If any step in that chain is fuzzy, that's exactly where to focus your
revision — everything else is just repetition of the same pattern.
