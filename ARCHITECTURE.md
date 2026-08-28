# Architecture

## Phase 1: Theme & Drawer Sidebar

### Layout Architecture

```
app/_layout.tsx
  └── <AppSidebar>                    // Drawer overlay (all platforms)
        ├── <HamburgerButton />       // ☰ trigger (top-left)
        ├── <DrawerPanel>             // Animated slide-in from left
        │     └── <SidebarContent>    // Logo, nav items, user profile
        ├── <DrawerBackdrop />        // Tap to close
        └── <Stack />                 // Expo Router content (full screen)
```

### Theme System

- CSS custom properties in `global.css` for light/dark modes
- Tailwind config maps variables to color utilities
- NativeWind toggles `.dark` class based on color scheme
- System-adaptive: reads OS preference on mount, respects user override
- Brand colors defined as both CSS variables and Tailwind tokens

### Drawer Sidebar (All Platforms)

- Animated overlay from left edge using `react-native-reanimated`
- Semi-transparent backdrop (tap to close)
- Hamburger button triggers open
- Navigation: Tables, KOT, Day End, Users, Roles, Online, Admin
- Active route highlighted with brand-teal/20 bg + brand-yellow text
- Same behavior on web, tablet, and mobile

### Component Tree (Phase 1)

```
components/
├── layout/
│   ├── app-shell.tsx              # SafeAreaView wrapper
│   ├── app-sidebar.tsx            # Drawer overlay + animation logic
│   ├── sidebar.tsx                # Drawer inner content (nav items)
│   └── hamburger-button.tsx       # ☰ trigger button
```

## Route Structure

```
app/
├── _layout.tsx                    # Root layout (theme, dark mode)
├── index.tsx                      # Dashboard / redirect to /pos
├── +not-found.tsx                 # 404 screen
│
├── dayend/
│   └── index.tsx                  # Serves static HTML from public/dayend/
│
├── pos/
│   ├── _layout.tsx                # POS stack navigator
│   ├── index.tsx                  # Table/area grid (color-coded status)
│   ├── order/
│   │   └── [tableId].tsx          # Cart-based order + menu selection
│   ├── kot/
│   │   ├── index.tsx              # KOT list (all active KOTs)
│   │   └── [kotId].tsx            # KOT detail with edit/delete
│   └── billing/
│       └── [tableId].tsx          # Bill, discount, payment, settlement
│
├── online/
│   └── index.tsx                  # Under Construction placeholder
│
├── admin/
│   └── index.tsx                  # Under Development placeholder
│
├── users/
│   ├── _layout.tsx                # Users section layout
│   ├── index.tsx                  # User list
│   ├── new.tsx                    # Create user
│   └── [userId].tsx               # Edit user
│
└── roles/
    ├── _layout.tsx                # Roles section layout
    ├── index.tsx                  # Role list
    └── [roleId].tsx               # Role detail/edit
```

## Component Architecture

```
components/
├── ui/                            # RN Reusables (shadcn/ui style)
│   ├── button.tsx                 # Button with variants (default, destructive, outline, secondary, ghost)
│   ├── card.tsx                   # Card, CardHeader, CardTitle, CardContent, CardFooter
│   ├── badge.tsx                  # Badge with variants (default, secondary, destructive, success, warning, info)
│   ├── input.tsx                  # Text input
│   ├── separator.tsx              # Horizontal/vertical separator
│   ├── avatar.tsx                 # Avatar with initials
│   ├── tabs.tsx                   # Tabs, TabsList, TabsTrigger, TabsContent
│   ├── dialog.tsx                 # Modal dialog
│   └── sheet.tsx                  # Bottom sheet
│
├── layout/                        # App shell components
│   ├── app-shell.tsx              # SafeAreaView wrapper
│   ├── sidebar.tsx                # Desktop sidebar navigation (brand colors)
│   └── header.tsx                 # Top bar with back + actions
│
└── pos/                           # POS-specific components
    ├── table-grid.tsx             # Table/area grid
    ├── order-panel.tsx            # Order items list
    ├── kot-card.tsx               # KOT status card
    └── menu-item-card.tsx         # Menu item for selection
```

## KOT Workflow

```
Table Selected → Add to Cart → Send KOT → Kitchen Receives
                        ↓
              Hold Order (kitchen pauses)
                        ↓
           Modify Items → Modification KOT
                        ↓
        Cancel Items → CANCELLED section on KOT
                        ↓
         Cancel Order → All items cancelled
                        ↓
         Generate Bill → Apply Discount → Payment → Settlement
```

