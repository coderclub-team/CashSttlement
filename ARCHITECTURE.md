# Restaurant 
        
        OS — Cross-Platform Architecture

## Architecture

The application uses a monorepo with:

* **Expo + Expo Router** for Android/iOS
* **Next.js** for Web
* **React Native Web** for sharing UI components where practical
* **NativeWind/Tailwind** for shared styling
* **Zustand** for client-side state
* **Shared domain logic, repositories, types, validation, and UI packages**
* Platform-specific routing and platform-specific components where required

```text
restaurant-pos/
│
├── apps/
│   ├── mobile/                       # Expo Android/iOS
│   │   ├── app/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   ├── +not-found.tsx
│   │   │   │
│   │   │   ├── dayend/
│   │   │   │   └── index.tsx
│   │   │   │
│   │   │   ├── pos/
│   │   │   │   ├── _layout.tsx
│   │   │   │   ├── index.tsx
│   │   │   │   ├── order/
│   │   │   │   │   └── [tableId].tsx
│   │   │   │   ├── kot/
│   │   │   │   │   ├── index.tsx
│   │   │   │   │   └── [kotId].tsx
│   │   │   │   └── billing/
│   │   │   │       └── [tableId].tsx
│   │   │   │
│   │   │   ├── online/
│   │   │   │   └── index.tsx
│   │   │   │
│   │   │   ├── admin/
│   │   │   │   └── index.tsx
│   │   │   │
│   │   │   ├── users/
│   │   │   │   ├── _layout.tsx
│   │   │   │   ├── index.tsx
│   │   │   │   ├── new.tsx
│   │   │   │   └── [userId].tsx
│   │   │   │
│   │   │   └── roles/
│   │   │       ├── _layout.tsx
│   │   │       ├── index.tsx
│   │   │       └── [roleId].tsx
│   │   │
│   │   └── package.json
│   │
│   └── web/                          # Next.js Web
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── page.tsx
│       │   ├── not-found.tsx
│       │   │
│       │   ├── dayend/
│       │   │   └── page.tsx
│       │   │
│       │   ├── pos/
│       │   │   ├── page.tsx
│       │   │   ├── order/
│       │   │   │   └── [tableId]/
│       │   │   │       └── page.tsx
│       │   │   ├── kot/
│       │   │   │   ├── page.tsx
│       │   │   │   └── [kotId]/
│       │   │   │       └── page.tsx
│       │   │   └── billing/
│       │   │       └── [tableId]/
│       │   │           └── page.tsx
│       │   │
│       │   ├── online/
│       │   │   └── page.tsx
│       │   │
│       │   ├── admin/
│       │   │   └── page.tsx
│       │   │
│       │   ├── users/
│       │   │   ├── page.tsx
│       │   │   ├── new/
│       │   │   │   └── page.tsx
│       │   │   └── [userId]/
│       │   │       └── page.tsx
│       │   │
│       │   └── roles/
│       │       ├── page.tsx
│       │       └── [roleId]/
│       │           └── page.tsx
│       │
│       └── package.json
│
├── packages/
│   ├── ui/                           # Shared React Native/Web UI
│   ├── components/                   # Shared business components
│   ├── stores/                       # Zustand stores
│   ├── domain/                       # Business/domain logic
│   ├── repositories/                 # Data access abstraction
│   ├── types/                        # Shared TypeScript types
│   ├── validation/                   # Zod schemas
│   ├── theme/                        # Theme + design tokens
│   └── config/                       # Shared configuration
│
└── package.json
```

---

# Phase 1: Theme & Application Shell

## Platform Architecture

The application has two route systems.

```text
                    Restaurant POS
                         │
             ┌───────────┴───────────┐
             │                       │
          Mobile                    Web
             │                       │
       Expo Router               Next.js App Router
             │                       │
        Android/iOS                Browser
             │                       │
             └───────────┬───────────┘
                         │
                  Shared Packages
                         │
          ┌──────────────┼──────────────┐
          │              │              │
          UI           Stores         Domain
```

The route systems should **not** be forced into one routing implementation.

Expo Router handles native navigation.

Next.js App Router handles web navigation, URLs, layouts, metadata and web-specific behavior.

---

# Mobile Application Shell

