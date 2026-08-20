# CashSttlement

A day-end cash reconciliation web app for tracking opening balance, sales, expenses, and verifying physical cash against expected amounts.

## Features

- **Opening Balance** — Enter the day's starting cash amount
- **Cash Sales** — Record today's cash sales
- **Expenses** — Add multiple expenses with reason and amount; remove any entry
- **Cash Denomination** — Count physical cash by denomination (₹500 to ₹1); auto-fill current cash from total
- **Current Cash** — Enter manually or use denomination total
- **Live Status** — Real-time display of cash balanced, excess, or shortage
- **Receipt Summary** — Print-style day-end summary with all details
- **Share Report** — Copy or share the report via native share sheet (on supported devices)

## Tech Stack

- Vanilla HTML/CSS/JS (no frameworks)
- Google Fonts: Bebas Neue, Space Grotesk, JetBrains Mono
- Mobile-first responsive design
- Dark theme with ember/orange accents

## Usage

Open `index.html` in any modern browser. No server required.

```bash
open index.html
```

## How It Works

```
Expected Cash = Opening Balance + Cash Sales - Total Expenses
Difference    = Current Cash - Expected Cash
```

- **Difference = 0** → Cash Balanced
- **Difference > 0** → Cash Excess
- **Difference < 0** → Cash Shortage

## License

MIT