### KOT Modification Rules

- Never regenerate original KOT
- Generate modification KOT with ADDED/CANCELLED sections
- Kitchen sees clear changes

Example:
```
KOT #1024 — MODIFICATION

ADDED
1 × Coffee

CANCELLED
1 × Vada
```

### Multiple KOTs Per Order

Each order can have multiple KOTs:
- **KOT #1001** — INITIAL (Butter Chicken, Naan)
- **KOT #1002** — MODIFICATION (Coffee added, Vada cancelled)

## Order States

| Status | Description |
|--------|-------------|
| OPEN | Active order, items can be modified |
| HELD | Order paused, kitchen stops preparation |
| BILLED | Bill generated, awaiting payment |
| SETTLED | Payment completed, order closed |
| CANCELLED | Order cancelled |

## Item States

| Status | Description |
|--------|-------------|
| ACTIVE | Item in current order |
| SENT | Item sent to kitchen via KOT |
| CANCELLED | Item cancelled from order |

## Table Status & Colors

| Status | Color | Hex | Meaning |
|--------|-------|-----|---------|
| AVAILABLE | Black | `#171313` | Empty, no order |
| OCCUPIED | Orange | `#FF9500` | Order in progress |
| SETTLED | Green | `#22C55E` | Payment settled |
| RESERVED | Yellow | `#FFD900` | Table reserved |

## Billing & Payment

### Discount Types
- **NONE** — No discount
- **PERCENTAGE** — Percentage off subtotal (e.g., 10%)
- **FLAT** — Fixed amount off (e.g., ₹100)

### Payment Methods
- CASH, CARD, UPI, NET_BANKING, CREDIT

### Settlement Flow
1. Generate Bill (with optional discount)
2. Select Payment Method → Pay
3. Settlement → Table becomes available

## Table Operations

### Swap Table
Move an order from one table to another:
```
Order on Table 5 → Swap → Order now on Table 3
```

### Merge Tables
Combine two orders into one:
```
Order A (Table 1) + Order B (Table 3) → Merged Order on Table 3
```
- All items combined
- Source order cancelled
- Target order retains merged table IDs

## Kitchen Stations

| Station | Menu Items |
|---------|-----------|
| KITCHEN | Main dishes, appetizers |
| BAR | Beverages, cocktails |
| TANDOOR | Tandoor items |
| DESSERT | Desserts |
| BAKERY | Bakery items |

## State Management (Zustand)

### Order Store
- Active/held/settled orders
- Add/remove/modify items
- Hold/resume orders
- Cancel items/orders
- KOT generation (initial + modification)
- KOT item edit/delete/cancel
- Bill generation with discount
- Payment processing
- Order settlement
- Table swap & merge

### App Store
- Current table selection
- Theme preference
- User session

## Data Flow

```
Mock Repository (lib/mock/)
        ↓
Zustand Store (stores/)
        ↓
React Components (components/)
        ↓
Expo Router Pages (app/)
```

Mock repositories are temporary implementations of future backend services. Domain logic should not depend on mock data directly.

---

## Phase 2: Order Types, KOT Display, Item/Table Swapping & Billing Extensions

### Order Type Selection Architecture

```
app/pos/index.tsx (Home Screen)
  ├── Header: [Hamburger] [Title] [Order Type Button ▼]
  │
  └── Order Type Selector Modal (components/pos/order-type-selector.tsx)
      ├── DINE_IN
      ├── TAKE_AWAY
      ├── PICK_UP
      └── DELIVERY
```

**State Management:**
- `app-store.ts`: Add `currentOrderType?: OrderType` + `setCurrentOrderType(type)` function
- Selection persists through order → KOT → billing flow
- Displayed as badge on order screen header

### KOT Visibility on Home Screen

**Enhancement to Table Cards** (`app/pos/index.tsx`):
```
Table Card (T5)
├── Table number + capacity
├── Status indicator (dot)
├── KOT Status Row (NEW)
│   ├── KOT #1001 [yellow badge: SENT]
│   ├── KOT #1002 [teal badge: IN_PROGRESS]
│   └── KOT #1003 [green badge: COMPLETED]
└── Tap KOT badge → Navigate to `/pos/kot/[kotId]`
```

**Logic:**
- Query all KOTs for order associated with table
- Group by status: SENT (yellow), IN_PROGRESS (teal), COMPLETED (green)
- Show up to 2 KOTs inline, "+X more" if exceeds
- Tapping KOT badge navigates directly to KOT detail screen

### Item & Table Swapping Features

#### Item Swap Workflow

