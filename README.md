# HYPE — Curated E-Commerce Platform with JWT Auth & INR Currency

HYPE is a state-of-the-art e-commerce web application featuring high-end dark mode glassmorphic UI, JWT authentication, INR (`₹`) pricing, dynamic category filtering, a simulated payment gateway, live order tracking, and a creator studio dashboard.

---

## 🔑 Quick Login & Test Credentials

You can test authentication using the preset credentials below or by creating a new account via the **Create Account** tab on the Login page:

| User Preset | Email Address | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **Alex Morgan** | `alex@hype.com` | `password123` | VIP Member |
| **Jordan Rivera** | `creator@hype.com` | `hypepassword` | Creator Studio Member |

> **Note**: On the login page (`/login`), click the **Preset: Alex Morgan** chip for 1-click test login.

---

## ✨ Features & Enhancements

1. **INR (`₹`) Pricing System**:
   - All product prices, cart subtotals, order summaries, and studio revenue telemetry are displayed in **Indian Rupees (`₹`)**.

2. **Category Scroller & Product Grid Filtering**:
   - **Left / Right Chevron Toggle Buttons**: Smoothly scroll through 8+ curated departments (Fashion, Electronics, Home & Living, Travel, Eyewear, Timepieces, Workspace).
   - **Live Category Filtering**: Click any category to instantly filter the product grid. Includes search keyword filtering, in-stock toggling, and price/rating sorting.

3. **Product Detail & Instant "Buy Now"**:
   - High-resolution product showcase with color swatches, quantity controls, "Add to Bag", and a **"Buy Now"** button for instant checkout.

4. **Simulated Payment Gateway & Order Placement**:
   - Supports 4 payment modes: **UPI / Google Pay**, **Credit/Debit Card**, **Net Banking**, and **Cash on Delivery**.
   - After completing payment, an animated **Order Successful!** celebration banner is displayed, and the order is saved directly to MongoDB Atlas.

5. **My Orders Section & Live Tracking**:
   - Displays complete order history fetched from `/api/orders`.
   - Includes Order ID (`#HYP-xxxxx`), items breakdown, INR totals, shipping address, and an animated tracking progress bar (`Ordered` → `Processing` → `In Transit` → `Delivered`).

6. **Redesigned Profile Page (No Profile Photo)**:
   - Clean, elegant profile header showing user name, email, member tier, and lifetime stats without requiring a profile photo.
   - Interactive sub-tabs for **My Orders**, **Wishlist**, **Saved Discover**, **Payment Methods**, **Addresses**, and **Settings**.

7. **Header Navbar Controls**:
   - Header navbar is hidden on the Login page (`/login`) for a clean authentication experience.

8. **Creator Studio Dashboard**:
   - Real-time gross revenue telemetry in INR (`₹4,85,900`), active catalog products, and video reel impressions.
   - Includes **Overview**, **Product Drops Catalog** (with an interactive **Add New Product** drop publisher connected to `POST /api/products`), **Reels & Content**, and **Revenue Analytics**.

---

## 🚀 Running the Project Locally

### Prerequisites
- Node.js (v18+)
- npm

### 1. Start the Backend API Server
```bash
cd server
npm install
npm run dev
```
- Server runs on: `http://localhost:4000`
- MongoDB Atlas database (`hype_db`) connects and seeds initial products automatically.

### 2. Start the Frontend Application
```bash
cd client
npm install
npm run dev
```
- Client application runs on: `http://localhost:5173`

---

## 🛠️ Tech Stack & API Endpoints

- **Frontend**: React, TypeScript, Vite, Framer Motion, Lucide Icons, Vanilla CSS Design Tokens.
- **Backend**: Express.js, MongoDB Atlas (Mongoose), JWT (`jsonwebtoken`), Password Hashing (`bcryptjs`).

### API Endpoints
- `POST /api/auth/register` — Register a new account & generate JWT token.
- `POST /api/auth/login` — Sign in with email/password & generate JWT token.
- `GET /api/auth/me` — Get current user profile (JWT Protected).
- `GET /api/products` — Fetch catalog products.
- `POST /api/products` — Publish new product drop.
- `POST /api/orders` — Create new order & clear cart (JWT Protected).
- `GET /api/orders` — Fetch user orders history (JWT Protected).
