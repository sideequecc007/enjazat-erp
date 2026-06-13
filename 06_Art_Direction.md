# 🎨 06 — Art Direction & Design System
## Al Enjazat Technical Works · Workshop ERP

---

## 1. Design Philosophy

> **Professional, clean, data-forward.** Every screen should feel like a tool a workshop manager would trust — not a consumer app. High information density done tastefully. No clutter, no decorative elements that don't serve a function.

---

## 2. Colour Palette

### Primary Brand
| Name | Hex | Usage |
|------|-----|-------|
| Navy Blue | `#0f4c81` | Sidebar, table headers, primary buttons, chart accents |
| Dark Blue | `#1e40af` | Gradients, hover states |
| Mid Blue | `#0369a1` | Secondary actions |
| Light Blue BG | `#eff6ff` | KPI card backgrounds, selected states |

### Semantic Colours
| Name | Hex | Usage |
|------|-----|-------|
| Success Green | `#16a34a` | Paid, collected, healthy stock, positive values |
| Success Dark | `#166534` | Text on green backgrounds |
| Success BG | `#f0fdf4` | Paid row backgrounds |
| Warning Amber | `#f59e0b` | Partial payment, loyalty rewards, alerts |
| Warning Dark | `#d97706` | Text on amber backgrounds |
| Warning BG | `#fef9c3` | Low stock, partial backgrounds |
| Danger Red | `#dc2626` | Unpaid, low stock, delete, balance due |
| Danger Dark | `#991b1b` | Text on red backgrounds |
| Danger BG | `#fef2f2` | Unpaid backgrounds |
| Purple | `#7c3aed` | Inventory, purchase reports |
| Brown/Gold | `#92400e` | Trial balance, bronze tier |

### Neutrals
| Name | Hex | Usage |
|------|-----|-------|
| Page BG | `#f3f4f6` | App background |
| Card BG | `#ffffff` | Cards, modals |
| Subtle BG | `#f9fafb` | Table alternates, section backgrounds |
| Border | `#e5e7eb` | All borders |
| Border Light | `#f3f4f6` | Table row dividers |
| Text Dark | `#111827` | Headings, primary text |
| Text Mid | `#374151` | Body text |
| Text Light | `#6b7280` | Labels, secondary info |
| Text Muted | `#9ca3af` | Placeholders, serial numbers |

---

## 3. Typography

| Element | Size | Weight | Colour |
|---------|------|--------|--------|
| Page H1 / Tab title | 20px | 700 | `#111827` |
| Section heading | 16px | 700 | `#111827` or accent |
| Card heading | 15px | 700 | `#111827` |
| Body text | 13px | 400 | `#374151` |
| Label / hint | 12px | 400/600 | `#6b7280` |
| Badge / tag | 11px | 700 | varies |
| Micro / serial # | 10–11px | 600 | `#9ca3af` |
| Table header | 12px | 600 | `#fff` (on navy) |
| KPI value | 16–20px | 700–900 | accent colour |
| Invoice total | 17–20px | 900 | `#0f4c81` / `#dc2626` |

**Font family:** `'Segoe UI', Arial, sans-serif` — no Google Fonts, no web font loading.

---

## 4. Spacing & Shape

| Element | Border Radius | Padding |
|---------|--------------|---------|
| Page cards | 12–14px | 14–20px |
| Buttons (primary) | 8px | 9px 18px |
| Buttons (small) | 6–7px | 4–6px 10–14px |
| Inputs / selects | 7–8px | 6–8px 10px |
| Badges / pills | 20px (full round) | 2px 8–14px |
| Table rows | 0 | 8–10px 10–14px |
| Modal | 14px | 24px |
| KPI cards | 10px | 11–14px |
| Sidebar | 0 | 0 |

---

## 5. Component Styles

### 5.1 Primary Button
```
background: #0f4c81
color: #fff
borderRadius: 8px
padding: 9px 18px
fontWeight: 700
fontSize: 13px
border: none
cursor: pointer
```

### 5.2 Secondary Button
```
background: none
border: 1px solid #d1d5db
borderRadius: 8px
padding: 8px 14px
fontSize: 12px
cursor: pointer
```

### 5.3 Danger Button
```
background: #fff5f5
border: 1px solid #fca5a5
color: #dc2626
borderRadius: 8px
padding: 8px 14px
```

### 5.4 Input Field
```
border: 1px solid #d1d5db
borderRadius: 8px
padding: 8px 12px
fontSize: 13px
fontFamily: inherit
outline: none
width: 100%
```

### 5.5 Status Badges
```
Paid:        bg #dcfce7  · text #166534
Unpaid:      bg #fee2e2  · text #991b1b
Partial:     bg #fef9c3  · text #92400e
Pending:     bg #f3f4f6  · text #6b7280
In Progress: bg #dbeafe  · text #1e40af
Completed:   bg #dcfce7  · text #166534
Cancelled:   bg #f3f4f6  · text #9ca3af
```

---

## 6. Layout Rules

### Sidebar
- Width: 260px fixed
- Background: dark navy gradient (`#0f4c81` to `#0a3d6b`)
- Active tab: white background, left border accent, dark text
- Inactive: transparent background, white semi-transparent text

### Tables
- Header: `#0f4c81` background, white text
- Alternating rows: `#fff` / `#fafafa`
- Hover: `#f8fafc`
- Bottom border: `1px solid #f3f4f6`
- Always include `#` serial number as first column

### Cards
- White background
- `1px solid #e5e7eb` border
- `border-radius: 12–14px`
- Subtle shadow on hover/expanded: `0 2px 12px rgba(15,76,129,0.10)`

---

## 7. Chart Design (SVG Donut)

- Inner radius: 56% of outer radius
- Stroke: `#fff` 2.5px (creates visible gap between slices)
- Centre label: 14px bold `#111827` (value)
- Centre sub-label: 10px `#6b7280` (description)
- Legend: right-aligned, colour swatch 11×11px rounded square
- "No data" placeholder: grey circle

---

## 8. Invoice Window — Print Design

- Max width: 760px centred
- Letterhead: full-width navy gradient
- Info grid: 3 columns, dividers
- Totals block: right-aligned table, 380px max-width
- BALANCE DUE: red heavy border, `#fef2f2` background
- PAID IN FULL: green stamp, slightly rotated (−2deg)
- Footer: grey bar with print + close buttons (hidden on print)

---

## 9. Do Not

- ❌ Use Tailwind (no compiler in sandbox)
- ❌ Import Google Fonts
- ❌ Use shadows heavier than `0 4px 24px rgba(0,0,0,0.13)`
- ❌ Use animations beyond `transition: 0.15s` on hover states
- ❌ Use gradients except on sidebar, letterhead header, and banner hero strips
- ❌ Add decorative illustrations or hero images
- ❌ Use font sizes below 10px

---

*Last updated: v11 · May 2025*
