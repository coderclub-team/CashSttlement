# CashSttlement — Restaurant POS

A modern restaurant POS application built with Expo, React Native, and RN Reusables (shadcn/ui for React Native).

## Features

### POS (`/pos`)
- **Table Management** — Area-based table grid with color-coded status: Black (empty), Orange (order active), Green (settled)
- **Cart-based Ordering** — Add items to cart, adjust quantities, then send KOT
- **KOT (Kitchen Order Ticket)** — Send orders to kitchen, modification KOTs for changes
- **Multiple KOTs per Order** — Each order can have multiple KOTs (initial + modifications)
- **KOT Management** — Edit, delete items, cancel items within KOTs
- **Hold Order** — Temporarily pause an order
- **Cancel Item/Order** — Cancel individual items or entire order
- **Billing** — Generate bill with discount support (% or flat)
- **Payment** — Cash, Card, UPI, Net Banking, Credit
- **Settlement** — Mark orders as settled after payment
- **Table Operations** — Swap tables, change table assignment, merge tables

### Day End (`/dayend`)
- Cash reconciliation tool (standalone HTML app)
- Opening balance, sales, expenses, denomination counting
- Receipt summary with share/print

### Online (`/online`)
- Customer-facing online ordering (coming soon)

### Admin (`/admin`)
- Restaurant settings and configuration (coming soon)

### Users (`/users`)
- Staff management with role-based access
- Create, edit, activate/deactivate users

### Roles (`/roles`)
- Role-based permission system
- Default roles: OWNER, MANAGER, CASHIER, CAPTAIN, KITCHEN, INVENTORY_MANAGER
- Custom role creation with permission matrix

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Expo + Expo Router v57 |
| Language | TypeScript 6.0 |
| UI Primitives | RN Reusables (shadcn/ui style via @rn-primitives) |
| Styling | Tailwind CSS (NativeWind v4) |
| State | Zustand |
| Data | Mock repositories (swappable for backend) |

## Brand Theme

| Token | Color | Hex | Usage |
|-------|-------|-----|-------|
| Brand Yellow | 🟡 | `#FFD900` | Primary brand/accent |
| Brand Maroon | 🟥 | `#6E0F12` | Logo, strong emphasis |
| Brand Red | 🔴 | `#A62B18` | Prices, food/action emphasis |
| Brand Teal | 🔵 | `#064B57` | Main text / navigation |
| Brand Cream | 🟨 | `#FFF7E6` | Brand background |
| Black | ⚫ | `#171313` | Strong text / empty tables |
| White | ⚪ | `#FFFFFF` | Cards / surfaces |

## Table Status Colors

| Status | Color | Meaning |
|--------|-------|---------|
| Empty | Black (`#171313`) | No active order |
| Order Active | Orange (`#FF9500`) | Order in progress |
| Settled | Green (`#22C55E`) | Payment settled |
| Reserved | Yellow (`#FFD900`) | Table reserved |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Start web
npx expo start --web
```

## Project Structure

```
├── app/                    # Expo Router routes
│   ├── dayend/             # Day-end cash reconciliation
│   ├── pos/                # POS core (tables, orders, KOT, billing)
│   ├── online/             # Online ordering (placeholder)
│   ├── admin/              # Admin panel (placeholder)
│   ├── users/              # User management
│   └── roles/              # Role management
├── components/
│   ├── ui/                 # RN Reusables (shadcn/ui style)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── input.tsx
│   │   ├── separator.tsx
│   │   ├── avatar.tsx
│   │   ├── tabs.tsx
│   │   ├── dialog.tsx
│   │   └── sheet.tsx
│   ├── layout/             # App shell components
│   └── pos/                # POS-specific components
├── lib/                    # Utilities, mock data
├── stores/                 # Zustand state stores
├── types/                  # TypeScript type definitions
└── public/dayend/          # Standalone day-end HTML app
```

## Roles & Permissions

| Role | Permissions |
|------|------------|
| OWNER | Full access — settings, reports, user management |
| MANAGER | Orders, KOT, reports, inventory, discounts |
| CASHIER | Orders, billing, payments |
| CAPTAIN | Create orders, add items, send KOT, move items |
| KITCHEN | View KOTs, update status |
| INVENTORY_MANAGER | Stock, adjustments, suppliers |

## License

MIT
