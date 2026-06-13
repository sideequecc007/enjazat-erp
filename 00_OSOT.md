# 🧭 00 — OSOT: One Source of Truth
## Al Enjazat Technical Works · Workshop ERP

> **This is the master memory file.**
> Claude must read this at the start of every session before making any changes.
> The owner must upload this file + the latest `workshop-erp.jsx` to resume work.

---

## 📋 How to Resume a Session

**Upload these two files and say:**
> "Fix and preview my ERP, then [your request]"

Claude will:
1. Auto-fix the 5 components inside App() — takes 2 seconds
2. Preview the running ERP
3. Apply your requested changes

**NEVER say "preview only, no changes"** — the auto-fix is mandatory or the ERP will crash.

---

## 🏢 Project Identity

| Field | Value |
|-------|-------|
| **Company** | Al Enjazat Technical Works |
| **Location** | Industrial Area, Doha, Qatar |
| **BNI Chapter** | BNI Al Maha, Qatar |
| **Product** | Single-page Workshop Management ERP |
| **Current Version** | v11 |
| **Current File** | `workshop-erp.jsx` |
| **Line Count** | ~6,539 lines |
| **Stack** | React 18, single JSX file, in-memory state, pure SVG charts |
| **Target Stack (v8+)** | React + Supabase (PostgreSQL) + Vercel |
| **Currency** | QAR — **No VAT anywhere — ever** |
| **Language** | English + Arabic (bilingual toggle built-in) |

---

## ✅ Implemented Modules — 20 Tabs

| Tab ID | Icon | Module | Key Features |
|--------|------|--------|-------------|
| `dashboard` | 📊 | Dashboard | 5 SVG pie charts, 8 KPI tiles, staff workload, date filter |
| `enquiries` | 📞 | Enquiries | CRUD, convert → Customer + Vehicle |
| `vehicles` | 🚗 | Vehicles | Reg expiry alerts, create job card |
| `calendar` | 📅 | Calendar | Monthly booking grid, appointments, upcoming panel |
| `inspection` | 🔍 | Vehicle Inspection | 5-section pre-job form, photo notes, WhatsApp send, bilingual |
| `jobs` | 📋 | Job Cards | Click-to-expand, inspection checklist (11 items), → Quotation pre-fill |
| `quotations` | 📄 | Quotations | Inventory search, loyalty discount, job card reference, → Invoice |
| `invoices` | 🧾 | Invoices | New window on click, partial payment, discount (% + QAR), payment history |
| `inventory` | 📦 | Inventory | Parts + Services, stock qty, reorder alerts, auto-deduct on invoice |
| `purchases` | 🛒 | Purchases | CRUD, links to inventory for auto-restock |
| `suppliers` | 🏭 | Suppliers | Master list, contact details, credit terms, purchase history |
| `expenses` | 💳 | Expenses | CRUD, by category |
| `reports` | 📈 | Reports | 3 groups, 9 sub-tabs incl. P&L, Trial Balance, Balance Sheet, Vehicle History |
| `sop` | 📗 | SOP Manual | Expandable standard operating procedures |
| `loyalty` | 🏆 | Loyalty | Per-customer tiers, earned/redeemed, configurable % |
| `alerts` | 🔔 | Alerts + Notifications | Reg expiry, service reminders, low stock, overdue invoices, expiring staff docs |
| `bni` | 🤝 | BNI Network | Lead tracking (display only — CRUD missing) |
| `staff` | 👷 | Staff | HR details, 3% service charge allocation |
| `timesheet` | 🕐 | Timesheet | Monthly attendance grid, P/A/L/H, hours tracking |
| `settings` | ⚙️ | Settings | 6 folder tabs: Logo, Company, Alerts, Loyalty, App Info, Roadmap |

---

## 🔑 Critical Technical Rules — NEVER VIOLATE

| # | Rule | Consequence |
|---|------|-------------|
| 1 | **No VAT** — ever | Owner requirement |
| 2 | **All 11 components at module level** outside App() | React crashes on every render |
| 3 | **No useState inside render functions** | Rules of Hooks — crash |
| 4 | **No window.confirm** | Blocked in sandboxed iframes |
| 5 | **No localStorage** | Not available in Claude artifacts |
| 6 | **No prompt()** | Blocked in sandboxed iframes — use inline inputs |
| 7 | **SVG charts only** | No recharts/d3 dependency |
| 8 | **Pass iItems directly to saveInvoice(iItems)** | Async state race — stock won't deduct |
| 9 | **AR must be declared before tabs** | "Cannot access AR before initialization" crash |
| 10 | **Serial # column on every list** | Owner requirement |

