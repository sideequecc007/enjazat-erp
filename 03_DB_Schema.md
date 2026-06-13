# 🗄️ 03 — Database Schema
## Al Enjazat Technical Works · Workshop ERP

> All data is currently in-memory via React `useState`. This schema documents the data models as they exist in v11, and serves as the blueprint for the future Supabase/PostgreSQL migration.

---

## 1. ID Conventions

| Collection | Prefix | Example | Format |
|-----------|--------|---------|--------|
| Customers | `C` | `C001` | C + 3-digit zero-padded |
| Vehicles | `V` | `V001` | V + 3-digit zero-padded |
| Jobs | `J` | `J001` | J + 3-digit zero-padded |
| Quotations | `Q` | `Q001` | Q + 3-digit zero-padded |
| Invoices | `INV` | `INV001` | INV + 3-digit zero-padded |
| Purchases | `P` | `P001` | P + 3-digit zero-padded |
| Expenses | `E` | `E001` | E + 3-digit zero-padded |
| Staff | `S` | `S001` | S + 3-digit zero-padded |
| Inventory | `IN` | `IN001` | IN + 3-digit zero-padded |
| BNI Leads | `L` | `L001` | L + 3-digit zero-padded |
| Enquiries | `ENQ` | `ENQ001` | ENQ + 3-digit zero-padded |

---

## 2. Data Models

### 2.1 Customer
```js
{
  id:          "C001",           // String — unique ID
  name:        "Ahmed Al-Rashid",// String — full name *required*
  phone:       "+974 5512 3456", // String *required*
  email:       "ahmed@email.com",// String
  nationality: "Qatari",         // String
  referredBy:  "BNI",            // String — Walk-in | BNI | Referral | etc.
  bniMember:   false,            // Boolean
  createdAt:   "2024-01-15",     // ISO date string
}
```

### 2.2 Vehicle
```js
{
  id:                  "V001",         // String
  customerId:          "C001",         // FK → Customer.id *required*
  make:                "Toyota",       // String *required*
  model:               "Land Cruiser", // String *required*
  year:                "2022",         // String
  plateNo:             "5621 QAT",     // String
  vin:                 "JTMHV05J...",  // String
  color:               "White",        // String
  mileage:             "45000",        // String
  registrationExpiry:  "2025-06-30",   // ISO date string
}
```

### 2.3 Enquiry
```js
{
  id:               "ENQ001",          // String
  date:             "2024-03-12",      // ISO date string
  customerName:     "Faisal Al-Tamimi",// String *required*
  mobile:           "+974 5533 9900",  // String
  vehicleBrand:     "BMW",             // String
  vehicleModel:     "X5",              // String
  manufactureYear:  "2021",            // String
  complaints:       "Engine noise…",   // String
  status:           "New",             // New | Contacted | Closed
  notes:            "",                // String
  convertedVehicleId: null,            // String | null — set on conversion
}
```
> When converted: enquiry is **deleted** from list, Customer + Vehicle records created, user navigated to Vehicles tab.

### 2.4 Job Card
```js
{
  id:             "J001",          // String
  vehicleId:      "V001",          // FK → Vehicle.id
  customerId:     "C001",          // FK → Customer.id
  assignedTo:     "Mechanic",      // String — staff role
  status:         "Completed",     // Pending | In Progress | Waiting for Parts | Completed | Cancelled
  priority:       "Normal",        // Normal | High | Urgent
  jobType:        "General Service",// From JOB_TYPES constant
  description:    "Full service…", // String
  estimatedCost:  450,             // Number (QAR)
  actualCost:     450,             // Number | null
  startDate:      "2024-03-01",    // ISO date string
  endDate:        "2024-03-01",    // ISO date string | null
}
```

### 2.5 Quotation
```js
{
  id:             "Q001",          // String
  customerId:     "C001",          // FK → Customer.id
  vehicleId:      "V001",          // FK → Vehicle.id
  date:           "2024-03-01",    // ISO date string
  validUntil:     "2024-03-15",    // ISO date string
  status:         "Accepted",      // Draft | Sent | Accepted | Rejected | Invoiced
  items:          [ LineItem ],    // Array of LineItem (see below)
  subtotal:       275,             // Number (QAR)
  loyaltyDiscount:0,               // Number (QAR)
  total:          275,             // Number (QAR)
  notes:          "",              // String
}
```

### 2.6 LineItem (embedded in Quotation & Invoice)
```js
{
  desc:     "Oil Filter",   // String — description
  qty:      1,              // Number
  rate:     45,             // Number (QAR) — unit price
  total:    45,             // Number (QAR) — qty × rate
  itemId:   "IN002",        // String | null — FK → Inventory.id (if from inventory)
  _search:  "",             // String — transient search input (not persisted)
}
```

### 2.7 Invoice
```js
{
  id:              "INV001",       // String
  quotationId:     "Q001",         // String | null — source quotation
  customerId:      "C001",         // FK → Customer.id
  vehicleId:       "V001",         // FK → Vehicle.id
  date:            "2024-03-01",   // ISO date string
  dueDate:         "2024-03-15",   // ISO date string
  items:           [ LineItem ],   // Array of LineItem
  subtotal:        275,            // Number (QAR)
  loyaltyDiscount: 0,              // Number (QAR)
  total:           275,            // Number (QAR)
  paid:            275,            // Number (QAR) — cumulative paid
  status:          "Paid",         // Unpaid | Partial | Paid
  paymentMethod:   "Cash",         // Cash | Card | Bank Transfer | Cheque | Online
  payments:        [ Payment ],    // Array of Payment (see below)
}
```

