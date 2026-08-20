# CashSttlement

A day-end cash reconciliation web app for tracking opening balance, sales, expenses, and verifying physical cash against expected amounts.

## Features

- **Opening Balance** — Enter the day's starting cash amount
- **Cash Sales** — Record today's cash sales
- **Expenses** — Add multiple expenses with reason and amount; remove any entry
- **Cash Denomination** — Count physical cash by denomination (₹500 to ₹1); auto-fill current cash from total
- **Current Cash** — Enter manually or use denomination total
- **Notes** — Add notes (default placeholder: "Last order ID")
- **Live Status** — Real-time display of cash balanced, excess, or shortage
- **Receipt Summary** — Print-style day-end summary with Indian date-time format (day, date, month, year, hours, minutes, seconds, milliseconds)
- **Share Report** — Copy or share the report via native share sheet (on supported devices)
- **Save to Google Sheets** — Send report data to a Google Sheet via Apps Script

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

## Google Sheets Integration

### Setup

1. Create a new Google Sheet and note the Spreadsheet ID from the URL
2. Open **Extensions > Apps Script** in Google Sheets
3. Paste this script and replace `SHEET_NAME` with your sheet name:

```javascript
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1');
  sheet.appendRow(data.row);
  return ContentService.createTextOutput('OK');
}
```

4. Deploy as **Web App**:
   - Click **Deploy > New deployment**
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and copy the web app URL

5. In `index.html`, set the endpoint:

```javascript
const SHEETS_ENDPOINT = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
```

### Columns written to sheet

| Column | Content |
|--------|---------|
| A | Date & Time (Indian format) |
| B | Opening Balance |
| C | Cash Sales |
| D | Total Expenses |
| E | Expense Details |
| F | Expected Cash |
| G | Current Cash |
| H | Status |
| I | Notes |
| J | Denomination Details |
| K | Physical Cash Total |

## License

MIT