---

## 🧩 Module-Level Components (11 — must stay outside App)

`InputRow` · `ModalWrap` · `Badge` · `Card` · `MetricCard` · `PieChart` · `ChartCard` · `StaffField` · `StaffRow` · `SettingsRow` · `SettingsSection`

---

## 🔧 Auto-Fix (runs every upload)

Every downloaded file has these 5 issues — fixed automatically on upload:

| Issue | Fix |
|-------|-----|
| `PieChart` inside `renderDashboard` | Move to module level |
| `ChartCard` inside `renderDashboard` | Move to module level |
| `G` + `R` inside staff modal | Rename to `StaffField` + `StaffRow`, move to module level |
| `SRow` inside `renderSettings` | Convert calls to `<SettingsRow>` JSX, move to module level |
| Double `return (` in renderDashboard | Remove the duplicate |

---

## 📊 Reports Sub-tabs (9 total)

| Group | Sub-tabs |
|-------|---------|
| 📊 Sales & Receivables | Sales Report, Purchase Report, Statement of Accounts, Ageing Bills |
| 💹 Financial Statements | Profit & Loss, Trial Balance, Balance Sheet |
| 👥 CRM & Customers | Customers, Vehicle Service History |

---

## ⚙️ Settings Sections (6 folders)

`🖼️ Company Logo` · `🏢 Company Information` · `🔔 Alert Thresholds` · `🏆 Loyalty Programme` · `ℹ️ Application Info` · `🚀 Planned Upgrades`

---

## 🔜 Next Session — 6 Quick Wins to Build

| # | Feature | Priority |
|---|---------|----------|
| 1 | **Customers tab in sidebar** | HIGH — most used daily |
| 2 | **BNI CRUD** — Add/Edit/Delete leads | HIGH — currently read-only |
| 3 | **Actual Cost field on job card modal** | HIGH — financial accuracy |
| 4 | **Mileage/Odometer on vehicle + job cards** | HIGH — core auto feature |
| 5 | **Payment Receipt print button** | MEDIUM — customer expectation |
| 6 | **KPI strips on Expenses + Purchases** | MEDIUM — better visibility |

---

## 🐛 Known Issues

| Issue | Workaround |
|-------|-----------|
| Data resets on page refresh | Export All CSV from Settings |
| Downloaded file needs auto-fix before running | Say "Fix and preview my ERP" |
| BNI tab is read-only (no CRUD) | Planned for next session |
| Customers not in sidebar | Access via Reports → CRM → Customers |
| Loyalty tab uses hardcoded 10% in one place | Minor display issue only |

---

## 📝 Version History

| Version | Key Changes |
|---------|-------------|
| v1–v4 | Core ERP: customers, vehicles, jobs, quotations, invoices, purchases, expenses |
| v5–v6 | Reports (4 sub-tabs), serial numbers, reg expiry, loyalty |
| v7 | Dashboard SVG pie charts, staff workload |
| v8 | Enquiry conversion, 3% staff allocation, inventory search |
| v9 | Suppliers module, calendar, timesheet, job checklist |
| v10 | Reports expanded (9 sub-tabs), settings folder nav, global search, breadcrumbs |
| v11 | Vehicle Inspection form (photos + WhatsApp), Arabic/bilingual, dark mode, invoice discount, notification centre, partial payments, stock tracking |

---

## 🔄 Key Business Logic

```js
// Invoice stock deduction — ALWAYS pass items directly
saveInvoice(iItems)   // never setForm() then saveInvoice()

// 3% staff service charge
pool = job.actualCost * 0.03
share = pool / activeStaffCount

// Loyalty discount
earned = settings.loyaltyEnabled
  ? totalPaidSpend * (settings.loyaltyDiscountPct / 100)
  : 0

// AR must be declared BEFORE tabs array
const AR = lang === "ar"   // line ~269
const tabs = [...]          // line ~271
```

---

*Last updated: v11 · Session end · Al Enjazat Technical Works*
