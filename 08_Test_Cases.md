# 🧪 08 — Test Cases
## Al Enjazat Technical Works · Workshop ERP

---

## How to Use This Document

Run these tests after every change to the ERP. Mark ✅ Pass or ❌ Fail.
Any ❌ must be fixed before sharing the file.

---

## TC-01: Application Loads

| Step | Expected |
|------|----------|
| Open the artifact / preview | App renders without error |
| Sidebar visible | 16 tabs showing icons + labels |
| Dashboard loads | Pie charts visible (or "No data" placeholders) |
| No console errors | Zero red errors in browser console |

---

## TC-02: Enquiry → Vehicle Conversion

| Step | Expected |
|------|----------|
| Go to Enquiries → click ➕ New Enquiry | Modal opens |
| Fill: Customer Name, Mobile, Vehicle Brand, Model, Year | Fields accept input |
| Save | Enquiry appears in list with status "New" |
| Click "🚗 Convert to Vehicle" | Confirmation notification appears |
| Check Enquiries tab | Enquiry **no longer in list** |
| App navigates to Vehicles tab | Vehicles tab is now active |
| Find new vehicle in list | Vehicle exists with correct make/model/year |
| Plate number | Empty — needs filling in |

---

## TC-03: Job Card → Quotation → Invoice Flow

| Step | Expected |
|------|----------|
| Create job card for existing vehicle | J00x created |
| Click "→ Quotation" on job card | Quotation modal opens, vehicle pre-filled |
| Add line items by searching inventory | Type "oil" → dropdown shows matching items |
| Click inventory item | Row fills with desc, rate, total |
| Save quotation | Q00x appears, status = Draft |
| Click quotation → Expand | Details visible |
| Click "✉️ Mark Sent" | Status → Sent |
| Click "✅ Mark Accepted" | Status → Accepted |
| Click "🧾 → Create Invoice" | Navigates to Invoices, modal opens pre-filled |
| Save invoice | INV00x created, quotation status → Invoiced |

---

## TC-04: Inventory Stock Deduction

| Step | Expected |
|------|----------|
| Note current stock of a Part item (e.g. IN002 = 30 units) | Record the number |
| Create new invoice | Add that Part item from inventory search |
| Set qty = 3 | Rate and total auto-fill |
| Save invoice | Success notification mentions "part(s) deducted" |
| Go to Inventory tab | IN002 qty now = 27 (reduced by 3) |
| Check stock badge colour | Green / Yellow / Red based on minQty |

---

## TC-05: Partial Payment

| Step | Expected |
|------|----------|
| Find an Unpaid invoice (e.g. QAR 500) | Confirm balance = QAR 500 |
| Click "💳 Record Payment" button | Payment modal opens |
| Invoice summary shows total, paid=0, balance=500 | Correct values |
| Click "50%" quick button | Amount field fills with QAR 250 |
| Select method = Bank Transfer | Dropdown works |
| Enter a reference note | Text accepted |
| Save | Notification: "Payment of QAR 250 recorded" |
| Invoice list | Status badge = **Partial**, balance shown = QAR 250 |
| Click "💳 Record Payment" again | Payment history shows first payment |
| Record remaining QAR 250 | Total paid = QAR 500 |
| Invoice status | **Paid** |

---

## TC-06: Purchase → Inventory Restock

| Step | Expected |
|------|----------|
| Note current stock of IN001 (Engine Oil) | e.g. 24 units |
| Go to Purchases → New Purchase | Modal opens |
| Link to Inventory Item → select "Castrol — Engine Oil" | Dropdown works |
| Set qty = 6 | Green confirmation: "Saving will add 6 units to stock" |
| Save | "Purchase recorded! +6 units added to stock." |
| Go to Inventory | IN001 qty = 30 |

---

## TC-07: Low Stock Alert

| Step | Expected |
|------|----------|
| Edit inventory item IN003 (Spark Plugs) | Currently qty=4, minQty=5 |
| Save without changes | — |
| Inventory tab | ⚠️ Low (4) badge on that row |
| KPI strip | "⚠️ Low Stock: 1" shown in red |
| Alert banner | "1 item needs restocking" banner visible |
| Click "View Low Stock" | Filter shows only low-stock items |
| Alerts tab | Spark Plugs listed in alerts |