```
User clicks "Swap Items" on order screen
  ↓
Item Swap Modal Opens (components/pos/item-swap-modal.tsx)
  ├── Left Panel: Current Order Items (with checkboxes)
  ├── Right Panel: Available Tables (dropdown)
  └── "Move Selected" button
  ↓
Selected items move to target table's order
Source order updates (items removed)
Target order updates (items added)
Toast confirmation
```

#### Table Move/Swap Workflow

```
User clicks "Move Order" on order screen
  ↓
Table Move Modal Opens (components/pos/table-move-modal.tsx)
  ├── Current order summary
  ├── Available tables list
  │   └── Filter by status = AVAILABLE
  └── "Confirm Move" button
  ↓
Entire order + all items move to target table
Source table becomes AVAILABLE
Target table becomes OCCUPIED (merged if existing order)
```

**New Store Functions** (`stores/order-store.ts`):
- `swapItems(sourceOrderId, targetOrderId, itemIds[]): void`
- `moveOrder(orderId, newTableId): void`

### Container Charges Architecture

**Billing Screen Enhancement** (`app/pos/billing/[tableId].tsx`):

```
Bill Summary Section
  ├── Items List
  ├── Subtotal: ₹800
  ├── Tax (5%): ₹40
  ├── Discount: -₹50
  │
  ├── Container Charges (NEW)
  │   ├── Toggle: [FIXED] [PER_ITEM]
  │   │
  │   ├── If FIXED:
  │   │   └── Amount: [Input: ₹5]
  │   │
  │   └── If PER_ITEM:
  │       ├── Coffee: [Input: ₹2]
  │       ├── Biryani: [Input: ₹5]
  │       └── Water: [Input: ₹0]
  │
  └── Total: ₹835 (includes container charges)
```

**Bill Object Extension** (`types/billing.ts`):
```typescript
interface Bill {
  // ... existing fields
  containerCharges: {
    type: 'FIXED' | 'PER_ITEM';
    amount?: number;              // For FIXED
    itemCharges?: Record<string, number>;  // For PER_ITEM (itemId → charge)
    total: number;                // Calculated total container charges
  };
}
```

### Customer Information Collection

**Billing Screen Extension** (`app/pos/billing/[tableId].tsx`):

```
Billing Form
  ├── Bill Summary (existing)
  │
  ├── Container Charges Section (existing)
  │
  ├── [+ Customer Information] (Collapsible Section - NEW)
  │   ├── Checkbox: "Collect Customer Details?"
  │   │
  │   ├── If checked:
  │   │   ├── Name: [TextInput]
  │   │   ├── Phone: [TextInput]
  │   │   ├── Email: [TextInput]
  │   │   └── Address: [TextInput - multiline]
  │   │
  │   └── (All fields optional)
  │
  ├── Payment Method Selection (existing)
  └── [Pay & Settle] Button
```

**Data Storage** (`types/billing.ts`):
```typescript
interface Bill {
  // ... existing fields
  customerInfo?: {
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
  };
}
```

### New Components Structure

```
components/pos/
├── order-type-selector.tsx    # Modal for DINE_IN/TAKE_AWAY/PICK_UP/DELIVERY
├── item-swap-modal.tsx        # Select items → choose target table
├── table-move-modal.tsx       # Move entire order to table
├── container-charges-form.tsx # FIXED vs PER_ITEM input form
└── customer-info-form.tsx     # Name, phone, email, address inputs
```

### Data Flow (Phase 2)

```
Order Creation
  ├── Set orderType (Dine-in/Take-away/Pickup/Delivery)
  ├── Add items to order
  ├── Optional: Swap items with another order
  ├── Optional: Move order to different table
  ├── Send KOT to kitchen
  ├── View KOT status (shown on home screen)
  │
Billing
  ├── Generate bill with optional customer info
  ├── Add container charges (fixed or per-item)
  ├── Apply discount
  ├── Select payment method
  └── Settle order → Table available
```

### Store Extensions

**New Order Store Functions** (`stores/order-store.ts`):
- `setOrderType(orderId, type)` — Set order type
- `setContainerCharges(orderId, config)` — Set container charges
- `swapItems(sourceOrderId, targetOrderId, itemIds)` — Move items between orders
- `moveOrder(orderId, newTableId)` — Move entire order to table
- Update `generateBill()` to accept `customerInfo` and calculate `containerCharges`

**New App Store Fields** (`stores/app-store.ts`):
- `currentOrderType?: OrderType`
- `setCurrentOrderType(type)` — Update current order type selection