```text
apps/mobile/app/_layout.tsx

└── <AppShell>
      ├── <AppSidebar>
      │     ├── <HamburgerButton />
      │     ├── <DrawerPanel />
      │     │     └── <SidebarContent />
      │     └── <DrawerBackdrop />
      │
      └── <Stack />
```

The mobile drawer uses:

* `react-native-reanimated`
* React Native
* SafeAreaView
* Expo Router navigation

---

# Web Application Shell

```text
apps/web/app/layout.tsx

└── <AppShell>
      ├── <WebSidebar />
      │     └── <SidebarContent />
      │
      ├── <MobileDrawer />
      │     ├── <HamburgerButton />
      │     └── <DrawerBackdrop />
      │
      └── {children}
```

On desktop web:

```text
┌──────────────┬─────────────────────────────┐
│              │                             │
│   Sidebar    │          Page               │
│              │                             │
│   Tables     │                             │
│   KOT        │                             │
│   Day End    │                             │
│   Users      │                             │
│   Roles      │                             │
│   Online     │                             │
│   Admin      │                             │
│              │                             │
└──────────────┴─────────────────────────────┘
```

On small-screen web:

```text
┌─────────────────────────────────────────────┐
│ ☰     Restaurant POS                       │
├─────────────────────────────────────────────┤
│                                             │
│                  Page                       │
│                                             │
└─────────────────────────────────────────────┘
```

The web sidebar can therefore be persistent on desktop and become an animated drawer on smaller screens.

---

# Shared Theme System

Theme logic belongs in:

```text
packages/theme/
```

The theme system provides:

* CSS custom properties
* Tailwind tokens
* NativeWind classes
* light mode
* dark mode
* system preference
* user override
* brand colors

```text
packages/theme/
├── global.css
├── tokens.ts
├── colors.ts
└── theme-provider.tsx
```

Brand colors:

```text
brand-teal
brand-yellow
```

Table colors:

```text
AVAILABLE  #171313
OCCUPIED   #FF9500
SETTLED    #22C55E
RESERVED   #FFD900
```

Both Next.js and Expo Web consume the same CSS/Tailwind theme tokens.

Native applications consume the same semantic tokens through NativeWind/theme utilities.

---

# Shared Component Architecture

```text
packages/
├── ui/
│   ├── button.tsx
│   ├── card.tsx
│   ├── badge.tsx
│   ├── input.tsx
│   ├── separator.tsx
│   ├── avatar.tsx
│   ├── tabs.tsx
│   ├── dialog.tsx
│   └── sheet.tsx
│
└── components/
    ├── layout/
    │   ├── sidebar-content.tsx
    │   ├── hamburger-button.tsx
    │   └── header.tsx
    │
    └── pos/
        ├── table-grid.tsx
        ├── order-panel.tsx
        ├── kot-card.tsx
        └── menu-item-card.tsx
```

Where possible, these components use React Native primitives:

```tsx
View
Text
Pressable
ScrollView
TextInput
```

React Native Web allows them to render on the browser.

---

# Platform-Specific Components

When native and web behavior differs, use platform-specific implementations.

```text
packages/components/
└── layout/
    ├── sidebar.tsx
    ├── sidebar.native.tsx
    └── sidebar.web.tsx
```

For example:

```text
sidebar.native.tsx
    ↓
Reanimated drawer

sidebar.web.tsx
    ↓
CSS/Next.js responsive sidebar
```

The business logic remains shared.

---

# Route Structure

## Mobile — Expo Router

```text
apps/mobile/app/

├── _layout.tsx
├── index.tsx
├── +not-found.tsx
│
├── dayend/
│   └── index.tsx
│
├── pos/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── order/
│   │   └── [tableId].tsx
│   ├── kot/
│   │   ├── index.tsx
│   │   └── [kotId].tsx
│   └── billing/
│       └── [tableId].tsx
│
├── online/
│   └── index.tsx
│
├── admin/
│   └── index.tsx
│
├── users/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── new.tsx
│   └── [userId].tsx
│
└── roles/
    ├── _layout.tsx
    ├── index.tsx
    └── [roleId].tsx
```

---

# Web — Next.js App Router

