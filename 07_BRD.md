# 📘 07 — Business Requirements Document (BRD)
## Al Enjazat Technical Works · Workshop ERP

---

## 1. Business Context

Al Enjazat Technical Works is a vehicle service and repair workshop based in the Industrial Area, Doha, Qatar. The business serves individual vehicle owners, fleet operators, and BNI (Business Network International) referral contacts.

**Core needs driving this ERP:**
- Replace paper-based job cards and invoices
- Track revenue, expenses, and profitability
- Manage parts inventory — know what's in stock at all times
- Retain customers through a loyalty reward programme
- Monitor staff workload and share revenue commission
- Stay compliant: QAR currency, no VAT

---

## 2. Business Rules

### 2.1 Currency & Tax
| Rule | Detail |
|------|--------|
| Currency | QAR only — no multi-currency in v11 |
| VAT | **NEVER applied** — explicitly removed by owner |
| Rounding | All totals to 2 decimal places |

### 2.2 Enquiry → Vehicle Conversion
| Rule | Detail |
|------|--------|
| On convert | New Customer record created from enquiry data |
| On convert | New Vehicle record created with brand/model/year |
| On convert | Enquiry record **deleted** from list (not marked) |
| On convert | User auto-navigated to Vehicles tab |
| Plate number | Left blank — must be filled in after conversion |
| Status options | New / Contacted / Closed only (no "Converted" status) |

### 2.3 Job Cards
| Rule | Detail |
|------|--------|
| Priority levels | Normal / High / Urgent |
| Status flow | Pending → In Progress → Waiting for Parts → Completed → (Cancelled) |
| Service charge | 3% of each completed job's actual/estimated cost goes to staff pool |
| Staff allocation | Pool ÷ number of active staff = each member's share |
| Job → Quotation | Pre-fills vehicle, customer, job type on quotation form |

### 2.4 Quotations
| Rule | Detail |
|------|--------|
| Status flow | Draft → Sent → Accepted → Invoiced |
| Line items | Searchable from inventory — type to filter, click to add |
| Loyalty | Shown if customer has earned discount and `loyaltyEnabled = true` |
| Convert | Accepted quotation → creates Invoice, quotation status → Invoiced |
| On convert | Navigates to Invoices, opens invoice edit modal immediately |

### 2.5 Invoices
| Rule | Detail |
|------|--------|
| Status | Unpaid → Partial → Paid (auto-calculated) |
| Partial payment | Each payment recorded with amount, method, date, reference |
| Payment methods | Cash / Card / Bank Transfer / Cheque / Online |
| Stock deduction | On **new** invoice save: qty of linked Part items deducted from inventory |
| Edit deduction | On edit: difference between old and new qty adjusted in inventory |
| Balance | `total - paid` — shown on invoice row and in window |
| VAT | Never applied |
| Print | Opens new browser window with professional letterhead layout |

### 2.6 Inventory
| Rule | Detail |
|------|--------|
| Types | Part (has stock qty) / Service (no stock tracking) |
| Stock deduction | Automatic when invoice saved (Parts only, linked via itemId) |
| Restock | Automatic when purchase saved (if linked via inventoryItemId) |
| Low stock | Alert when `qty ≤ minQty` and `minQty > 0` |
| Out of stock | When `qty = 0` |
| Stock value | `qty × unitCost` per item |
| Services | `qty = 0`, `minQty = 0`, no deduction |

### 2.7 Purchases
| Rule | Detail |
|------|--------|
| Link to inventory | Optional — dropdown to select inventory Part |
| Auto-restock | If linked, `inventory.qty += purchase.qty` on save |
| No link | Purchase recorded but inventory not affected |
| Notification | Tells user how many units were added |

### 2.8 Loyalty Programme
| Rule | Detail |
|------|--------|
| Enabled | Configurable in Settings (on/off toggle) |
| Discount % | Configurable 1–50%, default 10% |
| Earned from | Total paid spend × discount% |
| Min spend | Configurable threshold before loyalty activates |
| Expiry | Configurable days (0 = never expires) |
| Tiers | Bronze (≥ QAR 500) / Silver (≥ QAR 2,000) / Gold (≥ QAR 5,000) — all configurable |
| Category eligibility | 10 categories selectable per setting |
| Show banner | Only shown in quotation/invoice modal when `loyaltyEnabled = true` |

### 2.9 Staff
| Rule | Detail |
|------|--------|
| 3% pool | `job.actualCost || job.estimatedCost × 0.03` per completed job |
| Split | Pool shared equally among all **Active** staff |
| Display | Each staff member sees their total allocation + per-job breakdown |
| Roles | Supervisor / Electrician/AC / Mechanic |
| Documents | Passport, QID, Contract — with expiry tracking |

### 2.10 Reports
| Rule | Detail |
|------|--------|
| All reports | Respect global date range filter |
| P&L | Revenue received − purchases − expenses = net profit |
| Trial Balance | Debits = Credits check (balanced indicator) |
| Balance Sheet | Assets = Liabilities + Equity check |
| Ageing bills | Bucketed: 0–30 / 31–60 / 61–90 / 90+ days |
| Statement | Per-customer running total: billed, paid, outstanding |

### 2.11 Alerts
| Rule | Detail |
|------|--------|
| Reg expiry | Vehicles with `registrationExpiry` within `settings.regAlertDays` days |
| Service reminder | Jobs completed more than `settings.serviceAlertDays` days ago |
| WhatsApp | Pre-filled message button for each alert |
| Low stock | Inventory items where `qty ≤ minQty` |

### 2.12 BNI Network
| Rule | Detail |
|------|--------|
| Leads | Track referral source, customer name, status, deal value |
| Status | Pending / Contacted / Converted / Lost |
| No VAT | Values in QAR only |

---

## 3. Non-Functional Requirements

| Requirement | Standard |
|------------|----------|
| Performance | Page response < 200ms (all in-memory) |
| Compatibility | Chrome, Firefox, Safari, Edge — modern browsers |
| Responsive | Desktop-first (sidebar collapses on small screens ideally) |
| Print | All print outputs should be print-CSS optimised |
| Data safety | Export All CSV available from Settings |
| No VAT | Zero tolerance — no VAT calculation anywhere in the app |

---

## 4. Acceptance Criteria Summary

| Feature | Pass Criteria |
|---------|--------------|
| Enquiry conversion | Enquiry disappears, Vehicle appears, user navigates to Vehicles |
| Invoice stock deduction | Create invoice with Part item → inventory qty decreases |
| Partial payment | Record QAR 100 on QAR 500 invoice → status = Partial, balance = QAR 400 |
| Loyalty calc | 10% of QAR 1,000 spend = QAR 100 discount earned |
| 3% allocation | Job QAR 500, 3 staff → each gets QAR 5.00 |
| Low stock alert | Item qty=3, minQty=5 → shows ⚠️ Low badge |
| Reports date filter | Set date range → all 8 report sub-tabs respect it |
| Print invoice | Opens new window with proper layout, Balance Due visible, no VAT |

---

*Last updated: v11 · May 2025*
