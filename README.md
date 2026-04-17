# SpeedyMart

SpeedyMart is a grocery delivery web app built with Next.js (App Router) featuring user checkout, admin order management, and a delivery partner dashboard.

## Features

- **User**
  - Browse groceries, add to cart, place orders (COD / Stripe)
  - View orders and track delivery
- **Admin**
  - Add / manage groceries
  - Manage orders and broadcast assignments to delivery partners
- **Delivery partner**
  - Accept assignments
  - Mark orders as delivered (no OTP)

## Tech stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS, Motion, Recharts, Leaflet
- **Backend**: Next.js Route Handlers (API), MongoDB + Mongoose
- **Auth**: NextAuth (Credentials + Google)
- **Payments**: Stripe checkout + webhook
- **Media**: Cloudinary
- **Realtime (optional)**: Socket.IO client + external socket server
- **Email (optional)**: Nodemailer (Gmail)

## Getting started

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Create a `.env.local` at the project root:

```bash
# Database
MONGODB_URL="mongodb://127.0.0.1:27017/speedymart"

# NextAuth
AUTH_SECRET="replace-with-a-strong-secret"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# Stripe
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
NEXT_BASE_URL="http://localhost:3000"

# Cloudinary
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""

# Email (optional: only used if you use the OTP email flow)
EMAIL=""
PASS=""

# AI suggestions (optional)
GEMINI_API_KEY=""

# Realtime sockets (optional)
# If not set or the server isn't running, the app still works (no realtime updates).
NEXT_PUBLIC_SOCKET_SERVER="http://localhost:4000"
```

### 3) Run the app

```bash
npm run dev
```

Open `http://localhost:3000`.

## Routes overview

- **User**: `/user/*`
  - `/user/cart`, `/user/checkout`, `/user/my-orders`, `/user/track-order/[orderId]`
- **Admin**: `/admin/*`
  - `/admin/add-grocery`, `/admin/view-grocery`, `/admin/manage-orders`
- **Delivery partner**: `/delivery/*`
  - Delivery partner dashboard/components are used under delivery routes (role-protected)

Role protection is implemented in `src/proxy.ts` middleware.