```text
apps/web/app/

├── layout.tsx
├── page.tsx
├── not-found.tsx
│
├── dayend/
│   └── page.tsx
│
├── pos/
│   ├── page.tsx
│   ├── order/
│   │   └── [tableId]/
│   │       └── page.tsx
│   ├── kot/
│   │   ├── page.tsx
│   │   └── [kotId]/
│   │       └── page.tsx
│   └── billing/
│       └── [tableId]/
│           └── page.tsx
│
├── online/
│   └── page.tsx
│
├── admin/
│   └── page.tsx
│
├── users/
│   ├── page.tsx
│   ├── new/
│   │   └── page.tsx
│   └── [userId]/
│       └── page.tsx
│
└── roles/
    ├── page.tsx
    └── [roleId]/
        └── page.tsx
```

The URLs remain consistent:

```text
/pos
/pos/order/5
/pos/kot
/pos/kot/1001
/pos/billing/5
/users
/users/new
/users/123
/roles
/roles/admin
/dayend
```

---

# Important Routing Rule

Do not put Next.js routes inside the Expo `app/` directory.

Instead:

```text
apps/mobile/app/
        ↓
Expo Router

apps/web/app/
        ↓
Next.js App Router
```

Both applications consume the same underlying domain and UI packages.

---

# POS Component Architecture

```text
packages/components/pos/

├── table-grid.tsx
├── table-card.tsx
├── order-panel.tsx
├── order-item.tsx
├── order-type-selector.tsx
├── kot-card.tsx
├── kot-status-badge.tsx
├── menu-item-card.tsx
├── item-swap-modal.tsx
├── table-move-modal.tsx
├── container-charges-form.tsx
└── customer-info-form.tsx
```

---

# KOT Workflow

```text
Table Selected
      ↓
Add Items
      ↓
Send KOT
      ↓
Kitchen Receives
      ↓
┌───────────────┐
│               │
│     HOLD      │
│               │
└───────┬───────┘
        ↓
Modify Items
        ↓
Modification KOT
        ↓
Kitchen
        ↓
Generate Bill
        ↓
Discount
        ↓
Payment
        ↓
Settlement
```

---

# KOT Rules

Original KOTs are immutable.

Never regenerate the original KOT.

Example:

```text
KOT #1001 — INITIAL

Butter Chicken
Naan
```

Modification:

```text
KOT #1002 — MODIFICATION

ADDED
1 × Coffee

CANCELLED
1 × Vada
```

Each order can contain multiple KOTs.

```text
Order #5001

├── KOT #1001 — INITIAL
├── KOT #1002 — MODIFICATION
└── KOT #1003 — MODIFICATION
```

---

# Order States

```text
OPEN
HELD
BILLED
SETTLED
CANCELLED
```

## Item States

```text
ACTIVE
SENT
CANCELLED
```

---

# Table Status

| Status    | Hex       | Meaning          |
| --------- | --------- | ---------------- |
| AVAILABLE | `#171313` | Empty            |
| OCCUPIED  | `#FF9500` | Active order     |
| SETTLED   | `#22C55E` | Recently settled |
| RESERVED  | `#FFD900` | Reserved         |

---

# Phase 2 — Order Types

Order type is part of the domain model and is therefore shared between mobile and web.

```typescript
type OrderType =
  | 'DINE_IN'
  | 'TAKE_AWAY'
  | 'PICK_UP'
  | 'DELIVERY';
```

The UI can be shared:

```text
packages/components/pos/order-type-selector.tsx
```

Mobile:

```text
Modal
```

Web:

```text
Dialog / Popover
```

The underlying selection logic remains identical.

---

# App Store

```text
packages/stores/app-store.ts
```

State:

```typescript
interface AppState {
  currentTableId?: string;
  currentOrderType?: OrderType;

  theme: 'light' | 'dark' | 'system';

  setCurrentTableId(id?: string): void;
  setCurrentOrderType(type: OrderType): void;
  setTheme(theme: 'light' | 'dark' | 'system'): void;
}
```

---

# Order Store

```text
packages/stores/order-store.ts
```

The order store contains business operations rather than UI-specific behavior.

