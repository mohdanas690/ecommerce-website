# ShopEase — Full-Stack E-Commerce App

A complete MERN-style e-commerce web app built with React + Vite (frontend) and Node.js + Express + MongoDB (backend).

## Features

- [x] User registration & login (JWT auth)
- [x] Protected routes (frontend + API)
- [x] Product listing with search, filter by category, pagination
- [x] Product detail page
- [x] Add to cart (persisted in localStorage)
- [x] Checkout with shipping address & payment method selection
- [x] Order placement with stock management
- [x] Order history & order detail with status tracker
- [x] Cancel order
- [x] User profile + change password
- [x] Role-based access (user / admin)
- [x] Responsive design (mobile + tablet + desktop)
- [x] Input validation (server-side + client-side)
- [x] Central error handling with proper HTTP codes
- [x] Security: helmet, CORS, rate limiting, bcrypt, mongo-sanitize
- [x] Environment config via `.env`

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router v7, Axios |
| Backend | Node.js, Express.js (MVC pattern) |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Security | helmet, cors, express-rate-limit, express-mongo-sanitize |

## Folder Structure

```
ecommerce-website/
├── backend/           Node.js + Express API
│   ├── src/
│   │   ├── config/    DB connection, constants
│   │   ├── models/    User, Product, Order
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── validators/
│   │   └── utils/
│   ├── server.js
│   └── seed.js        Demo data seeder
└── client/            React + Vite frontend
    └── src/
        ├── api/       Axios instance + API calls
        ├── context/   AuthContext, CartContext
        ├── components/
        ├── pages/
        └── App.jsx
```

## Getting Started

### Prerequisites
- Node.js LTS
- MongoDB running locally (or Atlas connection string)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGO_URI and JWT_SECRET
npm run dev
```

Seed the database with demo data:
```bash
node seed.js
```

Demo credentials after seeding:
- Admin: `admin@shopease.com` / `Admin@1234`
- User: `user@shopease.com` / `User@1234`

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

App runs at: http://localhost:5173

## Environment Variables

### backend/.env

| Variable | Description |
|---|---|
| `PORT` | Server port (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for signing JWTs (keep long & random) |
| `JWT_EXPIRES_IN` | Token expiry (e.g. 7d) |
| `CLIENT_URL` | Frontend origin for CORS |

### client/.env

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

## API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Public | Create account |
| POST | `/api/v1/auth/login` | Public | Login |
| GET | `/api/v1/auth/me` | Private | Current user |
| PUT | `/api/v1/auth/change-password` | Private | Change password |
| GET | `/api/v1/products` | Public | List products (paginated) |
| GET | `/api/v1/products/:id` | Public | Product detail |
| POST | `/api/v1/products` | Admin | Create product |
| PUT | `/api/v1/products/:id` | Admin | Update product |
| DELETE | `/api/v1/products/:id` | Admin | Remove product |
| POST | `/api/v1/orders` | Private | Place order |
| GET | `/api/v1/orders/my` | Private | My orders |
| GET | `/api/v1/orders/:id` | Private | Order detail |
| PUT | `/api/v1/orders/:id/cancel` | Private | Cancel order |
| GET | `/api/v1/orders` | Admin | All orders |
| GET | `/api/v1/users` | Admin | All users |

## Author

Name: Mohd Anas  
GitHub: https://github.com/mohdanas690
