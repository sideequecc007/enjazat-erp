# 📋 01 — Project Specifications
## Al Enjazat Technical Works · Workshop ERP

---

## 1. Project Overview

| Field | Detail |
|-------|--------|
| **Client** | Al Enjazat Technical Works |
| **Location** | Industrial Area, Doha, Qatar |
| **Industry** | Automotive Workshop — Vehicle Service & Repair |
| **Product** | Single-page Workshop Management ERP |
| **BNI Chapter** | BNI Al Maha, Qatar |
| **Currency** | QAR — No VAT applied anywhere |
| **Language** | English (Arabic planned for v8+) |
| **Current Version** | v11 |
| **File** | `workshop-erp.jsx` (~4,740 lines) |

---

## 2. Business Purpose

Al Enjazat Technical Works needed a fully integrated workshop management system to:
- Track customer enquiries from first contact through to completed job
- Manage vehicle records, job cards, quotations, and invoices in one place
- Control parts inventory with real-time stock deductions
- Monitor business financials (P&L, Balance Sheet, Trial Balance)
- Manage staff, allocate service charge commissions
- Run a loyalty programme for repeat customers
- Track BNI network leads and referrals
- Stay compliant — no VAT, QAR currency throughout

---

## 3. Scope — Current Version (v11)

### 3.1 Implemented Modules (16 Tabs)

| # | Tab | Module | Key Functionality |
|---|-----|--------|-------------------|
| 1 | `dashboard` | Dashboard | 5 SVG pie charts, KPI strip, staff workload, recent jobs |
| 2 | `enquiries` | Enquiries | CRUD, convert to vehicle (disappears, navigates to Vehicles) |
| 3 | `vehicles` | Vehicles | Registration expiry alerts, create job card button per row |
| 4 | `jobs` | Job Cards | Click-to-expand, priority, WhatsApp, → Quotation |
| 5 | `quotations` | Quotations | Inline inventory search, loyalty discount, click-to-expand, → Invoice |
| 6 | `invoices` | Invoices | Click opens new window, partial payment, payment history, stock deduction |
| 7 | `inventory` | Inventory | Parts + Services, stock qty, reorder levels, low-stock alerts |
| 8 | `purchases` | Purchases | CRUD, links to inventory for auto-restock |
| 9 | `expenses` | Expenses | CRUD, by category |
| 10 | `reports` | Reports | 3 groups, 8 sub-tabs with sidebar nav |
| 11 | `sop` | SOP Manual | Expandable procedures |
| 12 | `loyalty` | Loyalty | Configurable %, tiers, eligible categories |
| 13 | `alerts` | Alerts | Registration expiry, service reminders, WhatsApp |
| 14 | `bni` | BNI Network | Lead tracking, referral management |
| 15 | `staff` | Staff | HR details, 3% service charge allocation per job |
| 16 | `settings` | Settings | 6 folder tabs: Logo, Company, Alerts, Loyalty, App Info, Roadmap |

### 3.2 Reports — 8 Sub-tabs in 3 Groups

| Group | Reports |
|-------|---------|
| 📊 Sales & Receivables | Sales Report, Purchase Report, Statement of Accounts, Ageing Bills |
| 💹 Financial Statements | Profit & Loss, Trial Balance, Balance Sheet |
| 👥 CRM & Customers | Customers (with vehicle sub-tab) |

---

## 4. Workflow — Core Business Flow

```
Enquiry → Vehicle Record → Job Card → Quotation → Invoice → Payment
                                                          ↓
                                               Inventory Stock Deducted
                                               Loyalty Points Earned
                                               3% Staff Allocation Applied
```

---

## 5. Out of Scope (Current Version)

- Cloud/database persistence (data resets on refresh)
- Multi-user login with roles
- WhatsApp Business API (manual link only)
- Booking calendar
- Barcode scanner
- Arabic interface
- PDF generation
- Customer portal

---

## 6. Planned — v8+ (Target Stack)

| Feature | Priority |
|---------|----------|
| Supabase / PostgreSQL backend | HIGH |
| Multi-user login (Owner / Supervisor / Mechanic) | HIGH |
| PDF invoice generation | MEDIUM |
| WhatsApp Business API auto-send | MEDIUM |
| Appointment booking calendar | MEDIUM |
| Arabic bilingual toggle | LOW |
| Barcode scanner for inventory | LOW |
| Customer self-service portal | LOW |

---

*Last updated: v11 · May 2025*