```typescript
interface OrderStore {
  orders: Order[];

  addItem(
    orderId: string,
    item: OrderItem
  ): void;

  removeItem(
    orderId: string,
    itemId: string
  ): void;

  modifyItem(
    orderId: string,
    itemId: string,
    changes: Partial<OrderItem>
  ): void;

  holdOrder(orderId: string): void;

  resumeOrder(orderId: string): void;

  cancelItem(
    orderId: string,
    itemId: string
  ): void;

  cancelOrder(orderId: string): void;

  generateKOT(orderId: string): void;

  generateModificationKOT(
    orderId: string,
    changes: KOTChanges
  ): void;

  setOrderType(
    orderId: string,
    type: OrderType
  ): void;

  swapItems(
    sourceOrderId: string,
    targetOrderId: string,
    itemIds: string[]
  ): void;

  moveOrder(
    orderId: string,
    newTableId: string
  ): void;

  setContainerCharges(
    orderId: string,
    config: ContainerChargeConfig
  ): void;

  generateBill(
    orderId: string,
    options: GenerateBillOptions
  ): Bill;

  processPayment(
    orderId: string,
    payment: Payment
  ): void;

  settleOrder(orderId: string): void;
}
```

---

# Domain Logic Rule

The store must not depend on:

```text
React components
Expo Router
Next.js
mock data
browser APIs
React Native APIs
```

Instead:

```text
UI
 ↓
Zustand Store
 ↓
Domain Services
 ↓
Repository
 ↓
Data Source
```

---

# Data Architecture

Instead of:

```text
Mock Repository
      ↓
Zustand
      ↓
Components
```

use:

```text
                 ┌───────────────────┐
                 │ Expo Mobile       │
                 └─────────┬─────────┘
                           │
                 ┌─────────▼─────────┐
                 │ Next.js Web        │
                 └─────────┬─────────┘
                           │
                    Shared Components
                           │
                    Zustand Stores
                           │
                    Domain Services
                           │
                     Repository API
                           │
             ┌─────────────┴─────────────┐
             │                           │
       Mock Repository             API Repository
       (development)              (production)
```

This makes the eventual backend migration much easier.

---

# Repository Architecture

```text
packages/repositories/

├── order-repository.ts
├── table-repository.ts
├── kot-repository.ts
├── menu-repository.ts
├── user-repository.ts
└── role-repository.ts
```

Interface:

```typescript
interface OrderRepository {
  getOrder(id: string): Promise<Order | null>;

  getActiveOrders(): Promise<Order[]>;

  createOrder(order: CreateOrderInput): Promise<Order>;

  updateOrder(
    id: string,
    data: UpdateOrderInput
  ): Promise<Order>;
}
```

Development:

```text
MockOrderRepository
```

Production:

```text
ApiOrderRepository
```

The Zustand store doesn't care which implementation is being used.

---

# KOT Visibility on POS Home

Both mobile and web display KOT information on the table card.

```text
Table T5
├── Capacity: 4
├── Status: OCCUPIED
│
├── KOT #1001   SENT
├── KOT #1002   IN_PROGRESS
└── +1 more
```

Clicking:

```text
KOT #1002
      ↓
/pos/kot/1002
```

On mobile:

```typescript
router.push(`/pos/kot/${kotId}`);
```

On Next.js:

```typescript
router.push(`/pos/kot/${kotId}`);
```

The navigation implementation is platform-specific, but the destination and domain concept are identical.

---

# Item Swap

```text
Order A
   │
   ├── Coffee
   ├── Biryani
   └── Vada
          │
          ↓
     Select Items
          │
          ↓
     Target Table
          │
          ↓
      Order B
```

Store operation:

```typescript
swapItems(
  sourceOrderId,
  targetOrderId,
  itemIds
);
```

UI:

```text
packages/components/pos/item-swap-modal.tsx
```

---

# Table Move

```text
Table 5
   │
   │ Move Order
   ↓
Table 3
```

Store:

```typescript
moveOrder(
  orderId,
  newTableId
);
```

After operation:

```text
Table 5 → AVAILABLE
Table 3 → OCCUPIED
```

---

# Container Charges

```typescript
interface ContainerCharges {
  type: 'FIXED' | 'PER_ITEM';

  amount?: number;

  itemCharges?: Record<string, number>;

  total: number;
}
```

Billing UI:

```text
Subtotal                  ₹800
Tax                         ₹40
Discount                   -₹50

Container Charges
  ○ Fixed
  ○ Per Item

Container Charges            ₹5

Total                      ₹795
```

The calculation belongs to the domain layer, not the screen.

```text
packages/domain/billing/
├── calculate-subtotal.ts
├── calculate-tax.ts
├── calculate-discount.ts
├── calculate-container-charges.ts
└── calculate-total.ts
```

---

# Customer Information

```typescript
interface CustomerInfo {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
}
```

