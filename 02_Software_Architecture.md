# 🏗️ 02 — Software Architecture
## Al Enjazat Technical Works · Workshop ERP

---

## 1. Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                  workshop-erp.jsx                       │
│                  Single JSX File                        │
├──────────────────────┬──────────────────────────────────┤
│  MODULE LEVEL        │  APP() COMPONENT                 │
│  (Stable Identity)   │  (All State Lives Here)          │
│                      │                                  │
│  function InputRow   │  useState(initialData)           │
│  function ModalWrap  │  useState(activeTab)             │
│  function Badge      │  useState(modal / form)          │
│  function Card       │  useState(settings)              │
│  function MetricCard │  useState(gFrom / gTo)           │
│  function PieChart*  │  useState(reportTab)             │
│  function ChartCard* │  useState(settingsTab)           │
│  function StaffField*│  useState(selectedJob)           │
│  function StaffRow*  │  useState(selectedQuotation)     │
│  function SettingsRow│  useState(selectedInvoice)       │
│  function SettingsSec│                                  │
│                      │  renderDashboard()               │
│  (* added by auto-   │  renderEnquiries()               │
│     fix script)      │  renderVehicles()                │
│                      │  renderJobs()                    │
│                      │  renderQuotations()              │
│                      │  renderInvoices()                │
│                      │  renderInventory()               │
│                      │  renderPurchases()               │
│                      │  renderExpenses()                │
│                      │  renderReports()                 │
│                      │    └ renderSales()               │
│                      │    └ renderPurchase()            │
│                      │    └ renderStatement()           │
│                      │    └ renderAgeing()              │
│                      │    └ renderPnL()                 │
│                      │    └ renderTrial()               │
│                      │    └ renderBalSheet()            │
│                      │    └ renderCustomersTab()        │
│                      │  renderSOP()                     │
│                      │  renderLoyalty()                 │
│                      │  renderAlerts()                  │
│                      │  renderBNI()                     │
│                      │  renderStaff()                   │
│                      │  renderSettings()                │
│                      │  renderModal()                   │
└──────────────────────┴──────────────────────────────────┘
```

---

## 2. Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 18 (via CDN import in Claude artifact) |
| **Language** | JSX — single `.jsx` file |
| **State** | `useState` — all in-memory, no persistence |
| **Charts** | Pure SVG (no recharts / d3 / chart.js) |
| **Styling** | Inline styles — no CSS files, no Tailwind |
| **Icons** | Emoji only |
| **HTTP** | None (no API calls in v11) |
| **Storage** | None (data resets on page refresh) |

---

## 3. Critical Architectural Rules

| # | Rule | Reason |
|---|------|--------|
| 1 | **All reusable components at module level** | Component defined inside App() gets new reference every render → React unmounts/remounts → crash |
| 2 | **No useState inside render functions** | Rules of Hooks — causes crash |
| 3 | **No window.confirm** | Blocked in sandboxed iframes (Claude artifacts) |
| 4 | **No localStorage** | Not available in Claude artifacts |
| 5 | **No component arrow functions inside App()** | Same as rule 1 — new type each render |
| 6 | **SVG charts only** | No external library dependencies needed |

---

## 4. State Architecture

### Global State (all in App())
```
data                    — All ERP data (customers, vehicles, jobs, etc.)
activeTab               — Current sidebar tab ID
modal                   — Which modal is open (string | null)
form                    — Current modal form data (object)
searchTerm              — Global search
notification            — Toast notification {msg, type}
settings                — Company config + loyalty programme config
gFrom / gTo             — Global date range filter (shared all tabs)
reportTab               — Active reports sub-tab (null = landing)
settingsTab             — Active settings section (null = landing)
selectedJob             — Expanded job card ID
selectedQuotation       — Expanded quotation ID
selectedInvoice         — Open invoice ID (opens window)
custTab                 — Active customer sub-tab
sopOpen                 — SOP open sections
```

### Data Collections (inside `data` state)
```
data.inventory[]        — Parts & Services with stock qty
data.customers[]        — Customer records
data.vehicles[]         — Vehicle records  
data.jobs[]             — Job cards
data.quotations[]       — Quotations
data.invoices[]         — Invoices (with payments[] array)
data.purchases[]        — Purchase records
data.expenses[]         — Expense records
data.staff[]            — Staff HR records
data.bniLeads[]         — BNI referral leads
data.enquiries[]        — Customer enquiries
```

---

## 5. Navigation Pattern

```
Sidebar (fixed left) → activeTab state → renders[activeTab]()
                                              ↓
                                    Reports: reportTab state
                                    Settings: settingsTab state
                                    Both: Landing cards → click → sidebar+content
```

---

## 6. Modal Pattern

All create/edit actions use a single shared modal system:
```
openModal(type, item)   → sets modal + form state
renderModal()           → switch on modal type, renders appropriate ModalWrap
closeModal()            → clears modal + form
Save button             → calls specific save function (saveCustomer, saveJob, etc.)
```

---

## 7. Auto-Fix Requirement

**Every downloaded file requires a fix before running.** The following 6 components are always found inside App() in downloaded files and must be moved to module level:

| Component (inside App) | Moved to module level as |
|------------------------|--------------------------|
| `const PieChart` in `renderDashboard` | `function PieChart()` |
| `const ChartCard` in `renderDashboard` | `function ChartCard()` |
| `const G` in staff modal | `function StaffField()` |
| `const R` in staff modal | `function StaffRow()` |
| `const Section` in `renderSettings` | `function SettingsSection()` |
| `const Row/SRow` in `renderSettings` | `function SettingsRow()` |

---

## 8. File Size History

| Version | Lines |
|---------|-------|
| v1 | ~800 |
| v5 | ~1,500 |
| v7 | ~1,883 |
| v11 | ~4,740 |

---

*Last updated: v11 · May 2025*
