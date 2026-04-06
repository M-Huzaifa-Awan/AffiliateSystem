# AffiliateSystem - Direct Selling MLM Platform

A full-stack MLM/direct selling platform built with Next.js, Prisma, and NextAuth.

## Features

- **Authentication System** - Login/Register with NextAuth
- **Referral Link System** - Unique referral codes and shareable links
- **Bundle-Based Joining** - 4 bundles with skincare products:
  - Starter: PKR 1,500 (40 points)
  - Basic: PKR 3,000 (80 points)
  - Premium: PKR 4,500 (120 points)
  - Elite: PKR 6,000 (200 points)
- **Rank/Level System**:
  - Consultant: < 1,000 active points
  - Assistant Manager: 1,000 active points
  - Manager: 2,000 active points
  - Senior Manager: 2 Senior Managers in downline
  - Director: 5 Senior Managers in downline
- **User Dashboard** - View stats, team, referral link
- **Admin Dashboard** - Manage users, orders, approve registrations

## Tech Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS 4
- **Backend**: Next.js API Routes
- **Database**: SQLite (via Prisma ORM)
- **Auth**: NextAuth.js

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/M-Huzaifa-Awan/AffiliateSystem.git
   cd AffiliateSystem
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment:
   ```bash
   cp .env.example .env
   ```

4. Set up database:
   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. Seed database:
   ```bash
   npx tsx src/lib/seed.ts
   ```

6. Run development server:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000)

## Admin Login

- Email: admin@affiliate.com
- Password: admin123

## Project Structure

```
src/
├── app/
│   ├── about/          # About page
│   ├── admin/          # Admin dashboard
│   ├── api/            # API routes
│   │   ├── admin/      # Admin APIs
│   │   ├── auth/       # Auth APIs
│   │   ├── bundles/    # Bundle APIs
│   │   └── dashboard/  # Dashboard API
│   ├── contact/        # Contact page
│   ├── dashboard/      # User dashboard
│   ├── login/          # Login page
│   ├── plans/          # Plans page
│   ├── products/       # Products page
│   └── register/       # Registration page
├── components/         # Shared components
├── lib/                # Utilities & config
│   ├── auth.ts         # NextAuth config
│   ├── prisma.ts       # Prisma client
│   ├── ranks.ts        # Rank calculation
│   ├── seed.ts         # Database seeder
│   └── utils.ts        # Helpers
└── prisma/
    └── schema.prisma   # Database schema
```
