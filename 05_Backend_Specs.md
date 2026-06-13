# ⚙️ 05 — Back-End Specifications
## Al Enjazat Technical Works · Workshop ERP

> **Current status:** v11 has NO backend. All data is in-memory React state.
> This document specifies the planned v8+ backend architecture.

---

## 1. Current State (v11)

| Aspect | Current |
|--------|---------|
| **Persistence** | None — data resets on page refresh |
| **Auth** | None — single user |
| **API** | None |
| **Database** | None |
| **Hosting** | Claude artifact sandbox |

---

## 2. Planned Stack (v8+)

| Layer | Technology | Reason |
|-------|-----------|--------|
| **Database** | PostgreSQL (via Supabase) | Managed, free tier, real-time, REST + WebSocket |
| **Auth** | Supabase Auth | Built-in, JWT, role-based |
| **API** | Supabase REST + Edge Functions | Auto-generated from schema |
| **File Storage** | Supabase Storage | For logo, vehicle photos |
| **Hosting** | Vercel (frontend) | Free tier, Next.js compatible |
| **Runtime** | Node.js 20 | Supabase Edge Functions |
| **ORM** | None (Supabase client SDK) | Direct SQL + RPC |

---

## 3. Planned Database Tables (PostgreSQL)

```sql
-- Core tables
customers       (id, name, phone, email, nationality, referred_by, bni_member, created_at)
vehicles        (id, customer_id FK, make, model, year, plate_no, vin, color, mileage, registration_expiry)
enquiries       (id, date, customer_name, mobile, vehicle_brand, vehicle_model, manufacture_year, complaints, status, notes)
job_cards       (id, vehicle_id FK, customer_id FK, assigned_to, status, priority, job_type, description, estimated_cost, actual_cost, start_date, end_date)
quotations      (id, customer_id FK, vehicle_id FK, date, valid_until, status, subtotal, loyalty_discount, total, notes)
quotation_items (id, quotation_id FK, inventory_id FK nullable, description, qty, rate, total)
invoices        (id, quotation_id FK nullable, customer_id FK, vehicle_id FK, date, due_date, subtotal, loyalty_discount, total, paid, status, payment_method)
invoice_items   (id, invoice_id FK, inventory_id FK nullable, description, qty, rate, total)
payments        (id, invoice_id FK, amount, method, date, note, created_at)

-- Inventory & Finance
inventory       (id, brand, item, part_no, type, category, sale_price, unit_cost, qty, min_qty)
purchases       (id, supplier, item, inventory_id FK nullable, category, qty, unit_cost, total, date, status)
expenses        (id, category, description, amount, date, paid_by)

-- HR & CRM
staff           (id, name, role, phone, email, salary, join_date, nationality, passport_no, passport_expiry, qid_no, qid_expiry, contract_start, contract_end, status)
bni_leads       (id, referred_by, customer_name, date, status, value)

-- Config
settings        (id, key, value)  -- key-value store for all settings
```

---

## 4. Planned API Endpoints

### Auth
```
POST /auth/login        — email + password → JWT
POST /auth/logout
GET  /auth/me           — current user + role
```

### Core CRUD (all protected by JWT)
```
GET    /customers
POST   /customers
PUT    /customers/:id
DELETE /customers/:id

GET    /vehicles?customerId=
POST   /vehicles
PUT    /vehicles/:id

GET    /jobs?status=&assignedTo=
POST   /jobs
PUT    /jobs/:id

GET    /quotations
POST   /quotations
PUT    /quotations/:id
POST   /quotations/:id/convert   — → creates invoice

GET    /invoices
POST   /invoices
PUT    /invoices/:id
POST   /invoices/:id/payment     — record partial/full payment

GET    /inventory
POST   /inventory
PUT    /inventory/:id

GET    /purchases
POST   /purchases                — auto-updates inventory qty if linked

GET    /expenses
POST   /expenses
PUT    /expenses/:id
```

### Reports
```
GET  /reports/sales?from=&to=
GET  /reports/purchases?from=&to=
GET  /reports/pnl?from=&to=
GET  /reports/trial-balance?from=&to=
GET  /reports/balance-sheet?date=
GET  /reports/ageing
GET  /reports/statement/:customerId
```

---

## 5. Planned User Roles

| Role | Permissions |
|------|------------|
| **Owner** | Full access — all tabs, settings, financial reports, delete |
| **Supervisor** | All operational tabs — no financial reports, no settings |
| **Mechanic** | Job Cards (assigned to them only), read-only vehicles |
| **Receptionist** | Enquiries, Customers, Vehicles, Job Cards (create only) |

---

## 6. Migration Plan (v7 → v8)

1. Export all data as JSON from current ERP (exportAll button)
2. Create Supabase project, run schema migrations
3. Import seed data via Supabase dashboard
4. Replace `useState(initialData)` with Supabase SDK calls
5. Add `useEffect` hooks to fetch on mount
6. Add optimistic updates for fast UI
7. Add Supabase Auth login screen
8. Deploy frontend to Vercel

---

## 7. Environment Variables (v8+)

```
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

---

*Last updated: v11 · May 2025*
