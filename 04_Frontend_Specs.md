# 🎨 04 — Front-End Specifications
## Al Enjazat Technical Works · Workshop ERP

---

## 1. Stack

| Item | Choice | Reason |
|------|--------|--------|
| **Framework** | React 18 | Runs directly in Claude artifact sandbox |
| **Language** | JSX (single file) | No build step needed |
| **Styling** | 100% inline styles | No CSS files, no Tailwind compiler needed |
| **Charts** | Pure SVG | No recharts / d3 dependency |
| **Icons** | Emoji | No icon font download |
| **Routing** | None — tab state only | `activeTab` useState drives all navigation |
| **Forms** | Controlled inputs | All bound to `form` useState |
| **Modals** | Custom `ModalWrap` | Inline portal pattern |

---

## 2. File Structure

```
workshop-erp.jsx          ← Single file, everything inside
│
├── const initialData     ← Seed data for all collections
├── const STAFF_ROLES     ← Lookup constants
├── const JOB_TYPES
├── const EXPENSE_CATS
├── const PURCHASE_CATS
├── const INV_CATS
│
├── function InputRow()   ← MODULE LEVEL — stable components
├── function ModalWrap()
├── function Badge()
├── function Card()
├── function MetricCard()
├── function PieChart()   ← SVG donut chart
├── function ChartCard()  ← Chart container
├── function StaffField() ← Staff modal field
├── function StaffRow()   ← Staff modal row
├── function SettingsRow() ← Settings form row
├── function SettingsSection() ← Settings section block
│
└── export default function App()
    │
    ├── useState() ×20+   ← All state declarations
    ├── Utility functions ← nextId, showNotif, gInRange, makeDateBar
    ├── Save functions    ← saveCustomer, saveJob, saveInvoice, etc.
    ├── Action functions  ← markPaid, recordPayment, openInvoiceWindow, etc.
    ├── WhatsApp helpers  ← openWA, WA message templates
    ├── Print/export      ← printDoc, exportAll
    ├── Render functions  ← renderDashboard, renderJobs, etc. (16 tabs)
    ├── renderModal()     ← All 10 modal types
    └── return()          ← Layout: sidebar + content
```

---

## 3. Layout Pattern

```
┌────────────────────────────────────────────────────┐
│  SIDEBAR (260px fixed)  │  MAIN CONTENT (flex: 1)  │
│                         │                          │
│  [Logo + Company Name]  │  renderActiveTab()       │
│                         │                          │
│  [Tab Button ×16]       │  (scrollable)            │
│    📊 Dashboard         │                          │
│    📞 Enquiries ←active │                          │
│    🚗 Vehicles          │                          │
│    📋 Job Cards         │                          │
│    📄 Quotations        │                          │
│    🧾 Invoices          │                          │
│    📦 Inventory         │                          │
│    🛒 Purchases         │                          │
│    💳 Expenses          │                          │
│    📈 Reports           │                          │
│    📗 SOP Manual        │                          │
│    🏆 Loyalty           │                          │
│    🔔 Alerts            │                          │
│    🤝 BNI Network       │                          │
│    👷 Staff             │                          │
│    ⚙️ Settings           │                          │
│                         │                          │
│  [Version footer]       │                          │
└─────────────────────────┴──────────────────────────┘
```

---

## 4. Design Tokens (Colours)

| Token | Hex | Used For |
|-------|-----|----------|
| Primary | `#0f4c81` | Sidebar, headers, primary buttons |
| Primary Dark | `#1e40af` | Gradients, hover states |
| Success | `#16a34a` | Paid status, positive values |
| Warning | `#f59e0b` / `#d97706` | Partial payment, loyalty, alerts |
| Danger | `#dc2626` | Unpaid, low stock, delete, balance due |
| Neutral BG | `#f3f4f6` | Page background |
| Card BG | `#fff` | Card backgrounds |
| Border | `#e5e7eb` | All borders |
| Text Primary | `#111827` | Headings |
| Text Secondary | `#374151` | Body |
| Text Muted | `#6b7280` | Labels, hints |
| Text Faint | `#9ca3af` | Placeholders, disabled |

---

## 5. Component Library

### 5.1 InputRow
```jsx
<InputRow label="Customer Name">
  <input style={inp} value={form.name} onChange={...}/>
</InputRow>
```
Grid layout: label left, input right.

### 5.2 ModalWrap
```jsx
<ModalWrap title="New Job Card" onSave={saveJob} onClose={closeModal}>
  {/* form fields */}
</ModalWrap>
```
Fixed overlay, white card, header with title, footer with Cancel + Save.

### 5.3 Badge
```jsx
<Badge s="Paid" />       // green
<Badge s="Unpaid" />     // red
<Badge s="Partial" />    // amber
<Badge s="Pending" />    // grey
```
Pill shape, colour auto-selected by status value.

### 5.4 PieChart (SVG Donut)
```jsx
<PieChart
  slices={[{label:"Collected",value:1200,color:"#16a34a"},...]}
  size={190}
  label="QAR 1,200"
  sub="Total Billed"
/>
```
Pure SVG. Hover tooltip built in. "No data" placeholder if all values zero.

### 5.5 MetricCard
```jsx
<MetricCard label="Open Jobs" value={12} color="#eff6ff" />
```

---

## 6. Navigation Patterns

### 6.1 Tab Navigation
```js
setActiveTab("invoices")   // switches main view
```

### 6.2 Reports — 2-Level Navigation
- Landing: 3 grouped folder cards (Sales / Finance / CRM)
- Click folder row → `setReportTab("pnl")`
- Left sidebar shows all 8 sub-tabs, active highlighted
- `← All Reports` returns to landing

### 6.3 Settings — Folder Navigation
- Landing: 6 section cards (Logo / Company / Alerts / Loyalty / App Info / Roadmap)
- Click → `setSettingsTab("loyalty")`
- Left sidebar, active highlighted with colour + left border

---

## 7. Form Patterns

### 7.1 Shared Form State
All modals share a single `form` object. `openModal(type, item)` pre-fills it.

### 7.2 Inventory Search in Line Items
When building quotations or invoices, each line item description field has an inline autocomplete:
- Type 2+ characters → dropdown of matching inventory items
- Click result → fills desc, rate, total; sets itemId
- Selected item shows as a green tag with ✕ to clear
- Auto-adds new blank row when last row is filled

### 7.3 Save Flow (Invoice — critical pattern)
```js
// WRONG — async state race:
setForm(f=>({...f, items:iItems}));
saveInvoice();   // reads stale form.items

// CORRECT — pass directly:
saveInvoice(iItems);  // overrideItems param
```

---

## 8. Date Filter (Global)

All tabs show a shared `makeDateBar()` at the top. `gFrom`/`gTo` state filters every list simultaneously. Clearing one tab clears all tabs.

---

## 9. Invoice Window Pattern

Click any invoice row → `openInvoiceWindow(inv)` → `window.open()` new browser tab with:
- Professional letterhead (gradient header)
- Meta bar: Bill To / Vehicle / Invoice Details
- Line items table
- Totals block: Sub-total → Discount → **INVOICE TOTAL** → **Amount Paid** (boxed) → **BALANCE DUE**
- Payment progress bar (if partial)
- Payment history table (if multiple payments)
- Print button + Close button
- Print-optimised CSS (`@media print`)

---

## 10. Print Pattern

```js
printDoc("Title", "<h1>...</h1><table>...</table>")
```
Opens new window, writes full HTML with embedded CSS, auto-triggers `window.print()`.

---

*Last updated: v11 · May 2025*