---

## TC-08: Invoice Window (New Browser Tab)

| Step | Expected |
|------|----------|
| Click any invoice row | New browser tab opens |
| Letterhead | "Al Enjazat Technical Works" gradient header |
| Meta bar | Customer, Vehicle, Invoice Details visible |
| Line items table | All items listed with qty, rate, total |
| Totals block | Sub-total → Discount → **INVOICE TOTAL** → **Amount Paid** → **BALANCE DUE** |
| Paid invoice | Shows "✓ PAID IN FULL" stamp, no balance row |
| Partial invoice | Shows progress bar + balance due in red |
| Print button | Triggers browser print dialog |
| VAT | Nowhere on the invoice |

---

## TC-09: Global Date Filter

| Step | Expected |
|------|----------|
| Set gFrom = 2024-01-01, gTo = 2024-03-31 | Blue date bar shows "Filtering: 2024-01-01 → 2024-03-31" |
| Check Invoices tab | Only invoices in range shown |
| Check Reports → Sales Report | Only invoices in range in report |
| Check Reports → P&L | Financial totals reflect date range only |
| Click ✕ Clear | All dates reset, full data shows again |

---

## TC-10: Loyalty Programme Settings

| Step | Expected |
|------|----------|
| Go to Settings → Loyalty Programme | Section opens |
| Toggle Enable = OFF | Toggle turns grey |
| Open quotation modal for customer with spend | Loyalty banner **not shown** |
| Toggle Enable = ON | Toggle turns green |
| Change discount % to 15 | Input accepts value 1–50 |
| Open quotation modal | Banner shows 15% discount |
| Deselect "AC" category | AC unchecked |
| Settings save | 9 of 10 categories selected |

---

## TC-11: Reports — Financial Statements

| Step | Expected |
|------|----------|
| Go to Reports | 3 folder groups visible |
| Click "💰 Profit & Loss" | Sidebar highlights P&L, content loads |
| KPI cards visible | Total Billed, Received, Purchases, Expenses, Net Profit |
| P&L statement | Income → Cost of Sales → Expenses → NET PROFIT |
| Click "⚖️ Trial Balance" | Balanced/Unbalanced indicator shown |
| Click "🏦 Balance Sheet" | Assets = Liabilities + Equity check shown |
| Click ← All Reports | Returns to landing page |

---

## TC-12: Staff 3% Allocation

| Step | Expected |
|------|----------|
| Ensure at least 1 completed job exists | Job status = Completed |
| Go to Staff → click any staff member | Card expands |
| KPI tiles | "🎁 3% Allocation: QAR x.xx" shown |
| Allocation table | Rows for each completed job |
| Columns | Job ID, Job Type, Service Charge, 3% Pool, Your Share |
| Calculation | Job QAR 450, 3 staff → pool = QAR 13.50 → each = QAR 4.50 |

---

## TC-13: Settings Navigation (Folder Pattern)

| Step | Expected |
|------|----------|
| Click Settings tab | 6 folder rows visible (Logo, Company, Alerts, Loyalty, App Info, Roadmap) |
| Click Company Information | Right panel shows form fields |
| Left sidebar | "Company Information" highlighted with blue left border |
| Edit company name | Input accepts text |
| Click ← All Settings | Returns to 6-card landing |
| Click Loyalty Programme | Loyalty form loads |

---

## TC-14: No VAT Anywhere

| Step | Expected |
|------|----------|
| Check any invoice total | No VAT row |
| Check quotation total footer | Says "Total (No VAT)" |
| Check P&L report | No VAT line |
| Check printed invoice window | "No VAT applied" in footer |

---

## TC-15: Auto-Fix Script (on file upload)

| Step | Expected |
|------|----------|
| Upload any `workshop-erp-xx.jsx` file | Script runs in <3 seconds |
| Script finds PieChart, ChartCard, G, R, Section, Row/SRow | All 6 (or fewer if already fixed) detected |
| Moves to module level | All components at module level |
| Zero components inside App() | Verification passes |
| File presented for preview | Runs without error |

---

*Last updated: v11 · May 2025*
