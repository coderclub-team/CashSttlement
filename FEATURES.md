# CashSttlement Features

## Phase 1: Core POS + Drawer Navigation
✅ Implemented

- Table management with area grouping
- Cart-based ordering with menu categories
- KOT (Kitchen Order Ticket) system with initial + modification tickets
- KOT management (edit, delete, cancel items)
- Hold/resume orders
- Basic billing with discount support (% or flat)
- Payment methods: Cash, Card, UPI, Net Banking, Credit
- Settlement flow with table availability
- Table swap & merge operations
- Drawer sidebar navigation with animation

---

## Phase 2: Order Types, Smart Table Cards, Item/Table Swapping & Extended Billing
🚧 In Development

### Feature: Order Type Selection
- **Description**: Classify orders as Dine-in, Take-away, Pick-up, or Delivery
- **Location**: Top-right button on home/order screens
- **UI**: Modal selector with 4 options + icon per type
- **Storage**: Stored in Order object, changeable before settlement
- **Display**: Badge on order screen header
- **Use Cases**: 
  - Affects packaging/handling in kitchen
  - Relevant for delivery/pickup orders
  - May tie into reporting and revenue tracking (future)

### Feature: KOT Status on Table Cards
- **Description**: Display KOT statuses directly on home screen table cards
- **Location**: Table card UI in area grid
- **Display**:
  - Up to 2 KOTs shown inline with status badges
  - Colors: Yellow (SENT), Teal (IN_PROGRESS), Green (COMPLETED)
  - "+X more" label if exceeds 2
- **Interaction**: Tap any KOT badge → Navigate to KOT detail screen
- **Benefit**: Kitchen status visible at a glance without navigating away

### Feature: Item Swapping Between Tables
- **Description**: Move specific items from one table's order to another
- **Location**: "Swap Items" button on order screen
- **Workflow**:
  1. User selects "Swap Items"
  2. Modal shows current order items with checkboxes
  3. User selects target table from dropdown
  4. Items move to target order
  5. Source order updates (items removed)
- **Use Case**: Customer moves to different table or merges with adjacent table

### Feature: Table Move/Swap
- **Description**: Move an entire order from one table to another
- **Location**: "Move Order" button on order screen
- **Workflow**:
  1. User selects "Move Order"
  2. Modal shows available tables (AVAILABLE status)
  3. Confirm move
  4. Order moves to target table
  5. Source table becomes available
- **Use Case**: Merge nearby tables, guest migration

### Feature: Container Charges
- **Description**: Add packaging/container charges to bill (fixed or per-item)
- **Location**: "Container Charges" section in billing screen
- **Modes**:
  - **FIXED**: Single amount applied to order (e.g., ₹5 per order)
  - **PER_ITEM**: Each item has configurable charge (e.g., Coffee ₹2, Biryani ₹5)
- **Calculation**: Included in bill total
- **Use Cases**:
  - Disposable container charges for takeaway
  - Packaging fees for delivery
  - Eco-friendly bag fees

### Feature: Customer Information Collection
- **Description**: Optional form to collect customer details at billing
- **Location**: Collapsible section in billing screen
- **Fields**: Name, Phone, Email, Address (all optional)
- **Storage**: Included in bill record
- **Use Cases**:
  - Delivery address confirmation
  - Customer loyalty tracking
  - Receipt generation with contact info

---

## Future Phases

### Phase 3: Kitchen Display System (KDS)
- Real-time KOT updates
- Kitchen station filtering
- Ready indicators
- Order completion flow
- Multiple terminal support

### Phase 4: Advanced Reporting
- Daily sales by order type
- Container charges tracking
- Customer frequency analytics
- Peak hours analysis
- Staff performance metrics

### Phase 5: Online Ordering Integration
- Customer-facing ordering interface
- Delivery integration
- Order tracking for customers
- Digital menu with images
- Pre-orders & scheduling

### Phase 6: Loyalty & Promotions
- Customer database
- Loyalty points system
- Automated discounts
- Email/SMS notifications
- Referral program

---

## Technical Implementation Notes

### State Management
- **Order Store**: Manages orders, KOTs, items, and new swap/move operations
- **App Store**: Tracks current order type selection, theme, user session

### Component Hierarchy
- Order Type Selector: Modal dialog, globally accessible
- Item Swap Modal: Scoped to order screen
- Table Move Modal: Scoped to order screen
- Container Charges Form: Part of billing screen
- Customer Info Form: Part of billing screen

### Type Safety
- New enums: `OrderType`, `ContainerChargeType`
- Extended interfaces: `Order`, `Bill`, `OrderStore`
- All new fields documented in TYPES.md

### Mobile-First Considerations
- Modals stack vertically on small screens
- Forms scroll horizontally if needed
- Touch targets minimum 44x44 pts
- Keyboard handling for text inputs
- Bottom sheet alternative to modal on mobile