### 2.8 Payment (embedded in Invoice)
```js
{
  id:      1710000000000,    // Number — Date.now() timestamp
  amount:  275,             // Number (QAR)
  method:  "Cash",          // Cash | Card | Bank Transfer | Cheque | Online
  date:    "2024-03-01",    // ISO date string
  note:    "",              // String — cheque no, transfer ref, etc.
}
```

### 2.9 Inventory Item
```js
{
  id:        "IN001",        // String
  brand:     "Castrol",      // String — empty for services
  item:      "Engine Oil…",  // String *required*
  partNo:    "EO-5W30-4L",   // String — SKU / part number
  type:      "Part",         // Part | Service
  category:  "Lubricants",   // From INV_CATS constant
  salePrice: 90,             // Number (QAR) *required*
  unitCost:  65,             // Number (QAR) — 0 for services
  qty:       24,             // Number — current stock (Parts only)
  minQty:    5,              // Number — reorder level (Parts only)
}
```

### 2.10 Purchase
```js
{
  id:              "P001",          // String
  supplier:        "Al-Mana Auto",  // String *required*
  item:            "Engine Oil…",   // String *required*
  inventoryItemId: "IN001",         // String | null — FK → Inventory.id (for auto-restock)
  category:        "Lubricants",    // From PURCHASE_CATS constant
  qty:             10,              // Number
  unitCost:        65,              // Number (QAR)
  total:           650,             // Number (QAR) — qty × unitCost
  date:            "2024-02-28",    // ISO date string
  status:          "Unpaid",        // Paid | Unpaid
}
```

### 2.11 Expense
```js
{
  id:          "E001",           // String
  category:    "Utilities",      // From EXPENSE_CATS constant
  description: "Electricity Bill",// String
  amount:      850,              // Number (QAR)
  date:        "2024-03-01",     // ISO date string
  paidBy:      "Cash",           // Cash | Bank Transfer | Cheque
}
```

### 2.12 Staff
```js
{
  id:              "S001",         // String
  name:            "Khalid Mahmoud",// String *required*
  role:            "Supervisor",   // From STAFF_ROLES constant
  phone:           "+974 5571 1234",// String
  email:           "",             // String
  salary:          4500,           // Number (QAR/month)
  joinDate:        "2023-01-01",   // ISO date string
  nationality:     "",             // String
  passportNo:      "",             // String
  passportExpiry:  "",             // ISO date string
  qidNo:           "",             // String
  qidExpiry:       "",             // ISO date string
  contractStart:   "",             // ISO date string
  contractEnd:     "",             // ISO date string
  status:          "Active",       // Active | Inactive
}
```

### 2.13 BNI Lead
```js
{
  id:           "L001",                      // String
  referredBy:   "John Smith (BNI Al Maha)",  // String
  customerName: "Ahmed Al-Rashid",           // String
  date:         "2024-01-15",                // ISO date string
  status:       "Converted",                 // Pending | Contacted | Converted | Lost
  value:        288.75,                      // Number (QAR) — deal value
}
```

### 2.14 Settings (not a collection — single object)
```js
{
  companyName:              "Al Enjazat Technical Works",
  tagline:                  "Vehicle Service & Repair · Industrial Area, Qatar",
  phone:                    "+974 XXXX XXXX",
  email:                    "info@enjazat.qa",
  regAlertDays:             7,       // Days before reg expiry to show alert
  serviceAlertDays:         45,      // Days after delivery for service reminder
  currency:                 "QAR",
  logoData:                 null,    // Base64 image string | null
  loyaltyEnabled:           true,
  loyaltyDiscountPct:       10,      // 1–50
  loyaltyMinSpend:          0,       // Min QAR spend before loyalty activates
  loyaltyExpiryDays:        0,       // 0 = never expires
  loyaltyTierBronze:        500,
  loyaltyTierSilver:        2000,
  loyaltyTierGold:          5000,
  loyaltyEligibleCategories:["Labour","AC","Tyres","Brake","Electrical",
                              "Lubricants","Spare Parts","Consumables","Tools","Other"],
}
```

---

## 3. Constants

```js
STAFF_ROLES    = ["Supervisor","Electrician/AC","Mechanic"]
JOB_TYPES      = ["General Service","AC Repair","Electrical Work","Engine Repair",
                   "Brake Service","Tyre Change","Battery","Body Work","Inspection","Other"]
EXPENSE_CATS   = ["Salaries","Rent","Utilities","Tools & Equipment",
                   "Office Supplies","Marketing","Misc"]
PURCHASE_CATS  = ["Spare Parts","Lubricants","Consumables","Tools",
                   "AC Parts","Electrical Parts","Tyres","Other"]
INV_CATS       = ["Lubricants","Spare Parts","Electrical","Brake","AC",
                   "Tyres","Labour","Consumables","Tools","Other"]
```

---

## 4. Key Relationships

```
Customer (1) ──── (many) Vehicle
Customer (1) ──── (many) Job
Customer (1) ──── (many) Quotation
Customer (1) ──── (many) Invoice
Customer (1) ──── (many) Enquiry

Vehicle  (1) ──── (many) Job
Vehicle  (1) ──── (many) Quotation
Vehicle  (1) ──── (many) Invoice

Job      (1) ──── (1) Quotation  [optional]
Quotation(1) ──── (1) Invoice    [optional]

Invoice  (1) ──── (many) Payment [embedded]
Invoice  (1) ──── (many) LineItem [embedded, may reference Inventory]

LineItem (many) ──── (1) Inventory [optional via itemId]
Purchase (many) ──── (1) Inventory [optional via inventoryItemId → auto-restock]
```

---

*Last updated: v11 · May 2025*