Bill:

```typescript
interface Bill {
  // ...

  customerInfo?: CustomerInfo;

  containerCharges: ContainerCharges;
}
```

---

# Billing Flow

```text
Order
  ↓
Generate Bill
  ↓
Subtotal
  ↓
Tax
  ↓
Container Charges
  ↓
Discount
  ↓
Total
  ↓
Customer Information (optional)
  ↓
Payment Method
  ↓
Payment
  ↓
Settlement
  ↓
Order = SETTLED
  ↓
Table = AVAILABLE
```

Payment methods:

```text
CASH
CARD
UPI
NET_BANKING
CREDIT
```

---

# Web-Specific Considerations

Next.js should provide web-specific capabilities without polluting the shared domain layer.

```text
Next.js
├── App Router
├── Server Components
├── Metadata
├── Web authentication
├── Middleware
├── SEO
└── Web-specific layouts
```

The POS screens themselves can use client components when they depend on Zustand or browser interaction.

Example:

```tsx
'use client';

import { useOrderStore } from '@restaurant-pos/stores';
import { TableGrid } from '@restaurant-pos/components';
```

---

# Server vs Client Boundary

For Next.js:

```text
Server Component
       ↓
Load initial data
       ↓
Client Component
       ↓
Zustand
       ↓
Interactive POS
```

For example:

```text
app/pos/page.tsx
        │
        ↓
<POSScreen />
        │
        ↓
Zustand + shared components
```

Do not put Zustand stores directly into Next.js Server Components.

---

# Static Day End

The existing static Day End HTML should no longer be treated as an Expo-specific screen.

For web:

```text
apps/web/app/dayend/page.tsx
```

If the Day End interface remains static HTML, it can be migrated into a React/Next.js page.

If an existing standalone HTML application must temporarily remain unchanged, it can be served from:

```text
apps/web/public/dayend/
```

and linked from:

```text
/dayend/
```

The long-term architecture should migrate the Day End functionality into shared React components.

---

# Component Dependency Rule

Use this dependency direction:

```text
apps/mobile
      │
apps/web
      │
      ▼
packages/components
      │
      ▼
packages/stores
      │
      ▼
packages/domain
      │
      ▼
packages/repositories
      │
      ▼
packages/types
```

Never:

```text
packages/domain
      ↓
Next.js
```

or:

```text
packages/domain
      ↓
Expo Router
```

The domain layer must remain platform independent.

---

# Final Architecture

```text
                           RESTAURANT POS
                                │
                ┌───────────────┴───────────────┐
                │                               │
             MOBILE                            WEB
                │                               │
         Expo + Router                    Next.js App Router
                │                               │
         Android / iOS                       Browser
                │                               │
                └───────────────┬───────────────┘
                                │
                         Shared UI Layer
                                │
                    ┌───────────┴───────────┐
                    │                       │
                 Components             Theme/UI
                    │
                    ▼
                    Zustand
                    │
                    ▼
              Domain Services
                    │
                    ▼
               Repositories
                    │
             ┌──────┴──────┐
             │             │
            Mock          API
         Repository    Repository
             │             │
             └──────┬──────┘
                    │
                 Backend
```

## Recommended Repository Structure

```text
restaurant-pos/
│
├── apps/
│   ├── mobile/
│   │   ├── app/
│   │   ├── assets/
│   │   ├── app.json
│   │   └── package.json
│   │
│   └── web/
│       ├── app/
│       ├── public/
│       ├── next.config.ts
│       └── package.json
│
├── packages/
│   ├── ui/
│   ├── components/
│   ├── stores/
│   ├── domain/
│   ├── repositories/
│   ├── types/
│   ├── validation/
│   ├── theme/
│   └── config/
│
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## Core Principle

**Share the application, not the routing system.**

```text
               SHARED
 ┌─────────────────────────────────┐
 │ Types                           │
 │ Domain logic                    │
 │ Zustand stores                  │
 │ Repositories                    │
 │ Validation                      │
 │ Business components             │
 │ UI components                   │
 │ Theme/design tokens             │
 └─────────────────────────────────┘
                │
        ┌───────┴────────┐
        │                │
      Expo            Next.js
        │                │
   Expo Router       App Router
        │                │
     Mobile             Web
```

This gives the POS one business/domain codebase while allowing **native UX on Android/iOS and proper web behavior through Next.js**.
