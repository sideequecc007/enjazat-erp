import { useState, useEffect } from "react";

const initialData = {
  inventory: [
    { id:"IN001", brand:"Castrol",  item:"Engine Oil 5W-30 4L",       partNo:"EO-5W30-4L",  type:"Part",    category:"Lubricants",    salePrice:90,  unitCost:65,  qty:24, minQty:5 },
    { id:"IN002", brand:"Denso",    item:"Oil Filter Universal",       partNo:"OF-UNI-01",   type:"Part",    category:"Spare Parts",   salePrice:45,  unitCost:25,  qty:30, minQty:10 },
    { id:"IN003", brand:"NGK",      item:"Spark Plug Set x4",          partNo:"SP-NGK-4",    type:"Part",    category:"Electrical",    salePrice:130, unitCost:80,  qty:4,  minQty:5 },
    { id:"IN004", brand:"Brembo",   item:"Brake Pads Front",           partNo:"BP-FRNT-01",  type:"Part",    category:"Brake",         salePrice:180, unitCost:120, qty:8,  minQty:4 },
    { id:"IN005", brand:"",         item:"General Service Labour",     partNo:"SVC-GEN",     type:"Service", category:"Labour",        salePrice:150, unitCost:0,   qty:0,  minQty:0 },
    { id:"IN006", brand:"",         item:"AC Gas Recharge",            partNo:"SVC-AC-GAS",  type:"Service", category:"AC",            salePrice:120, unitCost:0,   qty:0,  minQty:0 },
    { id:"IN007", brand:"",         item:"Wheel Alignment",            partNo:"SVC-ALIGN",   type:"Service", category:"Tyres",         salePrice:80,  unitCost:0,   qty:0,  minQty:0 },
    { id:"IN008", brand:"",         item:"AC Inspection & Diagnosis",  partNo:"SVC-AC-DIAG", type:"Service", category:"AC",            salePrice:60,  unitCost:0,   qty:0,  minQty:0 },
  ],
  customers: [
    { id: "C001", name: "Ahmed Al-Rashid", phone: "+974 5512 3456", email: "ahmed@email.com", nationality: "Qatari", referredBy: "BNI", bniMember: false, createdAt: "2024-01-15" },
    { id: "C002", name: "Mohammed Hassan", phone: "+974 6612 7890", email: "m.hassan@email.com", nationality: "Egyptian", referredBy: "Walk-in", bniMember: false, createdAt: "2024-02-20" },
  ],
  vehicles: [
    { id: "V001", customerId: "C001", make: "Toyota", model: "Land Cruiser", year: "2022", plateNo: "5621 QAT", vin: "JTMHV05J284123456", color: "White", mileage: "45000", registrationExpiry: "2025-06-30" },
    { id: "V002", customerId: "C002", make: "Nissan", model: "Patrol", year: "2021", plateNo: "3345 QAT", vin: "JN1DASY62U0123456", color: "Silver", mileage: "32000", registrationExpiry: "2024-12-15" },
  ],
  jobs: [
    { id: "J001", vehicleId: "V001", customerId: "C001", assignedTo: "Mechanic", status: "Completed", jobType: "General Service", description: "Full service + oil change", estimatedCost: 450, actualCost: 450, startDate: "2024-03-01", endDate: "2024-03-01", priority: "Normal" },
    { id: "J002", vehicleId: "V002", customerId: "C002", assignedTo: "Electrician/AC", status: "In Progress", jobType: "AC Repair", description: "AC compressor replacement", estimatedCost: 1200, actualCost: null, startDate: "2024-03-10", endDate: null, priority: "High" },
  ],
  quotations: [
    { id: "Q001", customerId: "C001", vehicleId: "V001", items: [{desc:"Oil Change",qty:1,rate:80,total:80},{desc:"Oil Filter",qty:1,rate:45,total:45},{desc:"Labour",qty:1,rate:150,total:150}], subtotal:275, total:275, status:"Accepted", date:"2024-03-01", validUntil:"2024-03-15", notes:"", loyaltyDiscount:0 },
  ],
  invoices: [
    { id: "INV001", quotationId: "Q001", customerId: "C001", vehicleId: "V001", items: [{desc:"Oil Change",qty:1,rate:80,total:80},{desc:"Oil Filter",qty:1,rate:45,total:45},{desc:"Labour",qty:1,rate:150,total:150}], subtotal:275, total:275, paid:275, status:"Paid", date:"2024-03-01", dueDate:"2024-03-15", paymentMethod:"Cash" },
  ],
  purchases: [
    { id: "P001", supplier: "Al-Mana Auto Parts", item: "Engine Oil (5W-30) 4L x10", qty: 10, unitCost: 65, total: 650, date: "2024-02-28", category: "Lubricants" },
    { id: "P002", supplier: "Qatar Motors Parts", item: "AC Compressor - Nissan Patrol", qty: 1, unitCost: 850, total: 850, date: "2024-03-09", category: "Spare Parts" },
  ],
  expenses: [
    { id: "E001", category: "Utilities", description: "Electricity Bill", amount: 850, date: "2024-03-01", paidBy: "Cash" },
    { id: "E002", category: "Salaries", description: "Staff Salaries - March", amount: 8500, date: "2024-03-31", paidBy: "Bank Transfer" },
    { id: "E003", category: "Rent", description: "Workshop Rent - March", amount: 3500, date: "2024-03-01", paidBy: "Cheque" },
  ],
  staff: [
    { id: "S001", name: "Khalid Mahmoud", role: "Supervisor", phone: "+974 5571 1234", salary: 4500, joinDate: "2023-01-01" },
    { id: "S002", name: "Ranjith Kumar", role: "Electrician/AC", phone: "+974 5571 5678", salary: 2500, joinDate: "2023-01-01" },
    { id: "S003", name: "Suresh Patel", role: "Mechanic", phone: "+974 5571 9012", salary: 1500, joinDate: "2023-01-01" },
  ],
  bniLeads: [
    { id: "L001", referredBy: "John Smith (BNI Al Maha)", customerName: "Ahmed Al-Rashid", date: "2024-01-15", status: "Converted", value: 288.75 },
    { id: "L002", referredBy: "Sarah Johnson (BNI Al Maha)", customerName: "Pending Contact", date: "2024-03-05", status: "Pending", value: 0 },
  ],
  enquiries: [
    { id: "ENQ001", date: "2024-03-12", customerName: "Faisal Al-Tamimi", mobile: "+974 5533 9900", vehicleBrand: "BMW", vehicleModel: "X5", manufactureYear: "2021", complaints: "Engine noise on cold start, AC blowing warm air", status: "New", notes: "", convertedVehicleId: null },
    { id: "ENQ002", date: "2024-03-14", customerName: "Sara Al-Mannai", mobile: "+974 5544 2211", vehicleBrand: "Mercedes", vehicleModel: "C200", manufactureYear: "2020", complaints: "Brake squealing, dashboard warning light", status: "Contacted", notes: "Called back, booked for inspection", convertedVehicleId: null },
  ],
  suppliers: [
    { id: "SUP001", name: "Al-Mana Auto Parts", phone: "+974 4444 1234", email: "sales@almana.qa", contactPerson: "Ahmed Al-Mana", category: "Spare Parts", paymentTerms: "30 days", creditLimit: 5000, address: "Industrial Area, Doha", notes: "Main spare parts supplier" },
    { id: "SUP002", name: "Qatar Motors Parts", phone: "+974 4444 5678", email: "info@qmp.qa", contactPerson: "Mohammed Saleh", category: "AC Parts", paymentTerms: "Cash on delivery", creditLimit: 0, address: "Industrial Area, Doha", notes: "AC and electrical parts" },
  ],
  appointments: [],
  attendance: [],
  inspections: [],
};

const STAFF_ROLES = ["Supervisor", "Electrician/AC", "Mechanic"];
const JOB_TYPES = ["General Service", "AC Repair", "Electrical Work", "Engine Repair", "Brake Service", "Tyre Change", "Battery", "Body Work", "Inspection", "Other"];
const EXPENSE_CATS = ["Salaries", "Rent", "Utilities", "Tools & Equipment", "Office Supplies", "Marketing", "Misc"];
const PURCHASE_CATS = ["Spare Parts", "Lubricants", "Consumables", "Tools", "AC Parts", "Electrical Parts", "Tyres", "Other"];

// ── Shared style constants (module-level, never re-created) ──────
const inp = { width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 7, fontSize: 14, boxSizing: "border-box", fontFamily: "inherit", outline: "none" };
const sel = { ...inp };

// ── Stable components outside App (never re-created on render) ───
function InputRow({ label, children }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: "block", fontSize: 13, color: "#374151", marginBottom: 4, fontWeight: 500 }}>{label}</label>
      {children}
    </div>
  );
}

function ModalWrap({ title, onSave, onClose, children }) {
  const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 };
  const box = { background: "#fff", borderRadius: 14, padding: "24px", width: 480, maxWidth: "95vw", maxHeight: "90vh", overflowY: "auto", position: "relative" };
  return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={box}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>×</button>
        </div>
        {children}
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button onClick={onSave} style={{ flex: 1, background: "#1d4ed8", color: "#fff", border: "none", borderRadius: 8, padding: "10px", cursor: "pointer", fontWeight: 600 }}>Save</button>
          <button onClick={onClose} style={{ background: "none", border: "1px solid #d1d5db", borderRadius: 8, padding: "10px 20px", cursor: "pointer" }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ── Stable UI components outside App ────────────────────────────
function Badge({ s }) {
  const statusBg = s => ({ Completed:"#dcfce7","In Progress":"#dbeafe",Pending:"#fef9c3","Waiting for Parts":"#fef3c7",Paid:"#dcfce7",Unpaid:"#fee2e2",Partial:"#fef9c3",Draft:"#f3f4f6",Sent:"#e0f2fe",Accepted:"#dcfce7",Rejected:"#fee2e2",Active:"#dcfce7",Cancelled:"#fee2e2",Urgent:"#fee2e2",High:"#fff7ed",Normal:"#f3f4f6",New:"#eff6ff",Converted:"#dcfce7" })[s] || "#f3f4f6";
  const statusColor = s => ({ Completed:"#166534","In Progress":"#1e40af",Pending:"#92400e","Waiting for Parts":"#92400e",Paid:"#166534",Unpaid:"#991b1b",Partial:"#92400e",Draft:"#374151",Sent:"#0369a1",Accepted:"#166534",Rejected:"#991b1b",Active:"#166534",Cancelled:"#991b1b",Urgent:"#991b1b",High:"#c2410c",Normal:"#374151",New:"#1d4ed8",Converted:"#166534" })[s] || "#374151";
  return <span style={{ background: statusBg(s), color: statusColor(s), padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{s}</span>;
}
function Card({ children, style }) {
  return <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "1rem 1.25rem", ...style }}>{children}</div>;
}
function MetricCard({ label, value, icon, color }) {
  return (
    <div style={{ background: color || "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 10, padding: "1rem", display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "#6b7280" }}>{label}</span>
        <span style={{ fontSize: 20, color: "#9ca3af" }}>{icon}</span>
      </div>
      <span style={{ fontSize: 22, fontWeight: 600, color: "#111827" }}>{value}</span>
    </div>
  );
}

// ═══ STABLE MODULE-LEVEL COMPONENTS ════════════════════════════
function PieChart({ slices, size = 190, label, sub }) {
  const cx=size/2,cy=size/2,R=size/2-10,r=(size/2-10)*0.56;
  const total=slices.reduce((s,d)=>s+(d.value||0),0);
  if(!total) return(<div style={{width:size,height:size,borderRadius:"50%",background:"#f3f4f6",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:12,color:"#9ca3af",fontWeight:600}}>No data</span></div>);
  const rad=d=>(d*Math.PI)/180; let angle=-90;
  const paths=slices.filter(d=>d.value>0).map(d=>{
    const sweep=(d.value/total)*360,s=angle,e=angle+sweep; angle=e;
    const x1=cx+R*Math.cos(rad(s)),y1=cy+R*Math.sin(rad(s)),x2=cx+R*Math.cos(rad(e)),y2=cy+R*Math.sin(rad(e));
    const ix1=cx+r*Math.cos(rad(s)),iy1=cy+r*Math.sin(rad(s)),ix2=cx+r*Math.cos(rad(e)),iy2=cy+r*Math.sin(rad(e));
    const lg=sweep>180?1:0;
    return{...d,path:`M${ix1} ${iy1} L${x1} ${y1} A${R} ${R} 0 ${lg} 1 ${x2} ${y2} L${ix2} ${iy2} A${r} ${r} 0 ${lg} 0 ${ix1} ${iy1}Z`,pct:(d.value/total*100).toFixed(1)};
  });
  return(
    <div style={{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}>
      <div style={{flexShrink:0}}>
        <svg width={size} height={size} style={{overflow:"visible"}}>
          {paths.map((p,i)=>(<path key={i} d={p.path} fill={p.color} stroke="#fff" strokeWidth="2.5"><title>{p.label}: {typeof p.value==="number"&&p.value>100?`QAR ${p.value.toLocaleString(undefined,{minimumFractionDigits:2})}`:p.value} ({p.pct}%)</title></path>))}
          <text x={cx} y={cy-7} textAnchor="middle" style={{fontSize:14,fontWeight:700,fill:"#111827"}}>{label}</text>
          <text x={cx} y={cy+10} textAnchor="middle" style={{fontSize:10,fill:"#6b7280"}}>{sub}</text>
        </svg>
      </div>
      <div style={{flex:1,minWidth:110}}>
        {paths.map((p,i)=>(<div key={i} style={{display:"flex",alignItems:"flex-start",gap:7,marginBottom:6}}><div style={{width:11,height:11,borderRadius:3,background:p.color,flexShrink:0,marginTop:2}}/><div><p style={{margin:0,fontSize:11,fontWeight:600,color:"#374151",lineHeight:1.2}}>{p.label}</p><p style={{margin:0,fontSize:10,color:"#6b7280"}}>{typeof p.value==="number"&&p.value>100?`QAR ${p.value.toLocaleString()}`:p.value} · {p.pct}%</p></div></div>))}
      </div>
    </div>
  );
}
function ChartCard({title,icon,bg,children}){
  return(
    <div style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:14,overflow:"hidden"}}>
      <div style={{background:bg,padding:"10px 16px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:16}}>{icon}</span>
        <span style={{fontWeight:700,fontSize:13,color:"#fff"}}>{title}</span>
      </div>
      <div style={{padding:"16px"}}>{children}</div>
    </div>
  );
}
function StaffField({label,half,children}){
  return(
    <div style={{marginBottom:10,flex:half?"0 0 calc(50% - 5px)":undefined}}>
      <label style={{display:"block",fontSize:11,color:"#6b7280",marginBottom:3,fontWeight:600}}>{label}</label>
      {children}
    </div>
  );
}
function StaffRow({children}){
  return <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>{children}</div>;
}
function SettingsRow({label,hint,children}){
  return(
    <div style={{display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:16,alignItems:"center",marginBottom:14,paddingBottom:14,borderBottom:"1px solid #f3f4f6"}}>
      <div>
        <p style={{margin:"0 0 2px",fontSize:13,fontWeight:600,color:"#374151"}}>{label}</p>
        {hint&&<p style={{margin:0,fontSize:11,color:"#9ca3af"}}>{hint}</p>}
      </div>
      <div>{children}</div>
    </div>
  );
}
function SettingsSection({icon,title,children}){
  return(
    <div style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:14,marginBottom:16,overflow:"hidden"}}>
      <div style={{background:"#f9fafb",borderBottom:"1px solid #e5e7eb",padding:"12px 20px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:18}}>{icon}</span>
        <span style={{fontWeight:700,fontSize:14,color:"#111827"}}>{title}</span>
      </div>
      <div style={{padding:"18px 20px"}}>{children}</div>
    </div>
  );
}

export default function WorkshopERP() {
  const [data, setData] = useState(initialData);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState("en"); // "en" | "ar"
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [notification, setNotification] = useState(null);
  // Customer vehicle filters
  const [custFilterBrand,  setCustFilterBrand]  = useState("");
  const [custFilterModel,  setCustFilterModel]  = useState("");
  const [custFilterYear,   setCustFilterYear]   = useState("");
  const [custFilterExpiry, setCustFilterExpiry] = useState("");
  // Reports sub-tab (must be at App level — Rules of Hooks)
  const [reportTab, setReportTab] = useState(null);
  const [settingsTab, setSettingsTab] = useState(null);
  const [reportFromDate, setReportFromDate] = useState("");
  const [reportToDate,   setReportToDate]   = useState("");
  const [gFrom, setGFrom] = useState("");
  const [gTo,   setGTo]   = useState("");
  const [sopOpen, setSopOpen] = useState(null);
  // Customers sub-tab and selected customer profile
  const [custTab, setCustTab] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  // Click-to-expand states
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  // Settings — configurable alert thresholds and company info
  const [settings, setSettings] = useState({
    companyName:      "Al Enjazat Technical Works",
    tagline:          "Vehicle Service & Repair · Industrial Area, Qatar",
    phone:            "+974 XXXX XXXX",
    email:            "info@enjazat.qa",
    regAlertDays:     7,
    serviceAlertDays: 45,
    currency:         "QAR",
    logoData:         null,
    // Loyalty Programme
    loyaltyEnabled:          true,
    loyaltyDiscountPct:      10,      // % earned from paid spend
    loyaltyMinSpend:         0,       // min total spend before loyalty activates
    loyaltyExpiryDays:       0,       // 0 = never expires
    loyaltyTierBronze:       500,
    loyaltyTierSilver:       2000,
    loyaltyTierGold:         5000,
    // Categories eligible for loyalty discount (applied ON these service/part types)
    loyaltyEligibleCategories: ["Labour","AC","Tyres","Brake","Electrical","Lubricants","Spare Parts","Consumables","Tools","Other"],
  });

  const showNotif = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const nextId = (prefix, arr) => {
    if (!arr.length) return `${prefix}001`;
    const nums = arr.map(i => parseInt(i.id.replace(prefix, "")));
    return `${prefix}${String(Math.max(...nums) + 1).padStart(3, "0")}`;
  };

  const getCustomer = (id) => data.customers.find(c => c.id === id);
  const getVehicle = (id) => data.vehicles.find(v => v.id === id);

  const totalRevenue = data.invoices.reduce((s, i) => s + i.paid, 0);
  const totalExpenses = data.expenses.reduce((s, e) => s + e.amount, 0);
  const totalPurchases = data.purchases.reduce((s, p) => s + p.total, 0);
  const profit = totalRevenue - totalExpenses - totalPurchases;
  const openJobs = data.jobs.filter(j => j.status !== "Completed").length;
  const pendingInvoices = data.invoices.filter(i => i.status !== "Paid").length;

  const AR = lang === "ar";   // ← must be before tabs and T

  const tabs = [
    { id:"dashboard",  icon:"📊", en:"Dashboard",    ar:"لوحة التحكم" },
    { id:"enquiries",  icon:"📞", en:"Enquiries",    ar:"الاستفسارات" },
    { id:"vehicles",   icon:"🚗", en:"Vehicles",     ar:"المركبات" },
    { id:"calendar",   icon:"📅", en:"Calendar",     ar:"التقويم" },
    { id:"inspection", icon:"🔍", en:"Inspection",   ar:"الفحص" },
    { id:"jobs",       icon:"📋", en:"Job Cards",    ar:"بطاقات العمل" },
    { id:"quotations", icon:"📄", en:"Quotations",   ar:"عروض الأسعار" },
    { id:"invoices",   icon:"🧾", en:"Invoices",     ar:"الفواتير" },
    { id:"inventory",  icon:"📦", en:"Inventory",    ar:"المخزون" },
    { id:"purchases",  icon:"🛒", en:"Purchases",    ar:"المشتريات" },
    { id:"suppliers",  icon:"🏭", en:"Suppliers",    ar:"الموردون" },
    { id:"expenses",   icon:"💳", en:"Expenses",     ar:"المصروفات" },
    { id:"reports",    icon:"📈", en:"Reports",      ar:"التقارير" },
    { id:"sop",        icon:"📗", en:"SOP Manual",   ar:"دليل الإجراءات" },
    { id:"loyalty",    icon:"🏆", en:"Loyalty",      ar:"الولاء" },
    { id:"alerts",     icon:"🔔", en:"Alerts",       ar:"التنبيهات" },
    { id:"bni",        icon:"🤝", en:"BNI Network",  ar:"شبكة BNI" },
    { id:"staff",      icon:"👷", en:"Staff",        ar:"الموظفون" },
    { id:"timesheet",  icon:"🕐", en:"Timesheet",    ar:"جدول الحضور" },
    { id:"settings",   icon:"⚙️", en:"Settings",     ar:"الإعدادات" },
  ].map(t=>({...t, label: AR ? t.ar : t.en}));

  const openModal = (type, item = {}) => { setModal(type); setForm(item); };
  const closeModal = () => { setModal(null); setForm({}); };

  const saveCustomer = () => {
    if (!form.name || !form.phone) return showNotif("Name and phone required", "error");
    if (form.id) {
      setData(d => ({ ...d, customers: d.customers.map(c => c.id === form.id ? form : c) }));
      showNotif("Customer updated");
    } else {
      const newC = { ...form, id: nextId("C", data.customers), createdAt: new Date().toISOString().split("T")[0] };
      setData(d => ({ ...d, customers: [...d.customers, newC] }));
      showNotif("Customer added");
    }
    closeModal();
  };

  const saveVehicle = () => {
    const isNew = (form._custMode || "existing") === "new";
    if (isNew) {
      if (!form._newCustName || !form._newCustPhone) return showNotif("Customer name & phone required", "error");
      if (!form.make || !form.plateNo) return showNotif("Vehicle make & plate required", "error");
      const newCust = { id: nextId("C", data.customers), name: form._newCustName, phone: form._newCustPhone, email: form._newCustEmail||"", referredBy: form._newCustRef||"Walk-in", bniMember: false, createdAt: new Date().toISOString().split("T")[0] };
      const newV = { ...form, id: nextId("V", data.vehicles), customerId: newCust.id };
      // strip helper fields
      delete newV._custMode; delete newV._newCustName; delete newV._newCustPhone; delete newV._newCustEmail; delete newV._newCustRef;
      setData(d => ({ ...d, customers: [...d.customers, newCust], vehicles: [...d.vehicles, newV] }));
      showNotif(`✅ New customer "${newCust.name}" & vehicle registered!`);
    } else {
      if (!form.customerId || !form.make || !form.plateNo) return showNotif("Customer, make & plate required", "error");
      const cleanForm = { ...form }; delete cleanForm._custMode;
      if (form.id) {
        setData(d => ({ ...d, vehicles: d.vehicles.map(v => v.id === form.id ? cleanForm : v) }));
        showNotif("Vehicle updated");
      } else {
        const newV = { ...cleanForm, id: nextId("V", data.vehicles) };
        setData(d => ({ ...d, vehicles: [...d.vehicles, newV] }));
        showNotif("Vehicle added");
      }
    }
    closeModal();
  };

  const saveJob = () => {
    if (!form.vehicleId || !form.jobType) return showNotif("Vehicle & job type required", "error");
    const veh = getVehicle(form.vehicleId);
    if (form.id) {
      setData(d => ({ ...d, jobs: d.jobs.map(j => j.id === form.id ? form : j) }));
      showNotif("Job updated");
    } else {
      const newJ = { ...form, id: nextId("J", data.jobs), customerId: veh?.customerId, status: form.status || "Pending", startDate: form.startDate || new Date().toISOString().split("T")[0] };
      setData(d => ({ ...d, jobs: [...d.jobs, newJ] }));
      showNotif("Job card created");
    }
    closeModal();
  };

  const saveExpense = () => {
    if (!form.description || !form.amount) return showNotif("Description and amount required", "error");
    if (form.id) {
      setData(d => ({ ...d, expenses: d.expenses.map(e => e.id === form.id ? { ...form, amount: parseFloat(form.amount) } : e) }));
      showNotif("Expense updated");
    } else {
      const newE = { ...form, id: nextId("E", data.expenses), amount: parseFloat(form.amount), date: form.date || new Date().toISOString().split("T")[0] };
      setData(d => ({ ...d, expenses: [...d.expenses, newE] }));
      showNotif("Expense recorded");
    }
    closeModal();
  };

  const savePurchase = () => {
    if (!form.supplier || !form.item) return showNotif("Supplier and item required", "error");
    const total = (parseFloat(form.qty) || 1) * (parseFloat(form.unitCost) || 0);
    const qtyAdded = parseInt(form.qty) || 1;
    if (form.id) {
      setData(d => ({ ...d, purchases: d.purchases.map(p => p.id === form.id ? { ...form, total } : p) }));
      showNotif("Purchase updated");
    } else {
      const newP = { ...form, id: nextId("P", data.purchases), total, qty: qtyAdded, unitCost: parseFloat(form.unitCost) || 0, date: form.date || new Date().toISOString().split("T")[0] };
      setData(d => {
        // ── Auto-restock: if purchase links to an inventory item, increase qty ──
        let updatedInventory = d.inventory;
        if (form.inventoryItemId) {
          updatedInventory = d.inventory.map(item =>
            item.id === form.inventoryItemId
              ? { ...item, qty: (item.qty || 0) + qtyAdded }
              : item
          );
        }
        return { ...d, purchases: [...d.purchases, newP], inventory: updatedInventory };
      });
      showNotif(`Purchase recorded! ${form.inventoryItemId ? `+${qtyAdded} units added to stock.` : "Link to an inventory item to update stock."}`);
    }
    closeModal();
  };

  const saveSupplier = () => {
    if (!form.name) return showNotif("Supplier name required", "error");
    if (form.id) {
      setData(d => ({ ...d, suppliers: d.suppliers.map(s => s.id === form.id ? { ...form } : s) }));
      showNotif("Supplier updated");
    } else {
      setData(d => ({ ...d, suppliers: [...d.suppliers, { ...form, id: nextId("SUP", d.suppliers) }] }));
      showNotif("Supplier added");
    }
    closeModal();
  };

  const todayStr = () => new Date().toISOString().split("T")[0];

  // Global date filter helper
  const gInRange = (date) => {
    if (!date) return true;
    if (gFrom && date < gFrom) return false;
    if (gTo   && date > gTo)   return false;
    return true;
  };

  // Shared date range bar — plain JSX function (NOT a React component)
  const makeDateBar = (label = "Date Range:") => {
    const si = { padding:"6px 10px", border:"1px solid #d1d5db", borderRadius:7, fontSize:12, fontFamily:"inherit", outline:"none" };
    const active = !!(gFrom || gTo);
    return (
      <div style={{ display:"flex", gap:10, alignItems:"flex-end", flexWrap:"wrap", marginBottom:16, background:active?"#eff6ff":"#f9fafb", border:`1px solid ${active?"#0f4c81":"#e5e7eb"}`, borderRadius:10, padding:"10px 14px" }}>
        <span style={{ fontSize:12, fontWeight:700, color:"#374151" }}>📅 {label}</span>
        <div>
          <label style={{ display:"block", fontSize:10, color:"#6b7280", marginBottom:2 }}>From</label>
          <input type="date" value={gFrom} onChange={e=>setGFrom(e.target.value)} style={si}/>
        </div>
        <div>
          <label style={{ display:"block", fontSize:10, color:"#6b7280", marginBottom:2 }}>To</label>
          <input type="date" value={gTo} onChange={e=>setGTo(e.target.value)} style={si}/>
        </div>
        {active && <button onClick={()=>{ setGFrom(""); setGTo(""); }} style={{ ...si, background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", cursor:"pointer", fontWeight:600, alignSelf:"flex-end" }}>✕ Clear</button>}
        {active && <span style={{ fontSize:11, color:"#0f4c81", fontWeight:600, alignSelf:"flex-end", paddingBottom:2 }}>Filtering: {gFrom||"start"} → {gTo||"today"}</span>}
      </div>
    );
  };

  // ── Open invoice in a new window (view + print) ────────────────
  const openInvoiceWindow = (inv) => {
    const cust    = getCustomer(inv.customerId);
    const veh     = getVehicle(inv.vehicleId);
    const balance = inv.total - (inv.paid || 0);
    const statusColor = { Paid:"#166534", Unpaid:"#991b1b", Partial:"#92400e" }[inv.status] || "#374151";
    const statusBg    = { Paid:"#dcfce7", Unpaid:"#fee2e2", Partial:"#fef9c3" }[inv.status] || "#f3f4f6";

    const itemRows = (inv.items||[]).map((it,i) => `
      <tr>
        <td style="text-align:center;color:#9ca3af">${i+1}</td>
        <td>${it.desc||""}</td>
        <td style="text-align:center">${it.qty}</td>
        <td style="text-align:right">QAR ${Number(it.rate||0).toFixed(2)}</td>
        <td style="text-align:right;font-weight:600">QAR ${Number(it.total||0).toFixed(2)}</td>
      </tr>`).join("");

    const w = window.open("", "_blank", "width=860,height=750");
    w.document.write(`<!DOCTYPE html><html><head><title>Invoice ${inv.id}</title>
    <style>
      *{font-family:'Segoe UI',Arial,sans-serif;margin:0;padding:0;box-sizing:border-box}
      body{background:#f3f4f6;padding:24px;color:#111}
      .page{background:#fff;max-width:760px;margin:0 auto;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.10)}
      .header{background:linear-gradient(135deg,#0f4c81,#1e40af);padding:28px 32px;color:#fff}
      .header h1{font-size:22px;font-weight:800;margin-bottom:3px}
      .header p{font-size:12px;opacity:0.8}
      .inv-meta{display:flex;justify-content:space-between;align-items:flex-start;padding:20px 32px;background:#f9fafb;border-bottom:1px solid #e5e7eb;flex-wrap:wrap;gap:12px}
      .inv-id{font-size:26px;font-weight:900;color:#0f4c81}
      .badge{display:inline-block;padding:4px 14px;border-radius:20px;font-size:12px;font-weight:700;background:${statusBg};color:${statusColor}}
      .info-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;border-bottom:1px solid #e5e7eb}
      .info-box{padding:16px 24px;border-right:1px solid #f3f4f6}
      .info-box:last-child{border-right:none}
      .info-label{font-size:10px;font-weight:700;color:#9ca3af;letter-spacing:0.8px;margin-bottom:6px;text-transform:uppercase}
      .info-val{font-size:13px;font-weight:600;color:#111}
      .info-sub{font-size:12px;color:#6b7280;margin-top:2px}
      .items-section{padding:20px 32px}
      .items-section h2{font-size:13px;font-weight:700;color:#374151;margin-bottom:10px;letter-spacing:0.5px;text-transform:uppercase}
      table{width:100%;border-collapse:collapse;font-size:13px}
      thead tr{background:#0f4c81}
      thead th{padding:9px 12px;color:#fff;font-weight:600;font-size:12px}
      tbody tr{border-bottom:1px solid #f3f4f6}
      tbody tr:nth-child(even){background:#fafafa}
      tbody td{padding:9px 12px}
      .totals{background:#f9fafb;border-top:2px solid #e5e7eb}
      .totals td{padding:8px 12px;font-size:13px}
      .total-main{background:#eff6ff;font-weight:800;font-size:16px;color:#0f4c81}
      .total-paid{color:#16a34a;font-weight:700}
      .total-bal{color:#dc2626;font-weight:800;font-size:15px}
      .footer-bar{background:#f9fafb;border-top:1px solid #e5e7eb;padding:14px 32px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
      .no-vat{font-size:11px;color:#9ca3af;font-style:italic}
      .btn{padding:8px 18px;border-radius:7px;border:none;cursor:pointer;font-size:13px;font-weight:600;font-family:inherit}
      .btn-print{background:#0f4c81;color:#fff}
      .btn-close{background:#f3f4f6;color:#374151}
      @media print{body{background:#fff;padding:0}.page{box-shadow:none}.footer-bar{display:none}@page{margin:12mm}}
    </style></head>
    <body>
      <div class="page">
        <!-- Header -->
        <div class="header">
          <h1>Al Enjazat Technical Works</h1>
          <p>Industrial Area, Qatar &nbsp;·&nbsp; Vehicle Service & Repair</p>
        </div>

        <!-- Invoice meta -->
        <div class="inv-meta">
          <div>
            <div class="inv-id">INVOICE #${inv.id}</div>
            <div style="margin-top:6px"><span class="badge">${inv.status}</span></div>
          </div>
          <div style="text-align:right;font-size:13px;color:#6b7280">
            <div>Invoice Date: <b style="color:#111">${inv.date||"—"}</b></div>
            <div style="margin-top:4px">Due Date: <b style="color:#111">${inv.dueDate||"—"}</b></div>
            ${inv.paymentMethod?`<div style="margin-top:4px">Payment: <b style="color:#111">${inv.paymentMethod}</b></div>`:""}
          </div>
        </div>

        <!-- Customer / Vehicle / Summary info -->
        <div class="info-grid">
          <div class="info-box">
            <div class="info-label">Bill To</div>
            <div class="info-val">${cust?.name||"—"}</div>
            <div class="info-sub">📞 ${cust?.phone||"—"}</div>
            ${cust?.email?`<div class="info-sub">✉️ ${cust.email}</div>`:""}
          </div>
          <div class="info-box">
            <div class="info-label">Vehicle</div>
            <div class="info-val" style="color:#0f4c81">${veh?.plateNo||"—"}</div>
            <div class="info-sub">${veh?`${veh.make} ${veh.model} ${veh.year||""}`:""}</div>
            ${veh?.color?`<div class="info-sub">Colour: ${veh.color}</div>`:""}
          </div>
          <div class="info-box">
            <div class="info-label">Summary</div>
            <div class="info-val" style="color:#0f4c81;font-size:18px">QAR ${Number(inv.total).toFixed(2)}</div>
            <div class="info-sub" style="color:#16a34a;font-weight:600">Paid: QAR ${Number(inv.paid||0).toFixed(2)}</div>
            ${balance>0?`<div class="info-sub" style="color:#dc2626;font-weight:700">Balance: QAR ${balance.toFixed(2)}</div>`:""}
          </div>
        </div>

        <!-- Line items -->
        <div class="items-section">
          <h2>Line Items</h2>
          <table>
            <thead><tr>
              <th style="width:36px;text-align:center">#</th>
              <th style="text-align:left">Description</th>
              <th style="text-align:center">Qty</th>
              <th style="text-align:right">Rate (QAR)</th>
              <th style="text-align:right">Total (QAR)</th>
            </tr></thead>
            <tbody>${itemRows}</tbody>
            <tbody class="totals">
              ${inv.loyaltyDiscount>0?`<tr><td colspan="4" style="text-align:right;color:#d97706;font-weight:600">🏆 Loyalty Discount</td><td style="text-align:right;color:#d97706;font-weight:600">−QAR ${Number(inv.loyaltyDiscount).toFixed(2)}</td></tr>`:""}
              <tr class="total-main"><td colspan="4" style="text-align:right">Total (No VAT)</td><td style="text-align:right">QAR ${Number(inv.total).toFixed(2)}</td></tr>
              <tr class="total-paid"><td colspan="4" style="text-align:right">Amount Paid</td><td style="text-align:right">QAR ${Number(inv.paid||0).toFixed(2)}</td></tr>
              ${balance>0?`<tr class="total-bal"><td colspan="4" style="text-align:right">Balance Due</td><td style="text-align:right">QAR ${balance.toFixed(2)}</td></tr>`:""}
            </tbody>
          </table>
        </div>

        <!-- Footer bar -->
        <div class="footer-bar">
          <span class="no-vat">No VAT applied · Al Enjazat Technical Works · Qatar</span>
          <div style="display:flex;gap:8px">
            <button class="btn btn-print" onclick="window.print()">🖨️ Print Invoice</button>
            <button class="btn btn-close" onclick="window.close()">✕ Close</button>
          </div>
        </div>
      </div>
    </body></html>`);
    w.document.close();
  };
  const printDoc = (title, bodyHtml) => {
    const w = window.open("", "_blank", "width=900,height=700");
    w.document.write(`<!DOCTYPE html><html><head><title>${title}</title>
    <style>*{font-family:Arial,sans-serif;font-size:12px;margin:0;padding:0}
    body{padding:24px;color:#111}
    h1{font-size:18px;font-weight:700;margin-bottom:4px;color:#0f4c81}
    h2{font-size:15px;font-weight:700;margin:14px 0 6px;color:#374151;border-bottom:1px solid #e5e7eb;padding-bottom:4px}
    .co{font-size:11px;color:#6b7280;margin-bottom:16px}
    table{width:100%;border-collapse:collapse;margin-bottom:12px}
    th{background:#0f4c81;color:#fff;padding:7px 10px;text-align:left;font-size:11px}
    td{padding:6px 10px;border-bottom:1px solid #f3f4f6;font-size:12px}
    tr:nth-child(even){background:#fafafa}
    .badge{padding:2px 8px;border-radius:20px;font-size:10px;font-weight:600}
    .kv{display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;margin-bottom:12px}
    .kv-row{display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #f3f4f6}
    .kv-label{color:#6b7280}.kv-val{font-weight:500}
    .footer{margin-top:20px;font-size:10px;color:#9ca3af;text-align:center;border-top:1px solid #e5e7eb;padding-top:8px}
    @media print{@page{margin:15mm}}</style></head>
    <body>
    <h1>Al Enjazat Technical Works</h1>
    <p class="co">Industrial Area, Qatar &nbsp;|&nbsp; Vehicle Service & Repair &nbsp;|&nbsp; Printed: ${new Date().toLocaleString()}</p>
    ${bodyHtml}
    <div class="footer">Al Enjazat Technical Works · Qatar · Confidential</div>
    <script>window.onload=()=>{window.print();}<\/script>
    </body></html>`);
    w.document.close();
  };

  // ── Export all data as CSV ──────────────────────────────────
  const exportAll = () => {
    const csv = (headers, rows) => [headers.join(","), ...rows.map(r => r.map(v => `"${String(v??"").replace(/"/g,'""')}"`).join(","))].join("\n");
    const dl  = (name, content) => { const b=new Blob([content],{type:"text/csv"}); const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download=`Enjazat_${name}_${todayStr()}.csv`; a.click(); };
    dl("Customers", csv(["ID","Name","Phone","Email","Nationality","Source","Created"],data.customers.map(c=>[c.id,c.name,c.phone,c.email,c.nationality,c.referredBy,c.createdAt])));
    dl("Vehicles",  csv(["ID","Plate","Make","Model","Year","Colour","Mileage","Reg Expiry","Customer"],data.vehicles.map(v=>[v.id,v.plateNo,v.make,v.model,v.year,v.color,v.mileage,v.registrationExpiry,getCustomer(v.customerId)?.name])));
    dl("Jobs",      csv(["ID","Type","Status","Priority","Customer","Vehicle","Assigned","Start","End","Est Cost","Actual Cost","Description"],data.jobs.map(j=>[j.id,j.jobType,j.status,j.priority,getCustomer(j.customerId)?.name,getVehicle(j.vehicleId)?.plateNo,j.assignedTo,j.startDate,j.endDate,j.estimatedCost,j.actualCost,j.description])));
    dl("Quotations",csv(["ID","Date","Valid Until","Customer","Vehicle","Subtotal","Discount","Total","Status"],data.quotations.map(q=>[q.id,q.date,q.validUntil,getCustomer(q.customerId)?.name,getVehicle(q.vehicleId)?.plateNo,q.subtotal,q.loyaltyDiscount||0,q.total,q.status])));
    dl("Invoices",  csv(["ID","Date","Due Date","Customer","Vehicle","Subtotal","Discount","Total","Paid","Balance","Status","Method"],data.invoices.map(i=>[i.id,i.date,i.dueDate,getCustomer(i.customerId)?.name,getVehicle(i.vehicleId)?.plateNo,i.subtotal,i.loyaltyDiscount||0,i.total,i.paid,i.total-i.paid,i.status,i.paymentMethod])));
    dl("Purchases", csv(["ID","Date","Supplier","Item","Category","Qty","Unit Cost","Total"],data.purchases.map(p=>[p.id,p.date,p.supplier,p.item,p.category,p.qty,p.unitCost,p.total])));
    dl("Expenses",  csv(["ID","Date","Category","Description","Amount","Paid By"],data.expenses.map(e=>[e.id,e.date,e.category,e.description,e.amount,e.paidBy])));
    dl("Inventory", csv(["ID","Type","Brand","Part No","Item","Category","Sale Price","Unit Cost"],data.inventory.map(i=>[i.id,i.type,i.brand,i.partNo,i.item,i.category,i.salePrice,i.unitCost])));
    dl("Staff",     csv(["ID","Name","Role","Phone","Email","Nationality","Salary","Joined","Contract End","Passport No","Passport Expiry","QID No","QID Expiry","Vacation Days","Address","Emergency Contact"],data.staff.map(s=>[s.id,s.name,s.role,s.phone,s.email,s.nationality,s.salary,s.joinDate,s.contractEnd,s.passportNo,s.passportExpiry,s.qidNo,s.qidExpiry,s.vacationDays,s.homeAddress,s.emergencyContact])));
    dl("BNI_Leads", csv(["ID","Date","Referred By","Customer","Status","Value"],data.bniLeads.map(l=>[l.id,l.date,l.referredBy,l.customerName,l.status,l.value])));
    showNotif("✅ All 10 files exported as CSV!");
  };

  // WhatsApp message templates
  const WA = {
    jobReceived:  (c,v,j) => `Hello ${c?.name||"Customer"} 👋\n\nThank you for visiting *Al Enjazat Technical Works*.\n\n🚗 *${v?.make} ${v?.model}* (${v?.plateNo})\n📋 Job: ${j?.id} — ${j?.jobType}\n\nYour vehicle has been received and we will start work shortly.\n\n_Al Enjazat Technical Works · Qatar_`,
    inProgress:   (c,v,j) => `Hello ${c?.name||"Customer"} 👋\n\n✅ Work has *started* on your vehicle!\n\n🚗 *${v?.make} ${v?.model}* (${v?.plateNo})\n📋 ${j?.id} — ${j?.jobType}\n\nWe will update you once completed.\n\n_Al Enjazat Technical Works · Qatar_`,
    waitingParts: (c,v,j) => `Hello ${c?.name||"Customer"} 👋\n\n⏳ We are *waiting for parts* for your vehicle.\n\n🚗 *${v?.make} ${v?.model}* (${v?.plateNo})\n📋 ${j?.id} — ${j?.jobType}\n\nWe will notify you as soon as parts arrive.\n\n_Al Enjazat Technical Works · Qatar_`,
    completed:    (c,v,j) => `Hello ${c?.name||"Customer"} 👋\n\n🎉 Your vehicle is *Ready for Collection!*\n\n🚗 *${v?.make} ${v?.model}* (${v?.plateNo})\n📋 ${j?.id} — ${j?.jobType}\n💰 Amount Due: *QAR ${j?.actualCost||j?.estimatedCost||0}*\n\nPlease collect during working hours.\n\nThank you for choosing *Al Enjazat Technical Works!* 🔧\n\n_Al Enjazat Technical Works · Qatar_`,
    quoteSent:    (c,v,q) => `Hello ${c?.name||"Customer"} 👋\n\n📋 *Quotation ${q?.id}* is ready for your review.\n\n🚗 ${v?.make} ${v?.model} (${v?.plateNo})\n💰 Total: *QAR ${Number(q?.total||0).toFixed(2)}*\n📅 Valid Until: ${q?.validUntil||"TBD"}\n\nPlease reply *YES* to approve or call us to discuss.\n\n_Al Enjazat Technical Works · Qatar_`,
    invoiceReady: (c,v,i) => `Hello ${c?.name||"Customer"} 👋\n\n🧾 *Invoice ${i?.id}* is ready.\n\n🚗 ${v?.make} ${v?.model} (${v?.plateNo})\n💰 Total: *QAR ${Number(i?.total||0).toFixed(2)}*\n\nPayment accepted: Cash / Card / Bank Transfer\n\nThank you! 🙏\n\n_Al Enjazat Technical Works · Qatar_`,
    loyaltyReward:(c,disc) => `Hello ${c?.name||"Customer"} 👋\n\n🏆 *Loyalty Reward!*\n\nThank you for being a valued customer of *Al Enjazat Technical Works*!\n\nAs our appreciation, you have earned a *10% discount* on your next service charge.\n\n💰 Discount: *QAR ${Number(disc||0).toFixed(2)}*\n\nPresent this message at your next visit.\n\n_Al Enjazat Technical Works · Qatar_`,
    regReminder:  (c,v,days) => `Hello ${c?.name||"Customer"} 👋\n\n⚠️ *Vehicle Registration Expiry Reminder*\n\n🚗 *${v?.make} ${v?.model}* (${v?.plateNo})\n📅 Registration expires in *${days} day${days!==1?"s":""}*\n\nPlease renew your vehicle registration before it expires to avoid fines.\n\nWe can assist with inspection if needed — just give us a call!\n\n_Al Enjazat Technical Works · Qatar_`,
    serviceReminder:(c,v,days) => `Hello ${c?.name||"Customer"} 👋\n\n🔧 *General Service Reminder*\n\n🚗 *${v?.make} ${v?.model}* (${v?.plateNo})\n\nIt has been *${days} days* since your last service with us. Your vehicle may be due for its next general service to keep it running smoothly.\n\n📞 Book your appointment today!\n\nThank you for trusting *Al Enjazat Technical Works!* 🙏\n\n_Al Enjazat Technical Works · Qatar_`,
  };

  const openWA = (msg, phone) => {
    const num = (phone||"").replace(/\D/g,"");
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`,"_blank");
  };

  const saveQuotation = () => {
    if (!form.customerId || !form.vehicleId) return showNotif("Customer and vehicle are required","error");
    const items = form.items || [];
    if (!items.length || items.some(i=>!i.desc)) return showNotif("Add at least one line item","error");
    const subtotal = items.reduce((s,i)=>s+(parseFloat(i.total)||0),0);
    const q = { ...form, subtotal, total: subtotal, items };
    if (form.id) {
      setData(d=>({...d,quotations:d.quotations.map(x=>x.id===form.id?q:x)}));
      showNotif("Quotation updated");
    } else {
      const newQ = { ...q, id: nextId("Q",data.quotations), status:"Draft", date: todayStr(), loyaltyDiscount:0 };
      setData(d=>({...d,quotations:[...d.quotations,newQ]}));
      showNotif("Quotation created!");
    }
    closeModal();
  };

  const createInvoiceFromQuote = (q) => {
    const newId = nextId("INV", data.invoices);
    const inv = {
      id: newId,
      quotationId: q.id,
      customerId: q.customerId,
      vehicleId: q.vehicleId,
      items: q.items.map(i => ({ ...i, _search: "" })),
      subtotal: q.subtotal || q.total,
      loyaltyDiscount: q.loyaltyDiscount || 0,
      total: q.total,
      paid: 0,
      status: "Unpaid",
      date: todayStr(),
      dueDate: "",
      paymentMethod: "",
    };
    setData(d => ({
      ...d,
      invoices: [...d.invoices, inv],
      quotations: d.quotations.map(x => x.id === q.id ? { ...x, status: "Invoiced" } : x),
    }));
    setSelectedQuotation(null);
    // Navigate to Invoices and open the new invoice for editing immediately
    setActiveTab("invoices");
    setForm({ ...inv, items: inv.items.map(i => ({ ...i })) });
    setModal("invoice");
    showNotif(`✅ Invoice ${newId} created from ${q.id} — edit and save below`);
  };

  const markPaid = (inv) => {
    setData(d => ({ ...d, invoices: d.invoices.map(i => i.id === inv.id ? { ...i, paid: i.total, status: "Paid", paymentMethod: "Cash" } : i) }));
    showNotif("Invoice marked as paid");
  };

  const saveInvoice = (overrideItems) => {
    const qItems = overrideItems || form.items || [];
    if (!form.customerId || !form.vehicleId) return showNotif("Customer and vehicle required", "error");
    if (!qItems.length || qItems.some(i => !i.desc)) return showNotif("All line items need a description", "error");
    const subTotal = qItems.reduce((s, i) => s + (parseFloat(i.total) || 0), 0);
    const loyDisc  = form.loyaltyDiscount || 0;
    const genDisc  = form.generalDiscount || 0;
    const total    = parseFloat((subTotal - loyDisc - genDisc).toFixed(2));
    const todayDate = new Date().toISOString().split("T")[0];

    if (form.id) {
      // ── Editing existing invoice: deduct difference vs original ──
      setData(d => {
        const original = d.invoices.find(i => i.id === form.id);
        const origItems = original?.items || [];

        let updatedInventory = d.inventory.map(invItem => {
          if (invItem.type !== "Part") return invItem;

          // Units used in original invoice for this part
          const origUsed = origItems
            .filter(li => li.itemId === invItem.id)
            .reduce((s, li) => s + (parseInt(li.qty) || 1), 0);

          // Units used in updated invoice for this part
          const newUsed = qItems
            .filter(li => li.itemId === invItem.id)
            .reduce((s, li) => s + (parseInt(li.qty) || 1), 0);

          const diff = newUsed - origUsed; // positive = more used, negative = returned
          if (diff === 0) return invItem;
          return { ...invItem, qty: Math.max(0, (invItem.qty || 0) - diff) };
        });

        return {
          ...d,
          invoices: d.invoices.map(i => {
            if (i.id !== form.id) return i;
            const updPaid = Math.min(parseFloat(form.paid||0), total);
            const updStatus = updPaid >= total ? "Paid" : updPaid > 0 ? "Partial" : "Unpaid";
            return { ...form, items: qItems, subtotal: subTotal, total, loyaltyDiscount: loyDisc, generalDiscount: genDisc, paid: updPaid, status: updStatus };
          }),
          inventory: updatedInventory,
        };
      });
      showNotif("Invoice updated — stock adjusted");

    } else {
      // ── New invoice: deduct stock for all Part items used ──
      const paidAmount = Math.min(parseFloat(form.paid||0), total);
      const initStatus = paidAmount >= total ? "Paid" : paidAmount > 0 ? "Partial" : "Unpaid";
      const initPayments = paidAmount > 0 ? [{ id: Date.now(), amount: paidAmount, method: form.paymentMethod||"Cash", date: todayDate, note: "" }] : [];
      const newInv = { ...form, id: nextId("INV", data.invoices), items: qItems, subtotal: subTotal, total, loyaltyDiscount: loyDisc, generalDiscount: genDisc, paid: paidAmount, status: initStatus, payments: initPayments, date: todayDate, quotationId: form.quotationId || null };

      setData(d => {
        const updatedInventory = d.inventory.map(invItem => {
          if (invItem.type !== "Part") return invItem;
          const totalUsed = qItems
            .filter(li => li.itemId === invItem.id)
            .reduce((s, li) => s + (parseInt(li.qty) || 1), 0);
          if (!totalUsed) return invItem;
          const newQty = Math.max(0, (invItem.qty || 0) - totalUsed);
          return { ...invItem, qty: newQty };
        });
        return { ...d, invoices: [...d.invoices, newInv], inventory: updatedInventory };
      });

      // Show which items were deducted
      const deducted = qItems.filter(li => li.itemId && data.inventory.find(i => i.id === li.itemId && i.type === "Part"));
      const msg = deducted.length
        ? `Invoice created! ${deducted.length} part(s) deducted from stock.`
        : "Invoice created!";
      showNotif(msg);
    }
    closeModal();
  };

  const filterList = (arr, keys) => {
    if (!searchTerm) return arr;
    return arr.filter(item => keys.some(k => String(item[k] || "").toLowerCase().includes(searchTerm.toLowerCase())));
  };

  const renderDashboard = () => {
    // ── Pure SVG donut chart (no library) ───────────────────────
    // ── Data for all charts ──────────────────────────────────────
    const outstanding = data.invoices.filter(i => i.status !== "Paid").reduce((s,i) => s + (i.total-(i.paid||0)), 0);
    const collected   = totalRevenue;
    const expByCat    = data.expenses.reduce((a,e) => { a[e.category] = (a[e.category]||0) + e.amount; return a; }, {});
    const jobsByStatus= data.jobs.reduce((a,j) => { a[j.status] = (a[j.status]||0) + 1; return a; }, {});
    const jobsByType  = data.jobs.reduce((a,j) => { a[j.jobType] = (a[j.jobType]||0) + 1; return a; }, {});
    const newEnq      = (data.enquiries||[]).filter(e=>e.status==="New").length;

    const PALETTE = ["#0f4c81","#16a34a","#f59e0b","#dc2626","#7c3aed","#0369a1","#d97706","#15803d","#b45309","#9ca3af"];
    const STATUS_C = { "Completed":"#16a34a","In Progress":"#0f4c81","Pending":"#f59e0b","Waiting for Parts":"#d97706","Cancelled":"#dc2626" };

    const revenueSlices = [
      { label: "Collected",   value: collected,    color: "#16a34a" },
      { label: "Outstanding", value: outstanding,  color: "#f59e0b" },
    ];
    const plSlices = [
      ...(totalPurchases > 0 ? [{ label: "Purchases",  value: totalPurchases, color: "#dc2626" }] : []),
      ...(totalExpenses  > 0 ? [{ label: "Expenses",   value: totalExpenses,  color: "#7c3aed" }] : []),
      ...(profit         > 0 ? [{ label: "Net Profit", value: profit,         color: "#16a34a" }] : []),
    ];
    const expSlices    = Object.entries(expByCat).map(([k,v], i) => ({ label: k, value: v, color: PALETTE[i % PALETTE.length] }));
    const jobStSlices  = Object.entries(jobsByStatus).map(([k,v]) => ({ label: k, value: v, color: STATUS_C[k] || "#9ca3af" }));
    const jobTySlices  = Object.entries(jobsByType).map(([k,v], i) => ({ label: k, value: v, color: PALETTE[i % PALETTE.length] }));


    return (
      <div>
        {makeDateBar("Dashboard Period:")}

        {/* Header banner */}
        <div style={{ background: "linear-gradient(135deg,#0f4c81,#1e40af)", borderRadius: 14, padding: "16px 20px", marginBottom: 18, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h2 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: "#fff" }}>Al Enjazat Technical Works</h2>
            <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.75)" }}>Workshop Dashboard — Industrial Area, Qatar</p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {newEnq > 0 && <span style={{ background: "#fef3c7", color: "#92400e", borderRadius: 9, padding: "5px 12px", fontSize: 12, fontWeight: 700 }}>📞 {newEnq} New Enquir{newEnq > 1 ? "ies" : "y"}</span>}
            {openJobs > 0 && <span style={{ background: "#dbeafe", color: "#1e40af", borderRadius: 9, padding: "5px 12px", fontSize: 12, fontWeight: 700 }}>🔧 {openJobs} Open Job{openJobs > 1 ? "s" : ""}</span>}
            {pendingInvoices > 0 && <span style={{ background: "#fee2e2", color: "#991b1b", borderRadius: 9, padding: "5px 12px", fontSize: 12, fontWeight: 700 }}>🧾 {pendingInvoices} Unpaid Invoice{pendingInvoices > 1 ? "s" : ""}</span>}
          </div>
        </div>

        {/* KPI strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 10, marginBottom: 20 }}>
          {[
            ["💰 Revenue",       `QAR ${totalRevenue.toLocaleString()}`,   "#f0fdf4", "#16a34a"],
            ["📈 Net Profit",    `QAR ${profit.toLocaleString()}`,          profit>=0?"#f0fdf4":"#fef2f2", profit>=0?"#16a34a":"#dc2626"],
            ["⏳ Outstanding",   `QAR ${outstanding.toLocaleString()}`,     "#fff7ed", "#c2410c"],
            ["🔧 Open Jobs",     openJobs,                                  "#eff6ff", "#0f4c81"],
            ["👥 Customers",     data.customers.length,                     "#faf5ff", "#7c3aed"],
            ["🚗 Vehicles",      data.vehicles.length,                      "#f0fdf4", "#16a34a"],
            ["🧾 Unpaid Invs",   pendingInvoices,                           "#fef2f2", "#dc2626"],
            ["📞 Enquiries",     (data.enquiries||[]).length,               "#eff6ff", "#0369a1"],
          ].map(([l,v,bg,col]) => (
            <div key={l} style={{ background: bg, border: "1px solid #e5e7eb", borderRadius: 10, padding: "11px 13px" }}>
              <p style={{ margin: "0 0 3px", fontSize: 11, color: "#6b7280" }}>{l}</p>
              <p style={{ margin: 0, fontSize: 17, fontWeight: 700, color: col }}>{v}</p>
            </div>
          ))}
        </div>

        {/* Row 1 — Revenue & P&L */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          <ChartCard title="Revenue — Collected vs Outstanding" icon="💵" bg="#16a34a">
            <PieChart slices={revenueSlices} size={190}
              label={`QAR ${(collected+outstanding).toFixed(0)}`} sub="Total Billed"/>
          </ChartCard>
          <ChartCard title="P&L — Purchases / Expenses / Profit" icon="📊" bg="#0f4c81">
            <PieChart slices={plSlices} size={190}
              label={profit >= 0 ? "Profit" : "Loss"} sub={`QAR ${Math.abs(profit).toFixed(0)}`}/>
          </ChartCard>
        </div>

        {/* Row 2 — Expenses & Job Status */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          <ChartCard title="Expenses by Category" icon="💳" bg="#7c3aed">
            <PieChart slices={expSlices} size={190}
              label={`QAR ${totalExpenses.toFixed(0)}`} sub="Total Expenses"/>
          </ChartCard>
          <ChartCard title="Jobs by Status" icon="🔧" bg="#d97706">
            <PieChart slices={jobStSlices} size={190}
              label={data.jobs.length} sub="Total Jobs"/>
          </ChartCard>
        </div>

        {/* Row 3 — Job Types & Staff workload */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          <ChartCard title="Jobs by Service Type" icon="🛠️" bg="#0369a1">
            <PieChart slices={jobTySlices} size={190}
              label={data.jobs.length} sub="All Services"/>
          </ChartCard>

          <ChartCard title="Staff Workload" icon="👷" bg="#374151">
            <div style={{ display: "grid", gap: 10 }}>
              {data.staff.map(s => {
                const total = data.jobs.filter(j => j.assignedTo === s.role).length;
                const done  = data.jobs.filter(j => j.assignedTo === s.role && j.status === "Completed").length;
                const active= total - done;
                const pct   = total > 0 ? Math.round(done / total * 100) : 0;
                return (
                  <div key={s.id} style={{ background: "#f9fafb", borderRadius: 9, padding: "10px 14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <div>
                        <p style={{ margin: 0, fontWeight: 700, fontSize: 13 }}>{s.name}</p>
                        <p style={{ margin: 0, fontSize: 11, color: "#6b7280" }}>{s.role} · {active} active · {done} done</p>
                      </div>
                      <span style={{ fontWeight: 800, fontSize: 15, color: "#0f4c81" }}>{pct}%</span>
                    </div>
                    <div style={{ background: "#e5e7eb", borderRadius: 20, height: 7 }}>
                      <div style={{ background: "linear-gradient(90deg,#0f4c81,#1e40af)", borderRadius: 20, height: 7, width: `${pct}%`, transition: "width 0.5s" }}/>
                    </div>
                  </div>
                );
              })}
              {data.staff.length === 0 && <p style={{ color: "#9ca3af", fontSize: 12, margin: 0 }}>No staff added yet.</p>}
            </div>
          </ChartCard>
        </div>

        {/* Recent Jobs */}
        <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 14, overflow: "hidden" }}>
          <div style={{ background: "#374151", padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 16 }}>🕐</span>
            <span style={{ fontWeight: 700, fontSize: 13, color: "#fff" }}>Recent Jobs</span>
          </div>
          <div style={{ padding: "0 16px" }}>
            {data.jobs.slice(-6).reverse().map(j => (
              <div key={j.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f3f4f6" }}>
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>{j.id} — {j.jobType}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#6b7280" }}>{getVehicle(j.vehicleId)?.plateNo} · {getCustomer(j.customerId)?.name} · {j.startDate}</p>
                </div>
                <Badge s={j.status}/>
              </div>
            ))}
            {data.jobs.length === 0 && <p style={{ color: "#9ca3af", fontSize: 12, padding: "1rem 0" }}>No jobs yet.</p>}
          </div>
        </div>
      </div>
    );
  };


  const renderCustomers = () => {
    const CTABS = [
      { id: "list",     label: "👥 Customer List",     color: "#0f4c81", desc: "All customers with vehicle info, filters and expiry status" },
      { id: "vehicles", label: "🚗 Vehicles",           color: "#16a34a", desc: "All registered vehicles, expiry alerts and job card creation" },
    ];

    // ── Customer List ──────────────────────────────────────────
    const renderCustList = () => {
      const enriched = data.customers.map((c, idx) => {
        const vehs = data.vehicles.filter(v => v.customerId === c.id);
        const brands  = [...new Set(vehs.map(v => v.make))].join(", ");
        const models  = [...new Set(vehs.map(v => v.model))].join(", ");
        const years   = [...new Set(vehs.map(v => v.year))].join(", ");
        const expiries = vehs.map(v => v.registrationExpiry).filter(Boolean);
        const earliestExpiry = expiries.sort()[0] || "";
        return { ...c, _sn: idx + 1, _brands: brands, _models: models, _years: years, _expiry: earliestExpiry, _vehCount: vehs.length };
      });
      const filtered = enriched.filter(c => {
        const q = searchTerm.toLowerCase();
        const matchSearch = !q || [c.name, c.phone, c.email, c.id].some(f => String(f||"").toLowerCase().includes(q));
        const matchBrand  = !custFilterBrand  || c._brands.toLowerCase().includes(custFilterBrand.toLowerCase());
        const matchModel  = !custFilterModel  || c._models.toLowerCase().includes(custFilterModel.toLowerCase());
        const matchYear   = !custFilterYear   || c._years.includes(custFilterYear);
        const matchExpiry = !custFilterExpiry || (c._expiry && c._expiry <= custFilterExpiry);
        return matchSearch && matchBrand && matchModel && matchYear && matchExpiry;
      });
      const today = new Date().toISOString().split("T")[0];
      const hasFilter = custFilterBrand || custFilterModel || custFilterYear || custFilterExpiry;
      const sInp = { padding: "6px 10px", border: "1px solid #d1d5db", borderRadius: 7, fontSize: 12, fontFamily: "inherit", outline: "none" };
      return (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0f4c81", margin: 0 }}>👥 Customer List ({data.customers.length})</h3>
            <button onClick={() => openModal("customer")} style={{ background: "#0f4c81", color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>➕ Add Customer</button>
          </div>
          <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 10, padding: "12px 14px", marginBottom: 14 }}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-end" }}>
              <div style={{ flex: "1 1 180px" }}>
                <label style={{ display: "block", fontSize: 11, color: "#6b7280", marginBottom: 3, fontWeight: 600 }}>🔍 Search Customer</label>
                <input placeholder="Name, phone, ID…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ ...sInp, width: "100%" }} />
              </div>
              {[["🚗 Brand", custFilterBrand, setCustFilterBrand, "e.g. Toyota", 120],
                ["Model",   custFilterModel, setCustFilterModel, "e.g. Patrol",  120],
                ["Year",    custFilterYear,  setCustFilterYear,  "e.g. 2022",    80]
              ].map(([label, val, setter, ph, w]) => (
                <div key={label}>
                  <label style={{ display: "block", fontSize: 11, color: "#6b7280", marginBottom: 3, fontWeight: 600 }}>{label}</label>
                  <input placeholder={ph} value={val} onChange={e => setter(e.target.value)} style={{ ...sInp, width: w }} />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 11, color: "#6b7280", marginBottom: 3, fontWeight: 600 }}>📅 Reg. Expiry Before</label>
                <input type="date" value={custFilterExpiry} onChange={e => setCustFilterExpiry(e.target.value)} style={{ ...sInp, width: 150 }} />
              </div>
              {(hasFilter || searchTerm) && (
                <button onClick={() => { setSearchTerm(""); setCustFilterBrand(""); setCustFilterModel(""); setCustFilterYear(""); setCustFilterExpiry(""); }}
                  style={{ ...sInp, background: "#fff5f5", border: "1px solid #fca5a5", color: "#dc2626", cursor: "pointer", fontWeight: 600, alignSelf: "flex-end" }}>✕ Clear</button>
              )}
            </div>
            {hasFilter && <p style={{ margin: "8px 0 0", fontSize: 12, color: "#6b7280" }}>Showing {filtered.length} of {data.customers.length} customers</p>}
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr style={{ background: "#0f4c81" }}>
                {["#","ID","Name","Phone","Email","Source","Brand","Model","Year","Reg. Expiry","Vehicles","Action"].map(h => (
                  <th key={h} style={{ padding: "9px 11px", textAlign: "left", fontWeight: 600, color: "#fff", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtered.map((c, i) => {
                  const expiryAlert = c._expiry && c._expiry < today;
                  const expiryWarn  = c._expiry && c._expiry >= today && c._expiry <= new Date(Date.now()+30*864e5).toISOString().split("T")[0];
                  return (
                    <tr key={c.id} style={{ borderBottom: "1px solid #f3f4f6", background: i%2===0?"#fff":"#fafafa" }}>
                      <td style={{ padding:"9px 11px", color:"#9ca3af", fontWeight:600, fontSize:12 }}>{c._sn}</td>
                      <td style={{ padding:"9px 11px", color:"#6b7280", fontSize:12 }}>{c.id}</td>
                      <td style={{ padding:"9px 11px", fontWeight:600 }}>{c.name}</td>
                      <td style={{ padding:"9px 11px" }}>{c.phone}</td>
                      <td style={{ padding:"9px 11px", color:"#6b7280" }}>{c.email||"—"}</td>
                      <td style={{ padding:"9px 11px" }}><span style={{ background:c.referredBy==="BNI"?"#dbeafe":"#f3f4f6", color:c.referredBy==="BNI"?"#1e40af":"#374151", padding:"2px 8px", borderRadius:20, fontSize:11 }}>{c.referredBy||"Walk-in"}</span></td>
                      <td style={{ padding:"9px 11px" }}>{c._brands||"—"}</td>
                      <td style={{ padding:"9px 11px" }}>{c._models||"—"}</td>
                      <td style={{ padding:"9px 11px" }}>{c._years||"—"}</td>
                      <td style={{ padding:"9px 11px" }}>
                        {c._expiry
                          ? <span style={{ background:expiryAlert?"#fee2e2":expiryWarn?"#fef9c3":"#f0fdf4", color:expiryAlert?"#991b1b":expiryWarn?"#854d0e":"#166534", padding:"2px 8px", borderRadius:6, fontSize:11, fontWeight:600 }}>
                              {expiryAlert?"⚠️ ":expiryWarn?"⏳ ":"✅ "}{c._expiry}
                            </span>
                          : <span style={{ color:"#9ca3af" }}>—</span>}
                      </td>
                      <td style={{ padding:"9px 11px" }}>{c._vehCount}</td>
                      <td style={{ padding:"9px 11px" }}>
                        <button onClick={() => openModal("customer", c)} style={{ background:"none", border:"1px solid #d1d5db", borderRadius:6, padding:"4px 10px", cursor:"pointer", fontSize:12 }}>✏️ Edit</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      );
    };

    // ── Vehicles (sub-tab inside Customers) ────────────────────
    const renderVehiclesSub = () => {
      const today = new Date().toISOString().split("T")[0];
      return (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#16a34a", margin: 0 }}>🚗 Vehicles ({data.vehicles.length})</h3>
            <button onClick={() => openModal("vehicle")} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>➕ Register Vehicle</button>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr style={{ background: "#16a34a" }}>
                {["#","Plate","Make & Model","Year","Colour","Mileage","Reg. Expiry","Owner","Actions"].map(h => (
                  <th key={h} style={{ padding:"9px 11px", textAlign:"left", fontWeight:600, color:"#fff", whiteSpace:"nowrap" }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {data.vehicles.map((v, i) => {
                  const expiryAlert = v.registrationExpiry && v.registrationExpiry < today;
                  const expiryWarn  = v.registrationExpiry && v.registrationExpiry >= today && v.registrationExpiry <= new Date(Date.now()+30*864e5).toISOString().split("T")[0];
                  const cust = data.customers.find(c => c.id === v.customerId);
                  return (
                    <tr key={v.id} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa" }}>
                      <td style={{ padding:"9px 11px", color:"#9ca3af", fontWeight:600, fontSize:12 }}>{i+1}</td>
                      <td style={{ padding:"9px 11px", fontWeight:700, color:"#0f4c81" }}>{v.plateNo}</td>
                      <td style={{ padding:"9px 11px", fontWeight:500 }}>{v.make} {v.model}</td>
                      <td style={{ padding:"9px 11px" }}>{v.year}</td>
                      <td style={{ padding:"9px 11px" }}>{v.color}</td>
                      <td style={{ padding:"9px 11px" }}>{parseInt(v.mileage||0).toLocaleString()} km</td>
                      <td style={{ padding:"9px 11px" }}>
                        {v.registrationExpiry
                          ? <span style={{ background:expiryAlert?"#fee2e2":expiryWarn?"#fef9c3":"#f0fdf4", color:expiryAlert?"#991b1b":expiryWarn?"#854d0e":"#166534", padding:"2px 8px", borderRadius:6, fontSize:11, fontWeight:600 }}>
                              {expiryAlert?"⚠️ EXPIRED ":expiryWarn?"⏳ Soon ":"✅ "}{v.registrationExpiry}
                            </span>
                          : <span style={{ color:"#9ca3af" }}>—</span>}
                      </td>
                      <td style={{ padding:"9px 11px" }}>{cust?.name||"—"}</td>
                      <td style={{ padding:"9px 11px" }}>
                        <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                          <button onClick={() => openModal("vehicle", v)}
                            style={{ background:"none", border:"1px solid #d1d5db", borderRadius:6, padding:"4px 9px", cursor:"pointer", fontSize:11 }}>✏️ Edit</button>
                          <button onClick={() => openModal("job", { vehicleId:v.id, customerId:v.customerId, status:"Pending", priority:"Normal", startDate:new Date().toISOString().split("T")[0] })}
                            style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:6, padding:"4px 9px", cursor:"pointer", fontSize:11, fontWeight:600 }}>📋 Job Card</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      );
    };

    // ── MAIN RETURN: landing cards → sub-tab detail ─────────────
    return (
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: "0 0 6px" }}>Customers & Vehicles</h2>
        <p style={{ margin: "0 0 20px", fontSize: 13, color: "#6b7280" }}>Select a section to view details.</p>

        {/* LANDING — shown when no sub-tab selected */}
        {!custTab && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            {CTABS.map(t => (
              <button key={t.id} onClick={() => setCustTab(t.id)}
                style={{ background:"#fff", border:`2px solid ${t.color}30`, borderRadius:14, padding:"26px 22px", cursor:"pointer", textAlign:"left", fontFamily:"inherit", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", transition:"all 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = t.color; e.currentTarget.style.boxShadow = `0 4px 16px ${t.color}22`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = t.color+"30"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)"; }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{t.label.split(" ")[0]}</div>
                <p style={{ margin:"0 0 8px", fontSize:15, fontWeight:700, color:t.color }}>{t.label.slice(t.label.indexOf(" ")+1)}</p>
                <p style={{ margin:0, fontSize:12, color:"#6b7280", lineHeight:1.6 }}>{t.desc}</p>
                <div style={{ marginTop:14, display:"inline-flex", alignItems:"center", gap:5, fontSize:12, fontWeight:600, color:t.color }}>
                  Open <span style={{ fontSize:14 }}>→</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* DETAIL VIEW — sub-tab bar + content */}
        {custTab && (
          <div>
            <div style={{ display:"flex", gap:0, marginBottom:20, background:"#f3f4f6", borderRadius:10, padding:4 }}>
              {CTABS.map(t => (
                <button key={t.id} onClick={() => setCustTab(t.id)}
                  style={{ flex:1, padding:"10px 6px", border:"none", borderRadius:8, cursor:"pointer", fontSize:12, fontWeight:custTab===t.id?700:400, background:custTab===t.id?"#fff":"transparent", color:custTab===t.id?t.color:"#6b7280", fontFamily:"inherit", boxShadow:custTab===t.id?"0 1px 4px rgba(0,0,0,0.10)":"none", transition:"all 0.15s" }}>
                  {t.label}
                </button>
              ))}
              <button onClick={() => setCustTab(null)}
                style={{ padding:"10px 14px", border:"none", borderRadius:8, cursor:"pointer", fontSize:12, background:"transparent", color:"#9ca3af", fontFamily:"inherit" }}>
                ← Back
              </button>
            </div>
            {custTab === "list"     && renderCustList()}
            {custTab === "vehicles" && renderVehiclesSub()}
          </div>
        )}
      </div>
    );
  };

  const renderVehicles = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>Vehicles ({data.vehicles.length})</h2>
        <button onClick={() => openModal("vehicle")} style={{ background: "#0f4c81", color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>➕ Add Vehicle</button>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead><tr style={{ background: "#0f4c81" }}>{["#","Plate No","Make & Model","Year","Color","Mileage","Reg. Expiry","Owner","Action"].map(h => <th key={h} style={{ padding: "9px 11px", textAlign: "left", fontWeight: 600, color: "#fff", borderBottom: "1px solid #1e3a5f", whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead>
          <tbody>
            {data.vehicles.map((v, i) => {
              const today = new Date().toISOString().split("T")[0];
              const expiryAlert = v.registrationExpiry && v.registrationExpiry < today;
              const expiryWarn  = v.registrationExpiry && v.registrationExpiry >= today && v.registrationExpiry <= new Date(Date.now() + 30*864e5).toISOString().split("T")[0];
              return (
                <tr key={v.id} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                  <td style={{ padding: "9px 11px", color: "#9ca3af", fontWeight: 600, fontSize: 12 }}>{i + 1}</td>
                  <td style={{ padding: "9px 11px", fontWeight: 700, color: "#0f4c81" }}>{v.plateNo}</td>
                  <td style={{ padding: "9px 11px", fontWeight: 500 }}>{v.make} {v.model}</td>
                  <td style={{ padding: "9px 11px" }}>{v.year}</td>
                  <td style={{ padding: "9px 11px" }}>{v.color}</td>
                  <td style={{ padding: "9px 11px" }}>{parseInt(v.mileage || 0).toLocaleString()} km</td>
                  <td style={{ padding: "9px 11px" }}>
                    {v.registrationExpiry
                      ? <span style={{ background: expiryAlert ? "#fee2e2" : expiryWarn ? "#fef9c3" : "#f0fdf4", color: expiryAlert ? "#991b1b" : expiryWarn ? "#854d0e" : "#166534", padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>
                          {expiryAlert ? "⚠️ EXPIRED " : expiryWarn ? "⏳ Soon " : "✅ "}{v.registrationExpiry}
                        </span>
                      : <span style={{ color: "#9ca3af" }}>—</span>}
                  </td>
                  <td style={{ padding: "9px 11px" }}>{getCustomer(v.customerId)?.name || "—"}</td>
                  <td style={{ padding: "9px 11px" }}>
                    <button onClick={() => openModal("vehicle", v)} style={{ background: "none", border: "1px solid #d1d5db", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontSize: 12 }}>✏️ Edit</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderJobs = () => {
    const priBorder = p => p==="Urgent"?"#f97316":p==="High"?"#ef4444":"#0f4c81";
    const allJobs   = data.jobs.filter(j => gInRange(j.startDate));
    const printJob  = j => {
      const v=getVehicle(j.vehicleId), c=getCustomer(j.customerId);
      printDoc(`Job Card ${j.id}`, `
        <h1>Job Card — ${j.id}</h1>
        <div class="kv">
          <div class="kv-row"><span class="kv-label">Customer</span><span class="kv-val">${c?.name||"—"}</span></div>
          <div class="kv-row"><span class="kv-label">Phone</span><span class="kv-val">${c?.phone||"—"}</span></div>
          <div class="kv-row"><span class="kv-label">Vehicle</span><span class="kv-val">${v?.make} ${v?.model} (${v?.plateNo})</span></div>
          <div class="kv-row"><span class="kv-label">Year / Colour</span><span class="kv-val">${v?.year} / ${v?.color}</span></div>
          <div class="kv-row"><span class="kv-label">Job Type</span><span class="kv-val">${j.jobType}</span></div>
          <div class="kv-row"><span class="kv-label">Status</span><span class="kv-val">${j.status}</span></div>
          <div class="kv-row"><span class="kv-label">Priority</span><span class="kv-val">${j.priority}</span></div>
          <div class="kv-row"><span class="kv-label">Assigned To</span><span class="kv-val">${j.assignedTo||"—"}</span></div>
          <div class="kv-row"><span class="kv-label">Start Date</span><span class="kv-val">${j.startDate||"—"}</span></div>
          <div class="kv-row"><span class="kv-label">End / Delivery Date</span><span class="kv-val">${j.endDate||"—"}</span></div>
          <div class="kv-row"><span class="kv-label">Estimated Cost</span><span class="kv-val">QAR ${j.estimatedCost||0}</span></div>
          <div class="kv-row"><span class="kv-label">Actual Cost</span><span class="kv-val">QAR ${j.actualCost||0}</span></div>
        </div>
        <h2>Description / Work Done</h2>
        <p style="padding:10px;background:#f9fafb;border-radius:6px;min-height:60px">${j.description||"—"}</p>
        <h2>Customer Signature</h2>
        <div style="border:1px solid #d1d5db;height:60px;border-radius:6px;margin-top:6px"></div>
        <p style="font-size:10px;color:#9ca3af;margin-top:4px">Name: _________________ &nbsp; Date: _________________</p>
      `);
    };

    return (
      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:0 }}>
            Job Cards ({allJobs.length})
          </h2>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={()=>printDoc("All Job Cards",`<h1>Job Cards</h1><table><tr><th>ID</th><th>Type</th><th>Status</th><th>Priority</th><th>Customer</th><th>Vehicle</th><th>Assigned</th><th>Start</th><th>Cost</th></tr>${allJobs.map(j=>`<tr><td>${j.id}</td><td>${j.jobType}</td><td>${j.status}</td><td>${j.priority}</td><td>${getCustomer(j.customerId)?.name||""}</td><td>${getVehicle(j.vehicleId)?.plateNo||""}</td><td>${j.assignedTo||""}</td><td>${j.startDate}</td><td>QAR ${j.actualCost||j.estimatedCost||0}</td></tr>`).join("")}</table>`)}
              style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
              🖨️ Print All
            </button>
            <button onClick={()=>openModal("job")}
              style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontSize:13, fontWeight:600, fontFamily:"inherit" }}>
              ➕ New Job Card
            </button>
          </div>
        </div>

        {makeDateBar("Filter Jobs by Start Date:")}
        <p style={{ fontSize:12, color:"#9ca3af", margin:"0 0 12px" }}>👆 Click any job card to view full details</p>

        <div style={{ display:"grid", gap:10 }}>
          {allJobs.map(j => {
            const veh  = getVehicle(j.vehicleId);
            const cust = getCustomer(j.customerId);
            const isOpen = selectedJob?.id === j.id;
            const waMsg = {"Pending":WA.jobReceived(cust,veh,j),"In Progress":WA.inProgress(cust,veh,j),"Waiting for Parts":WA.waitingParts(cust,veh,j),"Completed":WA.completed(cust,veh,j)}[j.status];

            return (
              <div key={j.id} style={{ background:"#fff", border:`1px solid ${isOpen?"#0f4c81":"#e5e7eb"}`, borderLeft:`4px solid ${priBorder(j.priority)}`, borderRadius:12, overflow:"hidden", boxShadow:isOpen?"0 2px 12px rgba(15,76,129,0.12)":"none" }}>
                {/* Summary row — always visible, clickable */}
                <div onClick={()=>setSelectedJob(isOpen?null:j)} style={{ padding:"14px 16px", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4, flexWrap:"wrap" }}>
                      <span style={{ fontWeight:800, fontSize:15, color:"#0f4c81" }}>{j.id}</span>
                      <Badge s={j.status}/>
                      {j.priority!=="Normal" && <span style={{ background:"#fee2e2", color:"#991b1b", padding:"1px 8px", borderRadius:20, fontSize:11, fontWeight:600 }}>{j.priority}</span>}
                      {isOpen && <span style={{ background:"#0f4c81", color:"#fff", borderRadius:20, padding:"1px 8px", fontSize:10, fontWeight:700 }}>▼ Expanded</span>}
                    </div>
                    <p style={{ margin:0, fontWeight:600, color:"#374151" }}>{j.jobType} — {veh?.make} {veh?.model} ({veh?.plateNo})</p>
                    <p style={{ margin:"2px 0 0", fontSize:12, color:"#6b7280" }}>{cust?.name} · {j.assignedTo||"Unassigned"} · {j.startDate}</p>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    <p style={{ margin:0, fontWeight:700, fontSize:15, color:"#0f4c81" }}>QAR {Number(j.actualCost||j.estimatedCost||0).toLocaleString()}</p>
                    <p style={{ margin:"2px 0 0", fontSize:11, color:"#9ca3af" }}>{isOpen?"▲ click to close":"▼ click to expand"}</p>
                  </div>
                </div>

                {/* Detail panel — only when clicked */}
                {isOpen && (
                  <div style={{ borderTop:"1px solid #e5e7eb", background:"#f9fafb", padding:"16px" }}>
                    {/* KPI row */}
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))", gap:8, marginBottom:16 }}>
                      {[
                        ["📋 Job Type",      j.jobType,           "#eff6ff","#0f4c81"],
                        ["🔧 Assigned To",   j.assignedTo||"—",  "#faf5ff","#7c3aed"],
                        ["📅 Start Date",    j.startDate||"—",   "#f0fdf4","#16a34a"],
                        ["📦 End / Delivery",j.endDate||"—",     "#fef9c3","#92400e"],
                        ["💰 Est. Cost",     `QAR ${j.estimatedCost||0}`, "#eff6ff","#0f4c81"],
                        ["✅ Actual Cost",   `QAR ${j.actualCost||0}`,    "#f0fdf4","#16a34a"],
                      ].map(([l,v,bg,col])=>(
                        <div key={l} style={{ background:bg, border:"1px solid #e5e7eb", borderRadius:9, padding:"10px 12px" }}>
                          <p style={{ margin:"0 0 3px", fontSize:10, color:"#6b7280", fontWeight:600 }}>{l}</p>
                          <p style={{ margin:0, fontWeight:700, fontSize:13, color:col }}>{v}</p>
                        </div>
                      ))}
                    </div>

                    {/* Customer & Vehicle cards */}
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px" }}>
                        <p style={{ margin:"0 0 6px", fontSize:12, fontWeight:700, color:"#374151" }}>👤 Customer</p>
                        <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:14 }}>{cust?.name||"—"}</p>
                        <p style={{ margin:"0 0 2px", fontSize:12, color:"#6b7280" }}>📞 {cust?.phone||"—"}</p>
                        {cust?.email && <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>✉️ {cust.email}</p>}
                      </div>
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px" }}>
                        <p style={{ margin:"0 0 6px", fontSize:12, fontWeight:700, color:"#374151" }}>🚗 Vehicle</p>
                        <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:14, color:"#0f4c81" }}>{veh?.plateNo||"—"}</p>
                        <p style={{ margin:"0 0 2px", fontSize:12 }}>{veh?.make} {veh?.model} {veh?.year}</p>
                        <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>Colour: {veh?.color||"—"} · {parseInt(veh?.mileage||0).toLocaleString()} km</p>
                      </div>
                    </div>

                    {/* Description */}
                    <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px", marginBottom:14 }}>
                      <p style={{ margin:"0 0 6px", fontSize:12, fontWeight:700, color:"#374151" }}>📝 Work Description</p>
                      <p style={{ margin:0, fontSize:13, color:j.description?"#374151":"#9ca3af", lineHeight:1.6 }}>{j.description||"No description added."}</p>
                    </div>

                    {/* ── Inspection Checklist ── */}
                    {(() => {
                      const DEFAULT_CHECKS = [
                        "Vehicle exterior inspection complete",
                        "Engine oil level checked",
                        "Coolant level checked",
                        "Brake fluid checked",
                        "Tyre pressure & condition checked",
                        "Battery condition checked",
                        "Lights & indicators tested",
                        "AC system tested",
                        "Under-chassis inspection done",
                        "Test drive completed",
                        "Customer sign-off obtained",
                      ];
                      const checks = j.checklist || DEFAULT_CHECKS.map((label,i)=>({ id:i, label, done:false }));
                      const doneCount = checks.filter(c=>c.done).length;
                      const pct = Math.round(doneCount/checks.length*100);
                      const toggleCheck = (ci) => {
                        const updated = checks.map(c=>c.id===ci?{...c,done:!c.done}:c);
                        setData(d=>({...d, jobs:d.jobs.map(jj=>jj.id===j.id?{...jj,checklist:updated}:jj)}));
                      };
                      const newCheckKey = `_newCheck_${j.id}`;
                      const newCheckVal = data[newCheckKey]||"";
                      const addCustomCheck = () => {
                        const label = newCheckVal.trim();
                        if(!label) return;
                        const updated = [...checks,{id:Date.now(),label,done:false}];
                        setData(d=>({...d, [newCheckKey]:"", jobs:d.jobs.map(jj=>jj.id===j.id?{...jj,checklist:updated}:jj)}));
                      };
                      return (
                        <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, overflow:"hidden", marginBottom:14 }}>
                          {/* Checklist header */}
                          <div style={{ background:"#f9fafb", borderBottom:"1px solid #e5e7eb", padding:"10px 14px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                              <span style={{ fontWeight:700, fontSize:13, color:"#374151" }}>✅ Inspection Checklist</span>
                              <span style={{ background: pct===100?"#dcfce7":"#f3f4f6", color:pct===100?"#166534":"#6b7280", borderRadius:20, padding:"1px 10px", fontSize:11, fontWeight:700 }}>
                                {doneCount}/{checks.length}
                              </span>
                            </div>
                            <span style={{ fontSize:13, fontWeight:700, color:pct===100?"#16a34a":"#0f4c81" }}>{pct}%</span>
                          </div>
                          {/* Progress bar */}
                          <div style={{ height:4, background:"#f3f4f6" }}>
                            <div style={{ height:4, background: pct===100?"#16a34a":"#0f4c81", width:`${pct}%`, transition:"width 0.3s" }}/>
                          </div>
                          {/* Checklist items */}
                          <div style={{ padding:"10px 14px" }}>
                            {checks.map((ck)=>(
                              <div key={ck.id} onClick={()=>toggleCheck(ck.id)}
                                style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 8px", borderRadius:7, cursor:"pointer", marginBottom:2, background:ck.done?"#f0fdf4":"transparent", transition:"background 0.1s" }}
                                onMouseEnter={e=>!ck.done&&(e.currentTarget.style.background="#f9fafb")}
                                onMouseLeave={e=>!ck.done&&(e.currentTarget.style.background="transparent")}>
                                <div style={{ width:18, height:18, borderRadius:5, border:`2px solid ${ck.done?"#16a34a":"#d1d5db"}`, background:ck.done?"#16a34a":"#fff", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.15s" }}>
                                  {ck.done && <span style={{ color:"#fff", fontSize:11, fontWeight:900, lineHeight:1 }}>✓</span>}
                                </div>
                                <span style={{ fontSize:13, color:ck.done?"#6b7280":"#374151", textDecoration:ck.done?"line-through":"none", flex:1 }}>{ck.label}</span>
                              </div>
                            ))}
                            <div style={{ marginTop:8, display:"flex", gap:6 }}>
                              <input
                                value={newCheckVal}
                                onChange={e=>setData(d=>({...d,[newCheckKey]:e.target.value}))}
                                onKeyDown={e=>e.key==="Enter"&&addCustomCheck()}
                                placeholder="Add custom checklist item…"
                                style={{ flex:1, padding:"6px 10px", border:"1px dashed #d1d5db", borderRadius:7, fontSize:12, fontFamily:"inherit", outline:"none", color:"#374151" }}
                              />
                              <button onClick={addCustomCheck}
                                style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:7, padding:"6px 12px", cursor:"pointer", fontSize:12, fontFamily:"inherit", fontWeight:600 }}>
                                ➕
                              </button>
                            </div>
                          </div>
                          {pct===100 && (
                            <div style={{ padding:"8px 14px", background:"#f0fdf4", borderTop:"1px solid #dcfce7", textAlign:"center" }}>
                              <span style={{ fontSize:12, fontWeight:700, color:"#16a34a" }}>🎉 All checks complete — ready for customer delivery</span>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* Action buttons */}
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                      <button onClick={()=>openModal("job",j)}
                        style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>✏️ Edit Job</button>
                      <button onClick={()=>printJob(j)}
                        style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>🖨️ Print Job Card</button>
                      {waMsg && <button onClick={()=>openWA(waMsg,cust?.phone)}
                        style={{ background:"#25D366", color:"#fff", border:"none", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>📲 WhatsApp Customer</button>}
                      <button onClick={()=>{
                          const lineItems = [];
                          if (j.jobType) lineItems.push({ desc:j.jobType, qty:1, rate:j.estimatedCost||0, total:j.estimatedCost||0, itemId:"", _search:"" });
                          if (j.assignedTo) {
                            const labourInv = data.inventory.find(i => i.type==="Service" && i.category==="Labour");
                            lineItems.push({ desc:`Labour — ${j.assignedTo}`, qty:1, rate:labourInv?.salePrice||0, total:labourInv?.salePrice||0, itemId:labourInv?.id||"", _search:"" });
                          }
                          if (j.description && j.description.trim()) lineItems.push({ desc:`Note: ${j.description}`, qty:1, rate:0, total:0, itemId:"", _search:"" });
                          lineItems.push({ desc:"", qty:1, rate:"", total:0, itemId:"", _search:"" });
                          openModal("quotation",{ customerId:j.customerId, vehicleId:j.vehicleId, jobId:j.id, status:"Draft", date:todayStr(), validUntil:"", notes:`Generated from Job Card ${j.id}${j.description?` · ${j.description}`:""}`, items:lineItems, loyaltyDiscount:0 });
                        }}
                        style={{ background:"#7c3aed", color:"#fff", border:"none", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>📄 Create Quotation</button>
                      <button onClick={()=>{setData(d=>({...d,jobs:d.jobs.filter(x=>x.id!==j.id)}));setSelectedJob(null);showNotif("Job deleted");}}
                        style={{ background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>🗑️ Delete</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          {allJobs.length===0 && <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:"3rem", textAlign:"center", color:"#9ca3af" }}>No job cards yet. Click ➕ New Job Card to begin.</div>}
        </div>
      </div>
    );
  };


  const renderQuotations = () => {
    const filtered = data.quotations.filter(q => gInRange(q.date));
    return (
      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:0 }}>Quotations ({filtered.length})</h2>
          <button onClick={() => { setForm({ items:[{desc:"",qty:1,rate:"",total:0,itemId:"",_search:""}] }); setModal("quotation"); }}
            style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontWeight:600, fontSize:13, fontFamily:"inherit" }}>
            ➕ New Quotation
          </button>
        </div>
        {makeDateBar("Filter Quotations by Date:")}
        {filtered.length === 0 && (
          <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:"3rem", textAlign:"center", color:"#9ca3af" }}>
            No quotations yet. Click ➕ New Quotation to create one.
          </div>
        )}
        <p style={{ fontSize:12, color:"#9ca3af", margin:"0 0 12px" }}>👆 Click any quotation to view its details</p>
        <div style={{ display:"grid", gap:8 }}>
          {filtered.map(q => {
            const cust    = getCustomer(q.customerId);
            const veh     = getVehicle(q.vehicleId);
            const isOpen  = selectedQuotation === q.id;
            const hasInv  = data.invoices.find(i => i.quotationId === q.id);
            return (
              <div key={q.id} style={{ background:"#fff", border:`1px solid ${isOpen?"#0f4c81":"#e5e7eb"}`, borderRadius:12, overflow:"hidden", boxShadow:isOpen?"0 2px 12px rgba(15,76,129,0.10)":"none" }}>

                {/* ── Summary row — always visible, click to expand ── */}
                <div onClick={() => setSelectedQuotation(isOpen ? null : q.id)}
                  style={{ padding:"13px 16px", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", gap:12, flexWrap:"wrap" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, flex:1, minWidth:200 }}>
                    <span style={{ background:"#f3f4f6", color:"#9ca3af", borderRadius:20, padding:"1px 8px", fontSize:11, fontWeight:600, flexShrink:0 }}>
                      {filtered.indexOf(q)+1}
                    </span>
                    <span style={{ fontWeight:800, fontSize:14, color:"#0f4c81" }}>{q.id}</span>
                    <Badge s={q.status} />
                    {hasInv && (
                      <span style={{ background:"#f0fdf4", border:"1px solid #86efac", color:"#166534", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700, flexShrink:0 }}>
                        🧾 {hasInv.id}
                      </span>
                    )}
                    <span style={{ fontSize:13, color:"#374151", fontWeight:500 }}>
                      {cust?.name || "—"} &nbsp;·&nbsp; {veh?.plateNo || "—"}
                    </span>
                    <span style={{ fontSize:12, color:"#9ca3af" }}>{q.date}</span>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:12, flexShrink:0 }}>
                    <span style={{ fontWeight:800, fontSize:16, color:"#0f4c81" }}>QAR {Number(q.total).toFixed(2)}</span>
                    <span style={{ fontSize:12, color:"#9ca3af" }}>{isOpen ? "▲ close" : "▼ open"}</span>
                  </div>
                </div>

                {/* ── Detail panel — only when clicked ── */}
                {isOpen && (
                  <div style={{ borderTop:"1px solid #e5e7eb", background:"#f9fafb", padding:"16px" }}>
                    {/* Info row */}
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, padding:"10px 14px" }}>
                        <p style={{ margin:"0 0 5px", fontSize:11, color:"#6b7280", fontWeight:700, letterSpacing:0.4 }}>CUSTOMER & VEHICLE</p>
                        <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:14 }}>{cust?.name || "—"}</p>
                        <p style={{ margin:"0 0 2px", fontSize:12, color:"#6b7280" }}>📞 {cust?.phone || "—"}</p>
                        <p style={{ margin:0, fontSize:12, color:"#0f4c81", fontWeight:600 }}>{veh ? `${veh.make} ${veh.model} — ${veh.plateNo}` : "—"}</p>
                      </div>
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, padding:"10px 14px" }}>
                        <p style={{ margin:"0 0 5px", fontSize:11, color:"#6b7280", fontWeight:700, letterSpacing:0.4 }}>QUOTATION DETAILS</p>
                        <p style={{ margin:"0 0 2px", fontSize:12 }}>Date: <b>{q.date || "—"}</b></p>
                        <p style={{ margin:"0 0 2px", fontSize:12 }}>Valid Until: <b>{q.validUntil || "—"}</b></p>
                        {q.jobId && <p style={{ margin:"0 0 2px", fontSize:12, color:"#7c3aed", fontWeight:600 }}>📋 Job Card: <b>{q.jobId}</b></p>}
                        {q.notes && <p style={{ margin:"2px 0 0", fontSize:12, color:"#6b7280", fontStyle:"italic" }}>📝 {q.notes}</p>}
                        {q.loyaltyDiscount > 0 && (
                          <p style={{ margin:"4px 0 0", fontSize:12, color:"#d97706", fontWeight:600 }}>
                            🏆 Loyalty Discount: QAR {Number(q.loyaltyDiscount).toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Line items table */}
                    <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, overflow:"hidden", marginBottom:14 }}>
                      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                        <thead><tr style={{ background:"#0f4c81" }}>
                          {["#","Description","Qty","Rate (QAR)","Total (QAR)"].map(h => (
                            <th key={h} style={{ padding:"8px 10px", color:"#fff", fontWeight:600, textAlign:h==="Description"?"left":"right" }}>{h}</th>
                          ))}
                        </tr></thead>
                        <tbody>
                          {(q.items||[]).map((item,i) => (
                            <tr key={i} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa" }}>
                              <td style={{ padding:"8px 10px", color:"#9ca3af", fontWeight:600, fontSize:12, textAlign:"right", width:30 }}>{i+1}</td>
                              <td style={{ padding:"8px 10px", fontWeight:500 }}>{item.desc}</td>
                              <td style={{ padding:"8px 10px", textAlign:"right" }}>{item.qty}</td>
                              <td style={{ padding:"8px 10px", textAlign:"right" }}>{Number(item.rate||0).toFixed(2)}</td>
                              <td style={{ padding:"8px 10px", textAlign:"right", fontWeight:600 }}>{Number(item.total||0).toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          {q.loyaltyDiscount > 0 && (
                            <tr>
                              <td colSpan={4} style={{ padding:"8px 10px", textAlign:"right", color:"#d97706", fontWeight:600 }}>🏆 Loyalty Discount (10%)</td>
                              <td style={{ padding:"8px 10px", textAlign:"right", color:"#d97706", fontWeight:600 }}>−QAR {Number(q.loyaltyDiscount).toFixed(2)}</td>
                            </tr>
                          )}
                          <tr style={{ background:"#eff6ff" }}>
                            <td colSpan={4} style={{ padding:"9px 10px", textAlign:"right", fontWeight:700, fontSize:14 }}>Total (No VAT)</td>
                            <td style={{ padding:"9px 10px", textAlign:"right", fontWeight:800, fontSize:15, color:"#0f4c81" }}>QAR {Number(q.total).toFixed(2)}</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>

                    {/* Actions */}
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                      <button onClick={() => { setForm({...q, items:q.items.map(i=>({...i,_search:""}))}); setModal("quotation"); }}
                        style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                        ✏️ Edit
                      </button>
                      <button onClick={() => openWA(WA.quoteSent(cust,veh,q), cust?.phone)}
                        style={{ background:"#25D366", color:"#fff", border:"none", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                        📲 Send WhatsApp
                      </button>
                      {q.status === "Draft" && (
                        <button onClick={() => setData(d=>({...d,quotations:d.quotations.map(x=>x.id===q.id?{...x,status:"Sent"}:x)}))}
                          style={{ background:"#0369a1", color:"#fff", border:"none", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
                          ✉️ Mark Sent
                        </button>
                      )}
                      {q.status === "Sent" && (
                        <button onClick={() => setData(d=>({...d,quotations:d.quotations.map(x=>x.id===q.id?{...x,status:"Accepted"}:x)}))}
                          style={{ background:"#16a34a", color:"#fff", border:"none", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
                          ✅ Mark Accepted
                        </button>
                      )}
                      {!hasInv && (
                        <button onClick={() => createInvoiceFromQuote(q)}
                          style={{ background:"linear-gradient(135deg,#7c3aed,#6d28d9)", color:"#fff", border:"none", borderRadius:8, padding:"8px 20px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit", boxShadow:"0 2px 8px rgba(124,58,237,0.35)" }}>
                          🧾 Convert to Invoice
                        </button>
                      )}
                      {hasInv && (
                        <div style={{ background:"#f0fdf4", border:"2px solid #86efac", borderRadius:9, padding:"10px 14px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, flexWrap:"wrap", flex:1 }}>
                          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                            <span style={{ fontSize:20 }}>🧾</span>
                            <div>
                              <p style={{ margin:"0 0 1px", fontSize:13, fontWeight:800, color:"#166534" }}>Invoice: {hasInv.id}</p>
                              <p style={{ margin:0, fontSize:11, color:"#6b7280" }}>
                                {hasInv.date} &nbsp;·&nbsp;
                                <span style={{ fontWeight:600, color: hasInv.status==="Paid"?"#16a34a":hasInv.status==="Partial"?"#d97706":"#dc2626" }}>
                                  {hasInv.status}
                                </span>
                                &nbsp;·&nbsp; Total: QAR {Number(hasInv.total).toFixed(2)}
                                {hasInv.status !== "Paid" && ` · Balance: QAR ${(hasInv.total-(hasInv.paid||0)).toFixed(2)}`}
                              </p>
                            </div>
                          </div>
                          <button onClick={()=>openInvoiceWindow(hasInv)}
                            style={{ background:"#16a34a", color:"#fff", border:"none", borderRadius:7, padding:"6px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit", flexShrink:0 }}>
                            View Invoice ↗
                          </button>
                        </div>
                      )}
                      <button onClick={() => { setData(d=>({...d,quotations:d.quotations.filter(x=>x.id!==q.id)})); setSelectedQuotation(null); showNotif("Quotation deleted"); }}
                        style={{ background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };



  const renderInvoices = () => {
    const filtered = data.invoices.filter(inv => gInRange(inv.date));
    const totalBilled  = filtered.reduce((s,i)=>s+i.total,0);
    const totalPaidAmt = filtered.reduce((s,i)=>s+(i.paid||0),0);
    const totalUnpaid  = filtered.filter(i=>i.status!=="Paid").length;

    return (
      <div>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:0 }}>Invoices ({filtered.length})</h2>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={()=>printDoc("All Invoices",`<h1>Invoice List</h1><table><tr><th>ID</th><th>Date</th><th>Customer</th><th>Vehicle</th><th>Total</th><th>Paid</th><th>Balance</th><th>Status</th><th>Method</th></tr>${filtered.map(i=>`<tr><td>${i.id}</td><td>${i.date}</td><td>${getCustomer(i.customerId)?.name||""}</td><td>${getVehicle(i.vehicleId)?.plateNo||""}</td><td>QAR ${Number(i.total).toFixed(2)}</td><td>QAR ${Number(i.paid||0).toFixed(2)}</td><td>QAR ${Number(i.total-(i.paid||0)).toFixed(2)}</td><td>${i.status}</td><td>${i.paymentMethod||""}</td></tr>`).join("")}</table>`)}
              style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
              🖨️ Print All
            </button>
            <button onClick={()=>{ setForm({ items:[{desc:"",qty:1,rate:"",total:0,itemId:"",_search:""}], loyaltyDiscount:0 }); setModal("invoice"); }}
              style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"inherit" }}>
              ➕ New Invoice
            </button>
          </div>
        </div>

        {/* KPI strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:10, marginBottom:16 }}>
          {[["🧾 Total Invoices", filtered.length,                          "#eff6ff","#0f4c81"],
            ["💰 Total Billed",   `QAR ${totalBilled.toFixed(2)}`,          "#f0fdf4","#16a34a"],
            ["✅ Total Collected",`QAR ${totalPaidAmt.toFixed(2)}`,          "#f0fdf4","#166534"],
            ["⏳ Outstanding",    `QAR ${(totalBilled-totalPaidAmt).toFixed(2)}`, "#fef2f2","#dc2626"],
            ["🔴 Unpaid",         totalUnpaid,                              "#fef2f2","#dc2626"],
          ].map(([l,v,bg,col])=>(
            <div key={l} style={{ background:bg, border:"1px solid #e5e7eb", borderRadius:10, padding:"11px 14px" }}>
              <p style={{ margin:"0 0 3px", fontSize:11, color:"#6b7280" }}>{l}</p>
              <p style={{ margin:0, fontSize:16, fontWeight:700, color:col }}>{v}</p>
            </div>
          ))}
        </div>

        {makeDateBar("Filter Invoices by Date:")}
        <p style={{ fontSize:12, color:"#9ca3af", margin:"0 0 12px" }}>👆 Click any invoice row to view full details</p>

        {/* Invoice list */}
        {filtered.length === 0 && (
          <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:"3rem", textAlign:"center", color:"#9ca3af" }}>
            No invoices found. Click ➕ New Invoice to create one.
          </div>
        )}

        <div style={{ display:"grid", gap:8 }}>
          {filtered.map((inv, idx) => {
            const cust    = getCustomer(inv.customerId);
            const veh     = getVehicle(inv.vehicleId);
            const balance = inv.total - (inv.paid||0);
            const isOpen  = selectedInvoice === inv.id;

            // Status colours
            const statusMeta = {
              "Paid":    { bg:"#f0fdf4", border:"#86efac", left:"#16a34a" },
              "Partial": { bg:"#fff7ed", border:"#fed7aa", left:"#f59e0b" },
              "Unpaid":  { bg:"#fef2f2", border:"#fca5a5", left:"#dc2626" },
            }[inv.status] || { bg:"#fff", border:"#e5e7eb", left:"#9ca3af" };

            return (
              <div key={inv.id} style={{ background:"#fff", border:`1px solid ${isOpen?"#0f4c81":statusMeta.border}`, borderLeft:`4px solid ${statusMeta.left}`, borderRadius:12, overflow:"hidden", boxShadow:isOpen?"0 2px 12px rgba(15,76,129,0.10)":"none" }}>

                {/* ── Summary row — always visible ── */}
                <div onClick={()=>openInvoiceWindow(inv)}
                  style={{ padding:"13px 16px", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", gap:12, flexWrap:"wrap", background:isOpen?"#f9fafb":"#fff" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, flex:1, minWidth:200, flexWrap:"wrap" }}>
                    <span style={{ background:"#f3f4f6", color:"#9ca3af", borderRadius:20, padding:"1px 8px", fontSize:11, fontWeight:600 }}>{idx+1}</span>
                    <span style={{ fontWeight:800, fontSize:14, color:"#0f4c81" }}>{inv.id}</span>
                    <Badge s={inv.status}/>
                    <span style={{ fontSize:13, fontWeight:500, color:"#374151" }}>{cust?.name||"—"}</span>
                    <span style={{ fontSize:12, color:"#9ca3af" }}>·</span>
                    <span style={{ fontSize:12, color:"#6b7280" }}>{veh?.plateNo||"—"} {veh?.make?`(${veh.make} ${veh.model})`:""}</span>
                    <span style={{ fontSize:12, color:"#9ca3af" }}>· {inv.date}</span>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:14, flexShrink:0 }}>
                    <div style={{ textAlign:"right" }}>
                      <p style={{ margin:0, fontWeight:800, fontSize:16, color:"#0f4c81" }}>QAR {Number(inv.total).toFixed(2)}</p>
                      {inv.status!=="Paid" && <p style={{ margin:0, fontSize:11, color:"#dc2626", fontWeight:600 }}>Balance: QAR {balance.toFixed(2)}</p>}
                    </div>
                    <span style={{ fontSize:12, color:"#9ca3af" }}>{isOpen?"▲":"▼"}</span>
                  </div>
                </div>

                {/* ── Expanded detail panel ── */}
                {isOpen && (
                  <div style={{ borderTop:"1px solid #e5e7eb", padding:"16px" }}>

                    {/* Info cards */}
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:16 }}>
                      {/* Customer */}
                      <div style={{ background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px" }}>
                        <p style={{ margin:"0 0 5px", fontSize:11, color:"#6b7280", fontWeight:700, letterSpacing:0.4 }}>CUSTOMER</p>
                        <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:14 }}>{cust?.name||"—"}</p>
                        <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>📞 {cust?.phone||"—"}</p>
                      </div>
                      {/* Vehicle */}
                      <div style={{ background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px" }}>
                        <p style={{ margin:"0 0 5px", fontSize:11, color:"#6b7280", fontWeight:700, letterSpacing:0.4 }}>VEHICLE</p>
                        <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:14, color:"#0f4c81" }}>{veh?.plateNo||"—"}</p>
                        <p style={{ margin:0, fontSize:12 }}>{veh?`${veh.make} ${veh.model} ${veh.year}`:""}</p>
                      </div>
                      {/* Payment info */}
                      <div style={{ background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px" }}>
                        <p style={{ margin:"0 0 5px", fontSize:11, color:"#6b7280", fontWeight:700, letterSpacing:0.4 }}>PAYMENT</p>
                        <p style={{ margin:"0 0 2px", fontSize:12 }}>Date: <b>{inv.date||"—"}</b></p>
                        <p style={{ margin:"0 0 2px", fontSize:12 }}>Due: <b>{inv.dueDate||"—"}</b></p>
                        <p style={{ margin:0, fontSize:12 }}>Method: <b>{inv.paymentMethod||"—"}</b></p>
                      </div>
                    </div>

                    {/* Line items table */}
                    <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, overflow:"hidden", marginBottom:14 }}>
                      <div style={{ background:"#0f4c81", padding:"8px 14px" }}>
                        <span style={{ fontWeight:700, fontSize:12, color:"#fff", letterSpacing:0.4 }}>LINE ITEMS</span>
                      </div>
                      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                        <thead><tr style={{ background:"#f9fafb" }}>
                          {["#","Description","Qty","Rate (QAR)","Total (QAR)"].map(h=>(
                            <th key={h} style={{ padding:"8px 10px", textAlign:h==="Description"?"left":"right", fontWeight:600, color:"#374151", borderBottom:"1px solid #e5e7eb", fontSize:12 }}>{h}</th>
                          ))}
                        </tr></thead>
                        <tbody>
                          {(inv.items||[]).map((item,i)=>(
                            <tr key={i} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa" }}>
                              <td style={{ padding:"8px 10px", color:"#9ca3af", fontWeight:600, fontSize:11, textAlign:"right", width:32 }}>{i+1}</td>
                              <td style={{ padding:"8px 10px", fontWeight:500 }}>{item.desc}</td>
                              <td style={{ padding:"8px 10px", textAlign:"right" }}>{item.qty}</td>
                              <td style={{ padding:"8px 10px", textAlign:"right" }}>QAR {Number(item.rate||0).toFixed(2)}</td>
                              <td style={{ padding:"8px 10px", textAlign:"right", fontWeight:600 }}>QAR {Number(item.total||0).toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          {inv.loyaltyDiscount>0 && (
                            <tr style={{ background:"#fffbeb" }}>
                              <td colSpan={4} style={{ padding:"8px 10px", textAlign:"right", color:"#d97706", fontWeight:600 }}>🏆 Loyalty Discount</td>
                              <td style={{ padding:"8px 10px", textAlign:"right", color:"#d97706", fontWeight:600 }}>−QAR {Number(inv.loyaltyDiscount).toFixed(2)}</td>
                            </tr>
                          )}
                          <tr style={{ background:"#eff6ff" }}>
                            <td colSpan={4} style={{ padding:"9px 10px", textAlign:"right", fontWeight:700 }}>Total (No VAT)</td>
                            <td style={{ padding:"9px 10px", textAlign:"right", fontWeight:800, fontSize:15, color:"#0f4c81" }}>QAR {Number(inv.total).toFixed(2)}</td>
                          </tr>
                          <tr style={{ background:inv.status==="Paid"?"#f0fdf4":"#fff" }}>
                            <td colSpan={4} style={{ padding:"8px 10px", textAlign:"right", fontWeight:600 }}>Paid</td>
                            <td style={{ padding:"8px 10px", textAlign:"right", fontWeight:700, color:"#16a34a" }}>QAR {Number(inv.paid||0).toFixed(2)}</td>
                          </tr>
                          {inv.status!=="Paid" && (
                            <tr style={{ background:"#fef2f2" }}>
                              <td colSpan={4} style={{ padding:"8px 10px", textAlign:"right", fontWeight:700 }}>Balance Due</td>
                              <td style={{ padding:"8px 10px", textAlign:"right", fontWeight:800, color:"#dc2626", fontSize:15 }}>QAR {balance.toFixed(2)}</td>
                            </tr>
                          )}
                        </tfoot>
                      </table>
                    </div>

                    {/* Action buttons */}
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                      <button onClick={()=>{ setForm({...inv, items:inv.items.map(i=>({...i,_search:"",itemId:i.itemId||""}))}); setModal("invoice"); }}
                        style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                        ✏️ Edit Invoice
                      </button>
                      {inv.status!=="Paid" && (
                        <button onClick={()=>markPaid(inv)}
                          style={{ background:"#16a34a", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                          ✅ Mark Paid
                        </button>
                      )}
                      <button onClick={()=>printDoc(`Invoice ${inv.id}`,`<h1>INVOICE — ${inv.id}</h1><div class="co">Al Enjazat Technical Works · Qatar</div><div class="kv"><div class="kv-row"><span class="kv-label">Customer</span><span class="kv-val">${cust?.name||"—"}</span></div><div class="kv-row"><span class="kv-label">Phone</span><span class="kv-val">${cust?.phone||"—"}</span></div><div class="kv-row"><span class="kv-label">Vehicle</span><span class="kv-val">${veh?`${veh.make} ${veh.model} (${veh.plateNo})`:""}</span></div><div class="kv-row"><span class="kv-label">Date</span><span class="kv-val">${inv.date||"—"}</span></div><div class="kv-row"><span class="kv-label">Due Date</span><span class="kv-val">${inv.dueDate||"—"}</span></div><div class="kv-row"><span class="kv-label">Status</span><span class="kv-val">${inv.status}</span></div></div><h2>Items</h2><table><tr><th>#</th><th>Description</th><th>Qty</th><th>Rate</th><th>Total</th></tr>${(inv.items||[]).map((it,i)=>`<tr><td>${i+1}</td><td>${it.desc}</td><td>${it.qty}</td><td>QAR ${Number(it.rate||0).toFixed(2)}</td><td>QAR ${Number(it.total||0).toFixed(2)}</td></tr>`).join("")}</table>${inv.loyaltyDiscount>0?`<p>🏆 Loyalty Discount: −QAR ${Number(inv.loyaltyDiscount).toFixed(2)}</p>`:""}<h2 style="color:#0f4c81">Total: QAR ${Number(inv.total).toFixed(2)}</h2><p>Paid: QAR ${Number(inv.paid||0).toFixed(2)} · Balance: QAR ${balance.toFixed(2)}</p><p style="font-size:10px;color:#9ca3af">No VAT Applied</p>`)}
                        style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
                        🖨️ Print Invoice
                      </button>
                      <button onClick={()=>{ openWA(`Hello ${cust?.name||"Customer"} 👋\n\n🧾 *Invoice ${inv.id}*\nAmount: QAR ${Number(inv.total).toFixed(2)}\nStatus: ${inv.status}\nDue: ${inv.dueDate||"—"}\n\nThank you!\n_Al Enjazat Technical Works · Qatar_`, cust?.phone); }}
                        style={{ background:"#25D366", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                        📲 WhatsApp
                      </button>
                      <button onClick={()=>{ setData(d=>({...d,invoices:d.invoices.filter(x=>x.id!==inv.id)})); setSelectedInvoice(null); showNotif("Invoice deleted"); }}
                        style={{ background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };



  const renderSuppliers = () => {
    const [selSup, setSelSup] = [data._selSup||null, v => setData(d=>({...d,_selSup:v}))];
    return (
      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:"0 0 4px" }}>🏭 Suppliers</h2>
            <p style={{ margin:0, fontSize:13, color:"#6b7280" }}>{data.suppliers.length} registered suppliers</p>
          </div>
          <button onClick={()=>openModal("supplier",{})}
            style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
            ➕ Add Supplier
          </button>
        </div>

        {/* KPI strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:10, marginBottom:16 }}>
          {[
            ["🏭 Total Suppliers", data.suppliers.length, "#eff6ff","#0f4c81"],
            ["💰 Total Purchased", `QAR ${data.purchases.reduce((s,p)=>s+p.total,0).toFixed(2)}`, "#faf5ff","#7c3aed"],
            ["⏳ Unpaid Payables", `QAR ${data.purchases.filter(p=>p.status==="Unpaid").reduce((s,p)=>s+p.total,0).toFixed(2)}`, "#fef2f2","#dc2626"],
          ].map(([l,v,bg,col])=>(
            <div key={l} style={{ background:bg, border:"1px solid #e5e7eb", borderRadius:10, padding:"11px 14px" }}>
              <p style={{ margin:"0 0 3px", fontSize:11, color:"#6b7280" }}>{l}</p>
              <p style={{ margin:0, fontSize:16, fontWeight:700, color:col }}>{v}</p>
            </div>
          ))}
        </div>

        <p style={{ fontSize:12, color:"#9ca3af", margin:"0 0 12px" }}>👆 Click any supplier to view details and purchase history</p>

        <div style={{ display:"grid", gap:8 }}>
          {data.suppliers.map((sup, idx) => {
            const supPurchases = data.purchases.filter(p => p.supplier === sup.name || p.supplierId === sup.id);
            const totalSpend   = supPurchases.reduce((s,p)=>s+p.total,0);
            const unpaid       = supPurchases.filter(p=>p.status==="Unpaid").reduce((s,p)=>s+p.total,0);
            const isOpen       = selSup === sup.id;

            return (
              <div key={sup.id} style={{ background:"#fff", border:`1px solid ${isOpen?"#0f4c81":"#e5e7eb"}`, borderRadius:12, overflow:"hidden", boxShadow:isOpen?"0 2px 12px rgba(15,76,129,0.10)":"none" }}>

                {/* Summary row */}
                <div onClick={()=>setSelSup(isOpen?null:sup.id)}
                  style={{ padding:"13px 16px", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", gap:12, flexWrap:"wrap", background:isOpen?"#f0f6ff":"#fff" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12, flex:1 }}>
                    <div style={{ width:40, height:40, borderRadius:10, background:"#eff6ff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>🏭</div>
                    <div>
                      <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:14, color:"#111827" }}>{sup.name}</p>
                      <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>
                        {sup.contactPerson && `${sup.contactPerson} · `}{sup.phone} {sup.category && `· ${sup.category}`}
                      </p>
                    </div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:16, flexShrink:0 }}>
                    <div style={{ textAlign:"right" }}>
                      <p style={{ margin:0, fontSize:13, fontWeight:700, color:"#0f4c81" }}>QAR {totalSpend.toFixed(2)} total</p>
                      {unpaid>0 && <p style={{ margin:0, fontSize:11, fontWeight:600, color:"#dc2626" }}>QAR {unpaid.toFixed(2)} unpaid</p>}
                    </div>
                    <span style={{ background:"#f3f4f6", color:"#9ca3af", borderRadius:20, padding:"1px 8px", fontSize:11, fontWeight:600 }}>{idx+1}</span>
                    <span style={{ fontSize:12, color:"#9ca3af" }}>{isOpen?"▲":"▼"}</span>
                  </div>
                </div>

                {/* Expanded detail panel */}
                {isOpen && (
                  <div style={{ borderTop:"1px solid #e5e7eb", padding:"16px", background:"#f9fafb" }}>
                    {/* Info cards */}
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:14 }}>
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px" }}>
                        <p style={{ margin:"0 0 5px", fontSize:10, color:"#9ca3af", fontWeight:700, letterSpacing:0.5, textTransform:"uppercase" }}>Contact</p>
                        <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:13 }}>{sup.contactPerson||"—"}</p>
                        <p style={{ margin:"0 0 2px", fontSize:12, color:"#6b7280" }}>📞 {sup.phone||"—"}</p>
                        <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>✉️ {sup.email||"—"}</p>
                      </div>
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px" }}>
                        <p style={{ margin:"0 0 5px", fontSize:10, color:"#9ca3af", fontWeight:700, letterSpacing:0.5, textTransform:"uppercase" }}>Terms</p>
                        <p style={{ margin:"0 0 2px", fontSize:12 }}>Payment: <b>{sup.paymentTerms||"—"}</b></p>
                        <p style={{ margin:"0 0 2px", fontSize:12 }}>Credit Limit: <b>{sup.creditLimit>0?`QAR ${Number(sup.creditLimit).toLocaleString()}`:"None"}</b></p>
                        <p style={{ margin:0, fontSize:12 }}>Category: <b>{sup.category||"—"}</b></p>
                      </div>
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px" }}>
                        <p style={{ margin:"0 0 5px", fontSize:10, color:"#9ca3af", fontWeight:700, letterSpacing:0.5, textTransform:"uppercase" }}>Summary</p>
                        <p style={{ margin:"0 0 2px", fontSize:12 }}>Orders: <b>{supPurchases.length}</b></p>
                        <p style={{ margin:"0 0 2px", fontSize:12, color:"#0f4c81", fontWeight:600 }}>Total: QAR {totalSpend.toFixed(2)}</p>
                        {unpaid>0 && <p style={{ margin:0, fontSize:12, color:"#dc2626", fontWeight:700 }}>Unpaid: QAR {unpaid.toFixed(2)}</p>}
                        {sup.address && <p style={{ margin:"2px 0 0", fontSize:11, color:"#6b7280" }}>📍 {sup.address}</p>}
                      </div>
                    </div>

                    {/* Notes */}
                    {sup.notes && (
                      <div style={{ background:"#fef9c3", border:"1px solid #fde68a", borderRadius:8, padding:"8px 12px", marginBottom:12, fontSize:12, color:"#92400e" }}>
                        📝 {sup.notes}
                      </div>
                    )}

                    {/* Purchase history */}
                    <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:9, overflow:"hidden", marginBottom:12 }}>
                      <div style={{ background:"#0f4c81", padding:"8px 14px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                        <span style={{ fontWeight:700, fontSize:12, color:"#fff", letterSpacing:0.4 }}>PURCHASE HISTORY ({supPurchases.length})</span>
                        <span style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>Total: QAR {totalSpend.toFixed(2)}</span>
                      </div>
                      {supPurchases.length > 0 ? (
                        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                          <thead><tr style={{ background:"#f9fafb" }}>
                            {["#","Date","Item","Category","Qty","Unit Cost","Total","Status"].map(h=>(
                              <th key={h} style={{ padding:"7px 10px", textAlign:"left", fontWeight:700, color:"#374151", borderBottom:"1px solid #e5e7eb", fontSize:11 }}>{h}</th>
                            ))}
                          </tr></thead>
                          <tbody>
                            {supPurchases.map((p,i)=>(
                              <tr key={p.id} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa" }}>
                                <td style={{ padding:"7px 10px", color:"#9ca3af", fontWeight:600 }}>{i+1}</td>
                                <td style={{ padding:"7px 10px", color:"#6b7280" }}>{p.date}</td>
                                <td style={{ padding:"7px 10px", fontWeight:500 }}>{p.item}</td>
                                <td style={{ padding:"7px 10px" }}><span style={{ background:"#f3f4f6", padding:"1px 7px", borderRadius:20, fontSize:11 }}>{p.category}</span></td>
                                <td style={{ padding:"7px 10px" }}>{p.qty}</td>
                                <td style={{ padding:"7px 10px" }}>QAR {Number(p.unitCost||0).toFixed(2)}</td>
                                <td style={{ padding:"7px 10px", fontWeight:700, color:"#0f4c81" }}>QAR {Number(p.total||0).toFixed(2)}</td>
                                <td style={{ padding:"7px 10px" }}>
                                  <span style={{ background:p.status==="Paid"?"#dcfce7":"#fee2e2", color:p.status==="Paid"?"#166534":"#991b1b", padding:"2px 8px", borderRadius:20, fontSize:11, fontWeight:700 }}>
                                    {p.status||"Unpaid"}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot>
                            <tr style={{ background:"#f0f6ff", borderTop:"2px solid #0f4c81" }}>
                              <td colSpan={6} style={{ padding:"8px 10px", fontWeight:700, color:"#374151" }}>TOTAL ({supPurchases.length} orders)</td>
                              <td style={{ padding:"8px 10px", fontWeight:900, color:"#0f4c81", fontSize:14 }}>QAR {totalSpend.toFixed(2)}</td>
                              <td/>
                            </tr>
                          </tfoot>
                        </table>
                      ) : (
                        <p style={{ padding:"1.5rem", color:"#9ca3af", fontSize:12, margin:0, textAlign:"center" }}>No purchases from this supplier yet.</p>
                      )}
                    </div>

                    {/* Actions */}
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                      <button onClick={()=>openModal("supplier",{...sup})}
                        style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                        ✏️ Edit Supplier
                      </button>
                      <button onClick={()=>openModal("purchase",{supplierId:sup.id, supplier:sup.name})}
                        style={{ background:"#16a34a", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                        ➕ New Purchase
                      </button>
                      <button onClick={()=>{ if(supPurchases.length>0) return showNotif("Cannot delete — supplier has purchase history","error"); setData(d=>({...d,suppliers:d.suppliers.filter(x=>x.id!==sup.id)})); setSelSup(null); showNotif("Supplier deleted"); }}
                        style={{ background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {data.suppliers.length === 0 && (
            <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:"3rem", textAlign:"center", color:"#9ca3af" }}>
              No suppliers yet. Click ➕ Add Supplier to begin.
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderPurchases = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>Purchases (QAR {totalPurchases.toLocaleString()})</h2>
        <div style={{ display:"flex", gap:8 }}>
          <button onClick={()=>printDoc("Purchases",`<h1>Purchase List</h1><table><tr><th>ID</th><th>Date</th><th>Supplier</th><th>Item</th><th>Category</th><th>Qty</th><th>Unit Cost</th><th>Total</th></tr>${data.purchases.map(p=>`<tr><td>${p.id}</td><td>${p.date}</td><td>${p.supplier}</td><td>${p.item}</td><td>${p.category}</td><td>${p.qty}</td><td>QAR ${p.unitCost}</td><td>QAR ${Number(p.total).toFixed(2)}</td></tr>`).join("")}<tr><td colspan="7"><b>TOTAL</b></td><td><b>QAR ${data.purchases.reduce((s,p)=>s+p.total,0).toFixed(2)}</b></td></tr></table>`)}
            style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>🖨️ Print</button>
          <button onClick={() => openModal("purchase")} style={{ background: "#0f4c81", color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily:"inherit" }}>➕ Add Purchase</button>
        </div>
      </div>
      {makeDateBar("Filter Purchases by Date:")}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead><tr style={{ background: "#0f4c81" }}>{["#","Date","Supplier","Item","Category","Qty","Unit Cost","Total","Action"].map(h => <th key={h} style={{ padding: "9px 11px", textAlign: "left", fontWeight: 600, color: "#fff", borderBottom: "1px solid #1e3a5f", whiteSpace: "nowrap" }}>{h}</th>)}</tr></thead>
        <tbody>
          {data.purchases.filter(p=>gInRange(p.date)).map((p, i) => (
            <tr key={p.id} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
              <td style={{ padding: "9px 11px", color: "#9ca3af", fontWeight: 600, fontSize: 12 }}>{i + 1}</td>
              <td style={{ padding: "9px 11px", color: "#6b7280" }}>{p.date}</td>
              <td style={{ padding: "9px 11px", fontWeight: 500 }}>{p.supplier}</td>
              <td style={{ padding: "9px 11px" }}>{p.item}</td>
              <td style={{ padding: "9px 11px" }}><span style={{ background: "#f3f4f6", color: "#374151", padding: "2px 8px", borderRadius: 20, fontSize: 12 }}>{p.category}</span></td>
              <td style={{ padding: "9px 11px" }}>{p.qty}</td>
              <td style={{ padding: "9px 11px" }}>QAR {p.unitCost.toFixed(2)}</td>
              <td style={{ padding: "9px 11px", fontWeight: 600 }}>QAR {p.total.toFixed(2)}</td>
              <td style={{ padding: "9px 11px" }}><button onClick={() => openModal("purchase", p)} style={{ background: "none", border: "1px solid #d1d5db", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontSize: 12 }}>✏️ Edit</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderExpenses = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: 0 }}>Expenses (QAR {totalExpenses.toLocaleString()})</h2>
        <div style={{ display:"flex", gap:8 }}>
          <button onClick={()=>printDoc("Expenses",`<h1>Expense List</h1><table><tr><th>ID</th><th>Date</th><th>Category</th><th>Description</th><th>Amount</th><th>Paid By</th></tr>${data.expenses.map(e=>`<tr><td>${e.id}</td><td>${e.date}</td><td>${e.category}</td><td>${e.description}</td><td>QAR ${Number(e.amount).toFixed(2)}</td><td>${e.paidBy}</td></tr>`).join("")}<tr><td colspan="4"><b>TOTAL</b></td><td><b>QAR ${data.expenses.reduce((s,e)=>s+e.amount,0).toFixed(2)}</b></td><td></td></tr></table>`)}
            style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>🖨️ Print</button>
          <button onClick={() => openModal("expense")} style={{ background: "#0f4c81", color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily:"inherit" }}>➕ Add Expense</button>
        </div>
      </div>
      {makeDateBar("Filter Expenses by Date:")}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead><tr style={{ background: "#0f4c81" }}>{["#","Date","Category","Description","Amount","Paid By","Action"].map(h => <th key={h} style={{ padding: "9px 11px", textAlign: "left", fontWeight: 600, color: "#fff", borderBottom: "1px solid #1e3a5f" }}>{h}</th>)}</tr></thead>
        <tbody>
          {data.expenses.filter(e=>gInRange(e.date)).map((e, i) => (
            <tr key={e.id} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
              <td style={{ padding: "9px 11px", color: "#9ca3af", fontWeight: 600, fontSize: 12 }}>{i + 1}</td>
              <td style={{ padding: "9px 11px", color: "#6b7280" }}>{e.date}</td>
              <td style={{ padding: "9px 11px" }}><span style={{ background: "#fef9c3", color: "#854d0e", padding: "2px 8px", borderRadius: 20, fontSize: 12 }}>{e.category}</span></td>
              <td style={{ padding: "9px 11px", fontWeight: 500 }}>{e.description}</td>
              <td style={{ padding: "9px 11px", fontWeight: 600, color: "#dc2626" }}>QAR {e.amount.toLocaleString()}</td>
              <td style={{ padding: "9px 11px", color: "#6b7280" }}>{e.paidBy}</td>
              <td style={{ padding: "9px 11px" }}><button onClick={() => openModal("expense", e)} style={{ background: "none", border: "1px solid #d1d5db", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontSize: 12 }}>✏️ Edit</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderReports = () => {
    const today = new Date().toISOString().split("T")[0];
    const inRange = (date) => {
      if (!date) return true;
      if (reportFromDate && date < reportFromDate) return false;
      if (reportToDate   && date > reportToDate)   return false;
      return true;
    };
    const filtInv = data.invoices.filter(i => inRange(i.date));
    const filtPur = data.purchases.filter(p => inRange(p.date));

    const sInp = { padding: "6px 10px", border: "1px solid #d1d5db", borderRadius: 7, fontSize: 12, fontFamily: "inherit", outline: "none" };
    const thSt = (col) => ({ padding: "9px 11px", textAlign: "left", fontWeight: 600, color: "#fff", background: col, whiteSpace: "nowrap" });
    const tdSt = { padding: "8px 11px" };

    const RTABS = [
      { id: "sales",     label: "Sales Report",            icon: "📈", color: "#0f4c81", group: "Sales",   desc: "All invoices with payment details, totals and status" },
      { id: "purchase",  label: "Purchase Report",         icon: "🛒", color: "#7c3aed", group: "Sales",   desc: "All supplier purchases with category breakdown" },
      { id: "statement", label: "Statement of Accounts",   icon: "📋", color: "#0369a1", group: "Sales",   desc: "Per-customer balance — billed, paid, outstanding" },
      { id: "ageing",    label: "Ageing Bills",            icon: "⏰", color: "#dc2626", group: "Sales",   desc: "Overdue invoices bucketed by days outstanding" },
      { id: "pnl",       label: "Profit & Loss",           icon: "💰", color: "#16a34a", group: "Finance", desc: "Revenue, expenses and net profit for the period" },
      { id: "trial",     label: "Trial Balance",           icon: "⚖️", color: "#92400e", group: "Finance", desc: "Debit and credit summary across all accounts" },
      { id: "balance",   label: "Balance Sheet",           icon: "🏦", color: "#1e40af", group: "Finance", desc: "Assets, liabilities and owner equity snapshot" },
      { id: "customers", label: "Customers",               icon: "👥", color: "#059669", group: "CRM",     desc: "Customer list with vehicle info, filters and registration expiry" },
      { id: "vehhistory",label: "Vehicle Service History", icon: "🚗", color: "#0f4c81", group: "CRM",     desc: "Full service history per vehicle — jobs, quotations, invoices" },
    ];
    const GROUPS = [
      { id: "Sales",   label: "Sales & Receivables",   icon: "📊", color: "#0f4c81", bg: "#eff6ff" },
      { id: "Finance", label: "Financial Statements",  icon: "💹", color: "#16a34a", bg: "#f0fdf4" },
      { id: "CRM",     label: "CRM & Customers",       icon: "👥", color: "#059669", bg: "#ecfdf5" },
    ];

    // Plain JSX variable — NOT a component — avoids Rules of Hooks violation
    const dateRangeBar = (
      <div style={{ display: "flex", gap: 10, alignItems: "flex-end", flexWrap: "wrap", marginBottom: 16, background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 9, padding: "10px 14px" }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>📅 Date Range:</span>
        <div>
          <label style={{ display: "block", fontSize: 10, color: "#6b7280", marginBottom: 2 }}>From</label>
          <input type="date" value={reportFromDate} onChange={e => setReportFromDate(e.target.value)} style={sInp} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 10, color: "#6b7280", marginBottom: 2 }}>To</label>
          <input type="date" value={reportToDate} onChange={e => setReportToDate(e.target.value)} style={sInp} />
        </div>
        {(reportFromDate || reportToDate) && (
          <button onClick={() => { setReportFromDate(""); setReportToDate(""); }}
            style={{ ...sInp, background: "#fff5f5", border: "1px solid #fca5a5", color: "#dc2626", cursor: "pointer" }}>✕ Clear</button>
        )}
        <span style={{ fontSize: 11, color: "#6b7280", marginLeft: 4 }}>
          {reportFromDate || reportToDate
            ? `Showing ${filtInv.length} invoice${filtInv.length !== 1 ? "s" : ""} · ${filtPur.length} purchase${filtPur.length !== 1 ? "s" : ""}`
            : `All data — ${data.invoices.length} invoices · ${data.purchases.length} purchases`}
        </span>
      </div>
    );

    const renderSales = () => {
      const totalSales = filtInv.reduce((s, i) => s + i.total, 0);
      const totalPaid  = filtInv.reduce((s, i) => s + (i.paid || 0), 0);
      const totalOut   = filtInv.reduce((s, i) => s + (i.total - (i.paid || 0)), 0);
      return (
        <div>
          {dateRangeBar}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginBottom: 16 }}>
            {[["💰 Total Sales", `QAR ${totalSales.toFixed(2)}`, "#f0fdf4", "#166534"],
              ["✅ Received",    `QAR ${totalPaid.toFixed(2)}`,  "#eff6ff", "#0f4c81"],
              ["⏳ Outstanding", `QAR ${totalOut.toFixed(2)}`,   "#fef2f2", "#dc2626"],
              ["📄 Invoices",    filtInv.length,                  "#faf5ff", "#7c3aed"]
            ].map(([l,v,bg,col]) => (
              <div key={l} style={{ background: bg, border: "1px solid #e5e7eb", borderRadius: 10, padding: "12px 16px" }}>
                <p style={{ margin: "0 0 4px", fontSize: 12, color: "#6b7280" }}>{l}</p>
                <p style={{ margin: 0, fontSize: 17, fontWeight: 700, color: col }}>{v}</p>
              </div>
            ))}
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr>
                {["#","Invoice","Date","Customer","Vehicle","Items","Total (QAR)","Paid (QAR)","Balance (QAR)","Method","Status"].map(h => (
                  <th key={h} style={thSt("#0f4c81")}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtInv.map((inv, i) => {
                  const cust = data.customers.find(c => c.id === inv.customerId);
                  const veh  = data.vehicles.find(v => v.id === inv.vehicleId);
                  const bal  = inv.total - (inv.paid || 0);
                  return (
                    <tr key={inv.id} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                      <td style={{ ...tdSt, color: "#9ca3af", fontWeight: 600 }}>{i + 1}</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: "#0f4c81" }}>{inv.id}</td>
                      <td style={{ ...tdSt, color: "#6b7280" }}>{inv.date}</td>
                      <td style={{ ...tdSt, fontWeight: 500 }}>{cust?.name || "—"}</td>
                      <td style={tdSt}>{veh ? `${veh.make} ${veh.model} (${veh.plateNo})` : "—"}</td>
                      <td style={{ ...tdSt, maxWidth: 160, fontSize: 12 }}>{(inv.items||[]).map(x => x.desc).join(", ")}</td>
                      <td style={{ ...tdSt, fontWeight: 600 }}>{Number(inv.total).toFixed(2)}</td>
                      <td style={{ ...tdSt, color: "#16a34a", fontWeight: 600 }}>{Number(inv.paid||0).toFixed(2)}</td>
                      <td style={{ ...tdSt, color: bal > 0 ? "#dc2626" : "#16a34a", fontWeight: 600 }}>{bal.toFixed(2)}</td>
                      <td style={tdSt}>{inv.paymentMethod ? <Badge s={inv.paymentMethod} /> : "—"}</td>
                      <td style={tdSt}><Badge s={inv.status} /></td>
                    </tr>
                  );
                })}
                <tr style={{ background: "#e8f0fe", fontWeight: 700 }}>
                  <td colSpan={6} style={{ ...tdSt, textAlign: "right" }}>TOTALS — {filtInv.length} records</td>
                  <td style={{ ...tdSt, color: "#0f4c81" }}>{totalSales.toFixed(2)}</td>
                  <td style={{ ...tdSt, color: "#16a34a" }}>{totalPaid.toFixed(2)}</td>
                  <td style={{ ...tdSt, color: "#dc2626" }}>{totalOut.toFixed(2)}</td>
                  <td colSpan={2}></td>
                </tr>
              </tbody>
            </table>
          </div>
          {filtInv.length === 0 && <p style={{ textAlign: "center", color: "#9ca3af", padding: "2rem" }}>No invoices in selected date range.</p>}
        </div>
      );
    };

    const renderPurchase = () => {
      const totalPur   = filtPur.reduce((s, p) => s + p.total, 0);
      const byCategory = filtPur.reduce((a, p) => { a[p.category] = (a[p.category]||0) + p.total; return a; }, {});
      return (
        <div>
          {dateRangeBar}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginBottom: 16 }}>
            {[["🛒 Total Purchases", `QAR ${totalPur.toFixed(2)}`, "#fef2f2", "#dc2626"],
              ["📦 Orders", filtPur.length, "#fff7ed", "#c2410c"],
              ...Object.entries(byCategory).map(([cat, amt]) => [cat, `QAR ${Number(amt).toFixed(2)}`, "#f3f4f6", "#374151"])
            ].map(([l,v,bg,col]) => (
              <div key={l} style={{ background: bg, border: "1px solid #e5e7eb", borderRadius: 10, padding: "12px 16px" }}>
                <p style={{ margin: "0 0 4px", fontSize: 12, color: "#6b7280" }}>{l}</p>
                <p style={{ margin: 0, fontSize: 17, fontWeight: 700, color: col }}>{v}</p>
              </div>
            ))}
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr>
                {["#","ID","Date","Supplier","Item","Category","Qty","Unit Cost","Total (QAR)"].map(h => (
                  <th key={h} style={thSt("#7c3aed")}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtPur.map((p, i) => (
                  <tr key={p.id} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                    <td style={{ ...tdSt, color: "#9ca3af", fontWeight: 600 }}>{i + 1}</td>
                    <td style={{ ...tdSt, fontWeight: 700, color: "#7c3aed" }}>{p.id}</td>
                    <td style={{ ...tdSt, color: "#6b7280" }}>{p.date}</td>
                    <td style={{ ...tdSt, fontWeight: 500 }}>{p.supplier}</td>
                    <td style={tdSt}>{p.item}</td>
                    <td style={tdSt}><span style={{ background: "#f3f4f6", padding: "2px 8px", borderRadius: 20, fontSize: 11 }}>{p.category}</span></td>
                    <td style={{ ...tdSt, textAlign: "center" }}>{p.qty}</td>
                    <td style={tdSt}>{Number(p.unitCost).toFixed(2)}</td>
                    <td style={{ ...tdSt, fontWeight: 600 }}>{Number(p.total).toFixed(2)}</td>
                  </tr>
                ))}
                <tr style={{ background: "#f5f0ff", fontWeight: 700 }}>
                  <td colSpan={8} style={{ ...tdSt, textAlign: "right" }}>TOTAL — {filtPur.length} orders</td>
                  <td style={{ ...tdSt, color: "#7c3aed" }}>{totalPur.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {filtPur.length === 0 && <p style={{ textAlign: "center", color: "#9ca3af", padding: "2rem" }}>No purchases in selected date range.</p>}
        </div>
      );
    };

    const renderStatement = () => {
      const custSummary = data.customers.map(c => {
        const invs    = data.invoices.filter(i => i.customerId === c.id);
        const total   = invs.reduce((s, i) => s + i.total, 0);
        const paid    = invs.reduce((s, i) => s + (i.paid || 0), 0);
        const balance = total - paid;
        return { ...c, invCount: invs.length, total, paid, balance };
      }).filter(c => c.invCount > 0).sort((a, b) => b.total - a.total);

      const gTotal   = custSummary.reduce((s, c) => s + c.total, 0);
      const gPaid    = custSummary.reduce((s, c) => s + c.paid, 0);
      const gBalance = custSummary.reduce((s, c) => s + c.balance, 0);

      return (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginBottom: 16 }}>
            {[["📋 Total Billed",      `QAR ${gTotal.toFixed(2)}`,   "#eff6ff", "#0369a1"],
              ["✅ Total Received",    `QAR ${gPaid.toFixed(2)}`,    "#f0fdf4", "#166534"],
              ["⚠️ Outstanding",       `QAR ${gBalance.toFixed(2)}`, "#fef2f2", "#dc2626"],
              ["👥 Accounts",          custSummary.length,            "#faf5ff", "#7c3aed"]
            ].map(([l,v,bg,col]) => (
              <div key={l} style={{ background: bg, border: "1px solid #e5e7eb", borderRadius: 10, padding: "12px 16px" }}>
                <p style={{ margin: "0 0 4px", fontSize: 12, color: "#6b7280" }}>{l}</p>
                <p style={{ margin: 0, fontSize: 17, fontWeight: 700, color: col }}>{v}</p>
              </div>
            ))}
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr>
                {["#","Customer","Phone","Source","Invoices","Total Billed","Total Paid","Balance","Status"].map(h => (
                  <th key={h} style={thSt("#0369a1")}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {custSummary.map((c, i) => (
                  <tr key={c.id} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                    <td style={{ ...tdSt, color: "#9ca3af", fontWeight: 600 }}>{i + 1}</td>
                    <td style={{ ...tdSt, fontWeight: 600 }}>{c.name}</td>
                    <td style={{ ...tdSt, color: "#6b7280" }}>{c.phone}</td>
                    <td style={tdSt}><span style={{ background: c.referredBy === "BNI" ? "#dbeafe" : "#f3f4f6", color: c.referredBy === "BNI" ? "#1e40af" : "#374151", padding: "2px 8px", borderRadius: 20, fontSize: 11 }}>{c.referredBy || "Walk-in"}</span></td>
                    <td style={{ ...tdSt, textAlign: "center" }}>{c.invCount}</td>
                    <td style={{ ...tdSt, fontWeight: 600 }}>QAR {c.total.toFixed(2)}</td>
                    <td style={{ ...tdSt, color: "#16a34a", fontWeight: 600 }}>QAR {c.paid.toFixed(2)}</td>
                    <td style={{ ...tdSt, color: c.balance > 0 ? "#dc2626" : "#16a34a", fontWeight: 700 }}>QAR {c.balance.toFixed(2)}</td>
                    <td style={tdSt}>
                      {c.balance <= 0
                        ? <span style={{ background: "#dcfce7", color: "#166534", padding: "2px 9px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>✅ Cleared</span>
                        : <span style={{ background: "#fee2e2", color: "#991b1b", padding: "2px 9px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>⚠️ Outstanding</span>}
                    </td>
                  </tr>
                ))}
                <tr style={{ background: "#e0f0ff", fontWeight: 700 }}>
                  <td colSpan={5} style={{ ...tdSt, textAlign: "right" }}>GRAND TOTALS — {custSummary.length} accounts</td>
                  <td style={{ ...tdSt, color: "#0369a1" }}>QAR {gTotal.toFixed(2)}</td>
                  <td style={{ ...tdSt, color: "#16a34a" }}>QAR {gPaid.toFixed(2)}</td>
                  <td style={{ ...tdSt, color: "#dc2626" }}>QAR {gBalance.toFixed(2)}</td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
          {custSummary.length === 0 && <p style={{ textAlign: "center", color: "#9ca3af", padding: "2rem" }}>No invoice data found.</p>}
        </div>
      );
    };

    const renderAgeing = () => {
      const BUCKETS = ["Current","1–30 Days","31–60 Days","61–90 Days","90+ Days"];
      const bucketMeta = {
        "Current":    { color: "#166534", bg: "#f0fdf4", border: "#86efac" },
        "1–30 Days":  { color: "#92400e", bg: "#fef9c3", border: "#fde68a" },
        "31–60 Days": { color: "#c2410c", bg: "#fff7ed", border: "#fed7aa" },
        "61–90 Days": { color: "#991b1b", bg: "#fee2e2", border: "#fca5a5" },
        "90+ Days":   { color: "#7f1d1d", bg: "#fef2f2", border: "#f87171" },
      };
      const aged = data.invoices
        .filter(i => i.status !== "Paid" && i.dueDate)
        .map(inv => {
          const cust = data.customers.find(c => c.id === inv.customerId);
          const veh  = data.vehicles.find(v => v.id === inv.vehicleId);
          const daysOverdue = Math.floor((new Date(today) - new Date(inv.dueDate)) / 864e5);
          const bucket = daysOverdue <= 0 ? "Current" : daysOverdue <= 30 ? "1–30 Days" : daysOverdue <= 60 ? "31–60 Days" : daysOverdue <= 90 ? "61–90 Days" : "90+ Days";
          const m = bucketMeta[bucket];
          return { ...inv, cust, veh, daysOverdue, bucket, ...m, balance: inv.total - (inv.paid || 0) };
        })
        .sort((a, b) => b.daysOverdue - a.daysOverdue);

      return (
        <div>
          <p style={{ margin: "0 0 14px", fontSize: 13, color: "#6b7280" }}>All unpaid invoices with a due date, grouped by days overdue.</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
            {BUCKETS.map(b => {
              const items = aged.filter(i => i.bucket === b);
              const m = bucketMeta[b];
              return (
                <div key={b} style={{ background: m.bg, border: `1px solid ${m.border}`, borderRadius: 10, padding: "10px 16px", flex: "1 1 120px" }}>
                  <p style={{ margin: "0 0 2px", fontSize: 11, color: m.color, fontWeight: 700 }}>{b}</p>
                  <p style={{ margin: "0 0 2px", fontSize: 16, fontWeight: 800, color: m.color }}>QAR {items.reduce((s,i) => s + i.balance, 0).toFixed(2)}</p>
                  <p style={{ margin: 0, fontSize: 11, color: "#6b7280" }}>{items.length} invoice{items.length !== 1 ? "s" : ""}</p>
                </div>
              );
            })}
          </div>
          {aged.length === 0 ? (
            <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 12, padding: "2.5rem", textAlign: "center" }}>
              <p style={{ margin: 0, fontSize: 20 }}>✅</p>
              <p style={{ margin: "8px 0 0", fontSize: 15, color: "#166534", fontWeight: 600 }}>All invoices are paid — no outstanding bills!</p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead><tr>
                  {["#","Invoice","Date","Due Date","Customer","Vehicle","Total","Paid","Balance","Days Overdue","Bucket"].map(h => (
                    <th key={h} style={thSt("#dc2626")}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {aged.map((inv, i) => (
                    <tr key={inv.id} style={{ borderBottom: "1px solid #f3f4f6", background: inv.bg }}>
                      <td style={{ ...tdSt, color: "#9ca3af", fontWeight: 600 }}>{i + 1}</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: "#dc2626" }}>{inv.id}</td>
                      <td style={{ ...tdSt, color: "#6b7280" }}>{inv.date}</td>
                      <td style={{ ...tdSt, color: "#6b7280" }}>{inv.dueDate}</td>
                      <td style={{ ...tdSt, fontWeight: 500 }}>{inv.cust?.name || "—"}</td>
                      <td style={tdSt}>{inv.veh ? `${inv.veh.make} ${inv.veh.model} (${inv.veh.plateNo})` : "—"}</td>
                      <td style={{ ...tdSt, fontWeight: 600 }}>QAR {Number(inv.total).toFixed(2)}</td>
                      <td style={{ ...tdSt, color: "#16a34a" }}>QAR {Number(inv.paid||0).toFixed(2)}</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: inv.color }}>QAR {inv.balance.toFixed(2)}</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: inv.daysOverdue > 0 ? inv.color : "#16a34a" }}>
                        {inv.daysOverdue > 0 ? `${inv.daysOverdue} days` : "Not due yet"}
                      </td>
                      <td style={tdSt}>
                        <span style={{ background: inv.bg, color: inv.color, border: `1px solid ${inv.border}`, padding: "2px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                          {inv.bucket}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      );
    };

    // ── Profit & Loss ──────────────────────────────────────────
    const renderPnL = () => {
      const fI=filtInv, fE=data.expenses.filter(e=>inRange(e.date)), fP=filtPur;
      const tRev=fI.reduce((s,i)=>s+i.total,0), tPaid=fI.reduce((s,i)=>s+(i.paid||0),0), tOut=fI.reduce((s,i)=>s+(i.total-(i.paid||0)),0);
      const tPur=fP.reduce((s,p)=>s+p.total,0), tExp=fE.reduce((s,e)=>s+e.amount,0);
      const tSal=fE.filter(e=>e.category==="Salaries").reduce((s,e)=>s+e.amount,0);
      const tRent=fE.filter(e=>e.category==="Rent").reduce((s,e)=>s+e.amount,0);
      const tUtil=fE.filter(e=>e.category==="Utilities").reduce((s,e)=>s+e.amount,0);
      const gross=tPaid-tPur, net=tPaid-tPur-tExp;
      const byMethod=fI.reduce((a,i)=>{if(i.paid>0){const m=i.paymentMethod||"Unknown";a[m]=(a[m]||0)+i.paid;}return a;},{});
      const Row=({label,val,debit,bold,bg})=>(<div style={{display:"flex",justifyContent:"space-between",padding:"9px 16px",borderBottom:"1px solid #f3f4f6",background:bg||"#fff"}}><span style={{fontSize:13,fontWeight:bold?700:400}}>{label}</span><span style={{fontSize:13,fontWeight:600,color:debit&&val>0?"#dc2626":val<0?"#dc2626":"#16a34a"}}>QAR {Math.abs(val).toFixed(2)}</span></div>);
      return (
        <div>
          {dateRangeBar}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h3 style={{margin:0,fontSize:16,fontWeight:700,color:"#16a34a"}}>💰 Profit & Loss Statement</h3>
            <button onClick={()=>printDoc("P&L",`<h1>P&L Statement</h1><div class="kv"><div class="kv-row"><span class="kv-label">Revenue Billed</span><span class="kv-val">QAR ${tRev.toFixed(2)}</span></div><div class="kv-row"><span class="kv-label">Received</span><span class="kv-val">QAR ${tPaid.toFixed(2)}</span></div><div class="kv-row"><span class="kv-label">Purchases</span><span class="kv-val">QAR ${tPur.toFixed(2)}</span></div><div class="kv-row"><span class="kv-label">Gross Profit</span><span class="kv-val">QAR ${gross.toFixed(2)}</span></div><div class="kv-row"><span class="kv-label">Total Expenses</span><span class="kv-val">QAR ${tExp.toFixed(2)}</span></div><div class="kv-row"><span class="kv-label">NET PROFIT</span><span class="kv-val">QAR ${net.toFixed(2)}</span></div></div>`)}
              style={{background:"none",border:"1px solid #d1d5db",borderRadius:7,padding:"6px 14px",cursor:"pointer",fontSize:12,fontFamily:"inherit"}}>🖨️ Print</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:10,marginBottom:16}}>
            {[["Total Billed",`QAR ${tRev.toFixed(2)}`,"#eff6ff","#0f4c81"],["Received",`QAR ${tPaid.toFixed(2)}`,"#f0fdf4","#16a34a"],["Outstanding",`QAR ${tOut.toFixed(2)}`,"#fef2f2","#dc2626"],["Purchases",`QAR ${tPur.toFixed(2)}`,"#faf5ff","#7c3aed"],["Expenses",`QAR ${tExp.toFixed(2)}`,"#fff7ed","#c2410c"],["Net Profit",`QAR ${net.toFixed(2)}`,net>=0?"#f0fdf4":"#fef2f2",net>=0?"#16a34a":"#dc2626"]].map(([l,v,bg,col])=>(
              <div key={l} style={{background:bg,border:"1px solid #e5e7eb",borderRadius:10,padding:"12px 14px"}}>
                <p style={{margin:"0 0 4px",fontSize:11,color:"#6b7280"}}>{l}</p>
                <p style={{margin:0,fontSize:15,fontWeight:700,color:col}}>{v}</p>
              </div>
            ))}
          </div>
          <div style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,overflow:"hidden",marginBottom:14}}>
            <div style={{background:"#16a34a",padding:"8px 16px"}}><span style={{fontWeight:800,fontSize:12,color:"#fff",letterSpacing:0.5}}>INCOME</span></div>
            <Row label="Total Revenue (Billed)" val={tRev}/>
            <Row label="Amount Received" val={tPaid}/>
            <Row label="Outstanding (Receivables)" val={tOut} debit bold/>
            <div style={{background:"#0f4c81",padding:"8px 16px"}}><span style={{fontWeight:800,fontSize:12,color:"#fff",letterSpacing:0.5}}>COST OF SALES</span></div>
            <Row label="Total Purchases" val={tPur} debit/>
            <Row label="Gross Profit" val={gross} debit={gross<0} bold bg="#f9fafb"/>
            <div style={{background:"#7c3aed",padding:"8px 16px"}}><span style={{fontWeight:800,fontSize:12,color:"#fff",letterSpacing:0.5}}>EXPENSES</span></div>
            <Row label="Salaries" val={tSal} debit/>
            <Row label="Rent" val={tRent} debit/>
            <Row label="Utilities" val={tUtil} debit/>
            <Row label="Other Expenses" val={Math.max(0,tExp-tSal-tRent-tUtil)} debit/>
            <Row label="Total Expenses" val={tExp} debit bold bg="#f9fafb"/>
            <div style={{display:"flex",justifyContent:"space-between",padding:"16px",background:net>=0?"#f0fdf4":"#fef2f2",borderTop:`3px solid ${net>=0?"#16a34a":"#dc2626"}`}}>
              <span style={{fontSize:18,fontWeight:800,color:net>=0?"#166534":"#991b1b"}}>NET PROFIT</span>
              <span style={{fontSize:20,fontWeight:900,color:net>=0?"#166534":"#991b1b"}}>QAR {net.toFixed(2)}</span>
            </div>
          </div>
          <div style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:"14px 16px"}}>
            <h4 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:"#374151"}}>💳 Revenue by Payment Method</h4>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              {Object.entries(byMethod).map(([m,v])=>(<div key={m} style={{background:"#f9fafb",border:"1px solid #e5e7eb",borderRadius:9,padding:"10px 16px",textAlign:"center"}}><p style={{margin:"0 0 4px",fontSize:12,color:"#6b7280"}}>{m}</p><p style={{margin:0,fontSize:16,fontWeight:700,color:"#0f4c81"}}>QAR {v.toFixed(2)}</p></div>))}
              {!Object.keys(byMethod).length&&<p style={{color:"#9ca3af",fontSize:12}}>No payments in this period.</p>}
            </div>
          </div>
        </div>
      );
    };

    // ── Trial Balance ───────────────────────────────────────────
    const renderTrial = () => {
      const fI=filtInv, fE=data.expenses.filter(e=>inRange(e.date)), fP=filtPur;
      const tRev=fI.reduce((s,i)=>s+i.total,0), tPaid=fI.reduce((s,i)=>s+(i.paid||0),0), tOut=fI.reduce((s,i)=>s+(i.total-(i.paid||0)),0);
      const tPur=fP.reduce((s,p)=>s+p.total,0);
      const expByCat=fE.reduce((a,e)=>{a[e.category]=(a[e.category]||0)+e.amount;return a;},{});
      const invVal=data.inventory.reduce((s,i)=>s+(i.qty||0)*(i.unitCost||0),0);
      const suppPay=data.purchases.filter(p=>p.status==="Unpaid"&&inRange(p.date)).reduce((s,p)=>s+p.total,0);
      const rows=[
        {account:"Sales Revenue",type:"Credit",dr:0,cr:tRev},
        {account:"Cash Received",type:"Credit",dr:0,cr:tPaid},
        {account:"Accounts Receivable",type:"Debit",dr:tOut,cr:0},
        {account:"Supplier Payables",type:"Credit",dr:0,cr:suppPay},
        {account:"Cost of Purchases",type:"Debit",dr:tPur,cr:0},
        {account:"Inventory Value",type:"Debit",dr:invVal,cr:0},
        ...Object.entries(expByCat).map(([cat,amt])=>({account:`Expense — ${cat}`,type:"Debit",dr:amt,cr:0})),
      ];
      const totDr=rows.reduce((s,r)=>s+r.dr,0), totCr=rows.reduce((s,r)=>s+r.cr,0);
      const bal=Math.abs(totDr-totCr)<0.01;
      return (
        <div>
          {dateRangeBar}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h3 style={{margin:0,fontSize:16,fontWeight:700,color:"#92400e"}}>⚖️ Trial Balance</h3>
            <button onClick={()=>printDoc("Trial Balance",`<h1>Trial Balance</h1><table><tr><th>Account</th><th>Type</th><th>Debit (QAR)</th><th>Credit (QAR)</th></tr>${rows.map(r=>`<tr><td>${r.account}</td><td>${r.type}</td><td>${r.dr>0?r.dr.toFixed(2):"—"}</td><td>${r.cr>0?r.cr.toFixed(2):"—"}</td></tr>`).join("")}<tr><td colspan="2"><b>TOTALS</b></td><td><b>${totDr.toFixed(2)}</b></td><td><b>${totCr.toFixed(2)}</b></td></tr></table>`)}
              style={{background:"none",border:"1px solid #d1d5db",borderRadius:7,padding:"6px 14px",cursor:"pointer",fontSize:12,fontFamily:"inherit"}}>🖨️ Print</button>
          </div>
          <div style={{background:bal?"#f0fdf4":"#fef2f2",border:`1px solid ${bal?"#86efac":"#fca5a5"}`,borderRadius:9,padding:"9px 14px",marginBottom:14,fontSize:12,fontWeight:600,color:bal?"#166534":"#991b1b"}}>
            {bal?"✅ Balanced — Debits equal Credits":`⚠️ Unbalanced — DR: QAR ${totDr.toFixed(2)} · CR: QAR ${totCr.toFixed(2)}`}
          </div>
          <div style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,overflow:"hidden"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
              <thead><tr style={{background:"#92400e"}}>{["Account","Type","Debit (QAR)","Credit (QAR)"].map(h=><th key={h} style={{padding:"9px 14px",color:"#fff",fontWeight:600,textAlign:"left"}}>{h}</th>)}</tr></thead>
              <tbody>
                {rows.map((r,i)=>(<tr key={i} style={{borderBottom:"1px solid #f3f4f6",background:i%2===0?"#fff":"#fafafa"}}>
                  <td style={{padding:"9px 14px",fontWeight:500}}>{r.account}</td>
                  <td style={{padding:"9px 14px"}}><span style={{background:r.type==="Debit"?"#fee2e2":"#dcfce7",color:r.type==="Debit"?"#991b1b":"#166534",padding:"2px 9px",borderRadius:20,fontSize:11,fontWeight:600}}>{r.type}</span></td>
                  <td style={{padding:"9px 14px",fontWeight:600,color:r.dr>0?"#dc2626":"#9ca3af"}}>{r.dr>0?r.dr.toFixed(2):"—"}</td>
                  <td style={{padding:"9px 14px",fontWeight:600,color:r.cr>0?"#16a34a":"#9ca3af"}}>{r.cr>0?r.cr.toFixed(2):"—"}</td>
                </tr>))}
              </tbody>
              <tfoot><tr style={{background:bal?"#f0fdf4":"#fef2f2",borderTop:`2px solid ${bal?"#16a34a":"#dc2626"}`}}>
                <td colSpan={2} style={{padding:"10px 14px",fontWeight:800,fontSize:14}}>TOTALS</td>
                <td style={{padding:"10px 14px",fontWeight:800,fontSize:14,color:"#dc2626"}}>QAR {totDr.toFixed(2)}</td>
                <td style={{padding:"10px 14px",fontWeight:800,fontSize:14,color:"#16a34a"}}>QAR {totCr.toFixed(2)}</td>
              </tr></tfoot>
            </table>
          </div>
        </div>
      );
    };

    // ── Balance Sheet ───────────────────────────────────────────
    const renderBalSheet = () => {
      const fI=filtInv, fE=data.expenses.filter(e=>inRange(e.date)), fP=filtPur;
      const tOut=fI.reduce((s,i)=>s+(i.total-(i.paid||0)),0);
      const invVal=data.inventory.reduce((s,i)=>s+(i.qty||0)*(i.unitCost||0),0);
      const suppPay=data.purchases.filter(p=>p.status==="Unpaid"&&inRange(p.date)).reduce((s,p)=>s+p.total,0);
      const netPro=fI.reduce((s,i)=>s+(i.paid||0),0)-fP.reduce((s,p)=>s+p.total,0)-fE.reduce((s,e)=>s+e.amount,0);
      const tAssets=tOut+invVal, tLiab=suppPay, equity=tAssets-tLiab;
      const BSCard=({title,bg,items,total,lbl})=>(
        <div style={{background:"#fff",border:`2px solid ${bg}`,borderRadius:12,overflow:"hidden"}}>
          <div style={{background:bg,padding:"10px 16px"}}><span style={{fontWeight:800,fontSize:14,color:"#fff"}}>{title}</span></div>
          {items.map(([l,v,d])=>(<div key={l} style={{padding:"12px 16px",borderBottom:"1px solid #f3f4f6"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}><div><p style={{margin:"0 0 2px",fontWeight:600,fontSize:13}}>{l}</p>{d&&<p style={{margin:0,fontSize:11,color:"#6b7280"}}>{d}</p>}</div><span style={{fontWeight:700,fontSize:14,color:bg}}>QAR {v.toFixed(2)}</span></div></div>))}
          <div style={{display:"flex",justifyContent:"space-between",padding:"12px 16px",background:`${bg}18`,borderTop:`2px solid ${bg}`}}>
            <span style={{fontWeight:800,fontSize:15}}>{lbl}</span>
            <span style={{fontWeight:900,fontSize:16,color:bg}}>QAR {total.toFixed(2)}</span>
          </div>
        </div>
      );
      return (
        <div>
          {dateRangeBar}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h3 style={{margin:0,fontSize:16,fontWeight:700,color:"#1e40af"}}>🏦 Balance Sheet</h3>
            <button onClick={()=>printDoc("Balance Sheet",`<h1>Balance Sheet</h1><div class="kv"><div class="kv-row"><span class="kv-label">Accounts Receivable</span><span class="kv-val">QAR ${tOut.toFixed(2)}</span></div><div class="kv-row"><span class="kv-label">Inventory Value</span><span class="kv-val">QAR ${invVal.toFixed(2)}</span></div><div class="kv-row"><span class="kv-label">Total Assets</span><span class="kv-val">QAR ${tAssets.toFixed(2)}</span></div><div class="kv-row"><span class="kv-label">Supplier Payables</span><span class="kv-val">QAR ${suppPay.toFixed(2)}</span></div><div class="kv-row"><span class="kv-label">Owner Equity</span><span class="kv-val">QAR ${equity.toFixed(2)}</span></div></div>`)}
              style={{background:"none",border:"1px solid #d1d5db",borderRadius:7,padding:"6px 14px",cursor:"pointer",fontSize:12,fontFamily:"inherit"}}>🖨️ Print</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
            <BSCard title="🟢 ASSETS" bg="#16a34a" items={[["Accounts Receivable",tOut,"Unpaid invoice balances"],["Inventory Value",invVal,"Parts & materials in stock"]]} total={tAssets} lbl="Total Assets"/>
            <div style={{display:"grid",gap:14}}>
              <BSCard title="🔴 LIABILITIES" bg="#dc2626" items={[["Supplier Payables",suppPay,"Unpaid purchase orders"]]} total={tLiab} lbl="Total Liabilities"/>
              <BSCard title="🔵 OWNER\'S EQUITY" bg="#1e40af" items={[["Net Profit (Period)",netPro,"Revenue minus all costs"],["Working Capital",equity,"Assets minus liabilities"]]} total={equity} lbl="Total Equity"/>
            </div>
          </div>
          <div style={{background:equity>=0?"#f0fdf4":"#fef2f2",border:`2px solid ${equity>=0?"#16a34a":"#dc2626"}`,borderRadius:12,padding:"14px 20px",textAlign:"center"}}>
            <p style={{margin:"0 0 4px",fontSize:13,color:"#6b7280"}}>Balance Check: Assets = Liabilities + Equity</p>
            <p style={{margin:0,fontSize:17,fontWeight:800,color:equity>=0?"#166534":"#991b1b"}}>
              QAR {tAssets.toFixed(2)} = QAR {tLiab.toFixed(2)} + QAR {equity.toFixed(2)}&nbsp;
              {Math.abs(tAssets-(tLiab+equity))<0.01?"✅ Balanced":"⚠️ Unbalanced"}
            </p>
          </div>
        </div>
      );
    };

    // ── Vehicle Service History ───────────────────────────────────
    const renderVehHistory = () => {
      const [selVeh, setSelVeh] = [data._rVeh||"", v=>setData(d=>({...d,_rVeh:v}))];
      const [search, setSearch] = [data._rVehSearch||"", v=>setData(d=>({...d,_rVehSearch:v}))];

      const filteredVehs = data.vehicles.filter(v => {
        const cust = getCustomer(v.customerId);
        const q = search.toLowerCase();
        if (!q) return true;
        return [v.make, v.model, v.plateNo, v.year, cust?.name, v.color].some(f => String(f||"").toLowerCase().includes(q));
      });

      const selectedV = data.vehicles.find(v => v.id === selVeh);
      const selectedCust = selectedV ? getCustomer(selectedV.customerId) : null;

      // All history records for selected vehicle
      const vJobs  = selVeh ? data.jobs.filter(j => j.vehicleId === selVeh) : [];
      const vQuots = selVeh ? data.quotations.filter(q => q.vehicleId === selVeh) : [];
      const vInvs  = selVeh ? data.invoices.filter(i => i.vehicleId === selVeh) : [];

      const totalSpend = vInvs.reduce((s,i) => s+(i.paid||0), 0);
      const lastService = vJobs.filter(j=>j.status==="Completed").sort((a,b)=>b.startDate?.localeCompare(a.startDate))[0];

      return (
        <div>
          {dateRangeBar}

          {/* Search bar */}
          <div style={{ display:"flex", gap:10, marginBottom:14, alignItems:"center" }}>
            <div style={{ flex:1, position:"relative" }}>
              <input
                placeholder="Search by plate number, make, model, customer name…"
                value={search} onChange={e=>setSearch(e.target.value)}
                style={{ width:"100%", padding:"9px 12px 9px 36px", border:"1px solid #d1d5db", borderRadius:9, fontSize:13, fontFamily:"inherit", outline:"none" }}
              />
              <span style={{ position:"absolute", left:11, top:"50%", transform:"translateY(-50%)", fontSize:15, color:"#9ca3af" }}>🔍</span>
            </div>
            {selVeh && (
              <button onClick={()=>setSelVeh("")}
                style={{ background:"#f3f4f6", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit", color:"#374151" }}>
                ← All Vehicles
              </button>
            )}
          </div>

          {/* ── Vehicle list (no vehicle selected) ── */}
          {!selVeh && (
            <div>
              <p style={{ fontSize:12, color:"#9ca3af", margin:"0 0 10px" }}>
                👆 Click any vehicle to view its full service history
              </p>
              <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                  <thead><tr style={{ background:"#0f4c81" }}>
                    {["#","Plate No","Make & Model","Year","Owner","Jobs","Invoices","Total Spend","Last Service",""].map(h=>(
                      <th key={h} style={{ padding:"9px 12px", color:"#fff", fontWeight:600, textAlign:"left", whiteSpace:"nowrap" }}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {filteredVehs.map((v,i)=>{
                      const cust  = getCustomer(v.customerId);
                      const jCount = data.jobs.filter(j=>j.vehicleId===v.id).length;
                      const iCount = data.invoices.filter(inv=>inv.vehicleId===v.id).length;
                      const spend  = data.invoices.filter(inv=>inv.vehicleId===v.id).reduce((s,inv)=>s+(inv.paid||0),0);
                      const last   = data.jobs.filter(j=>j.vehicleId===v.id&&j.status==="Completed").sort((a,b)=>b.startDate?.localeCompare(a.startDate))[0];
                      return (
                        <tr key={v.id} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa", cursor:"pointer" }}
                          onClick={()=>setSelVeh(v.id)}
                          onMouseEnter={e=>e.currentTarget.style.background="#eff6ff"}
                          onMouseLeave={e=>e.currentTarget.style.background=i%2===0?"#fff":"#fafafa"}>
                          <td style={{ padding:"9px 12px", color:"#9ca3af", fontWeight:600 }}>{i+1}</td>
                          <td style={{ padding:"9px 12px", fontWeight:800, color:"#0f4c81" }}>{v.plateNo||"—"}</td>
                          <td style={{ padding:"9px 12px", fontWeight:600 }}>{v.make} {v.model}</td>
                          <td style={{ padding:"9px 12px", color:"#6b7280" }}>{v.year||"—"}</td>
                          <td style={{ padding:"9px 12px" }}>{cust?.name||"—"}</td>
                          <td style={{ padding:"9px 12px", textAlign:"center" }}>
                            <span style={{ background:"#eff6ff", color:"#0f4c81", borderRadius:20, padding:"2px 10px", fontWeight:700, fontSize:12 }}>{jCount}</span>
                          </td>
                          <td style={{ padding:"9px 12px", textAlign:"center" }}>
                            <span style={{ background:"#f0fdf4", color:"#16a34a", borderRadius:20, padding:"2px 10px", fontWeight:700, fontSize:12 }}>{iCount}</span>
                          </td>
                          <td style={{ padding:"9px 12px", fontWeight:700, color:"#0f4c81" }}>QAR {spend.toFixed(2)}</td>
                          <td style={{ padding:"9px 12px", color:"#6b7280", fontSize:12 }}>{last?.startDate||"—"}</td>
                          <td style={{ padding:"9px 12px" }}>
                            <span style={{ color:"#0f4c81", fontWeight:700, fontSize:16 }}>›</span>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredVehs.length===0 && (
                      <tr><td colSpan={10} style={{ padding:"2rem", textAlign:"center", color:"#9ca3af" }}>No vehicles found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── Vehicle detail history (vehicle selected) ── */}
          {selVeh && selectedV && (
            <div>
              {/* Vehicle header card */}
              <div style={{ background:"linear-gradient(135deg,#0f4c81,#1e40af)", borderRadius:12, padding:"18px 22px", marginBottom:16, color:"#fff" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
                  <div>
                    <h3 style={{ margin:"0 0 4px", fontSize:22, fontWeight:900 }}>{selectedV.plateNo||"No Plate"}</h3>
                    <p style={{ margin:"0 0 4px", fontSize:15, opacity:0.9 }}>{selectedV.make} {selectedV.model} {selectedV.year||""} {selectedV.color?`· ${selectedV.color}`:""}</p>
                    <p style={{ margin:0, fontSize:13, opacity:0.75 }}>👤 {selectedCust?.name||"—"} &nbsp;·&nbsp; 📞 {selectedCust?.phone||"—"}</p>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, textAlign:"center" }}>
                    {[["🔧 Jobs",vJobs.length],["🧾 Invoices",vInvs.length],["💰 Total Spent",`QAR ${totalSpend.toFixed(2)}`],["🗓️ Last Service",lastService?.startDate||"—"]].map(([l,v])=>(
                      <div key={l} style={{ background:"rgba(255,255,255,0.15)", borderRadius:8, padding:"8px 12px" }}>
                        <p style={{ margin:"0 0 2px", fontSize:10, opacity:0.8 }}>{l}</p>
                        <p style={{ margin:0, fontWeight:700, fontSize:13 }}>{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Job Cards ── */}
              <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden", marginBottom:14 }}>
                <div style={{ background:"#374151", padding:"10px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>📋 Job Cards ({vJobs.length})</span>
                </div>
                {vJobs.length > 0 ? (
                  <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                    <thead><tr style={{ background:"#f9fafb" }}>
                      {["#","Job ID","Type","Status","Priority","Assigned To","Start Date","Est. Cost","Actual Cost"].map(h=>(
                        <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontWeight:600, color:"#374151", borderBottom:"1px solid #e5e7eb", fontSize:12 }}>{h}</th>
                      ))}
                    </tr></thead>
                    <tbody>
                      {vJobs.map((j,i)=>(
                        <tr key={j.id} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa" }}>
                          <td style={{ padding:"8px 12px", color:"#9ca3af", fontWeight:600 }}>{i+1}</td>
                          <td style={{ padding:"8px 12px", fontWeight:700, color:"#0f4c81" }}>{j.id}</td>
                          <td style={{ padding:"8px 12px" }}>{j.jobType}</td>
                          <td style={{ padding:"8px 12px" }}><Badge s={j.status}/></td>
                          <td style={{ padding:"8px 12px", color:"#6b7280" }}>{j.priority}</td>
                          <td style={{ padding:"8px 12px" }}>{j.assignedTo||"—"}</td>
                          <td style={{ padding:"8px 12px", color:"#6b7280" }}>{j.startDate||"—"}</td>
                          <td style={{ padding:"8px 12px" }}>{j.estimatedCost?`QAR ${j.estimatedCost}`:"—"}</td>
                          <td style={{ padding:"8px 12px", fontWeight:600, color:"#16a34a" }}>{j.actualCost?`QAR ${j.actualCost}`:"—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p style={{ padding:"1.5rem", color:"#9ca3af", fontSize:12, margin:0, textAlign:"center" }}>No job cards for this vehicle.</p>
                )}
              </div>

              {/* ── Quotations ── */}
              <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden", marginBottom:14 }}>
                <div style={{ background:"#7c3aed", padding:"10px 16px" }}>
                  <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>📄 Quotations ({vQuots.length})</span>
                </div>
                {vQuots.length > 0 ? (
                  <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                    <thead><tr style={{ background:"#f9fafb" }}>
                      {["#","Quote ID","Date","Status","Items","Total","Invoice"].map(h=>(
                        <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontWeight:600, color:"#374151", borderBottom:"1px solid #e5e7eb", fontSize:12 }}>{h}</th>
                      ))}
                    </tr></thead>
                    <tbody>
                      {vQuots.map((q,i)=>{
                        const linked = data.invoices.find(inv=>inv.quotationId===q.id);
                        return (
                          <tr key={q.id} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa" }}>
                            <td style={{ padding:"8px 12px", color:"#9ca3af", fontWeight:600 }}>{i+1}</td>
                            <td style={{ padding:"8px 12px", fontWeight:700, color:"#7c3aed" }}>{q.id}</td>
                            <td style={{ padding:"8px 12px", color:"#6b7280" }}>{q.date}</td>
                            <td style={{ padding:"8px 12px" }}><Badge s={q.status}/></td>
                            <td style={{ padding:"8px 12px", color:"#6b7280" }}>{(q.items||[]).filter(it=>it.desc).length} items</td>
                            <td style={{ padding:"8px 12px", fontWeight:700, color:"#0f4c81" }}>QAR {Number(q.total).toFixed(2)}</td>
                            <td style={{ padding:"8px 12px" }}>
                              {linked
                                ? <span style={{ background:"#f0fdf4", border:"1px solid #86efac", color:"#166534", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700 }}>🧾 {linked.id}</span>
                                : <span style={{ color:"#9ca3af", fontSize:11 }}>—</span>
                              }
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <p style={{ padding:"1.5rem", color:"#9ca3af", fontSize:12, margin:0, textAlign:"center" }}>No quotations for this vehicle.</p>
                )}
              </div>

              {/* ── Invoices ── */}
              <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden" }}>
                <div style={{ background:"#0f4c81", padding:"10px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>🧾 Invoices ({vInvs.length})</span>
                  <span style={{ fontSize:11, color:"rgba(255,255,255,0.75)" }}>Total Collected: QAR {totalSpend.toFixed(2)}</span>
                </div>
                {vInvs.length > 0 ? (
                  <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                    <thead><tr style={{ background:"#f9fafb" }}>
                      {["#","Invoice ID","Date","Items","Total","Paid","Balance","Status"].map(h=>(
                        <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontWeight:600, color:"#374151", borderBottom:"1px solid #e5e7eb", fontSize:12 }}>{h}</th>
                      ))}
                    </tr></thead>
                    <tbody>
                      {vInvs.map((inv,i)=>{
                        const bal = inv.total-(inv.paid||0);
                        return (
                          <tr key={inv.id} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa", cursor:"pointer" }}
                            onClick={()=>openInvoiceWindow(inv)}>
                            <td style={{ padding:"8px 12px", color:"#9ca3af", fontWeight:600 }}>{i+1}</td>
                            <td style={{ padding:"8px 12px", fontWeight:700, color:"#0f4c81" }}>{inv.id}</td>
                            <td style={{ padding:"8px 12px", color:"#6b7280" }}>{inv.date}</td>
                            <td style={{ padding:"8px 12px", color:"#6b7280" }}>{(inv.items||[]).filter(it=>it.desc).length} items</td>
                            <td style={{ padding:"8px 12px", fontWeight:700 }}>QAR {Number(inv.total).toFixed(2)}</td>
                            <td style={{ padding:"8px 12px", fontWeight:600, color:"#16a34a" }}>QAR {Number(inv.paid||0).toFixed(2)}</td>
                            <td style={{ padding:"8px 12px", fontWeight:600, color:bal>0?"#dc2626":"#16a34a" }}>{bal>0?`QAR ${bal.toFixed(2)}`:"—"}</td>
                            <td style={{ padding:"8px 12px" }}><Badge s={inv.status}/></td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot>
                      <tr style={{ background:"#f0f6ff", borderTop:"2px solid #0f4c81" }}>
                        <td colSpan={4} style={{ padding:"9px 12px", fontWeight:700 }}>TOTALS ({vInvs.length} invoices)</td>
                        <td style={{ padding:"9px 12px", fontWeight:800, color:"#0f4c81" }}>QAR {vInvs.reduce((s,i)=>s+i.total,0).toFixed(2)}</td>
                        <td style={{ padding:"9px 12px", fontWeight:800, color:"#16a34a" }}>QAR {totalSpend.toFixed(2)}</td>
                        <td style={{ padding:"9px 12px", fontWeight:800, color:"#dc2626" }}>QAR {vInvs.reduce((s,i)=>s+(i.total-(i.paid||0)),0).toFixed(2)}</td>
                        <td/>
                      </tr>
                    </tfoot>
                  </table>
                ) : (
                  <p style={{ padding:"1.5rem", color:"#9ca3af", fontSize:12, margin:0, textAlign:"center" }}>No invoices for this vehicle.</p>
                )}
              </div>
            </div>
          )}
        </div>
      );
    };

    // ── Customers Tab (inside Reports) ───────────────────────────
    const renderCustomersTab = () => {
      const todayC = new Date().toISOString().split("T")[0];
      const thC = (col) => ({ padding:"9px 11px", textAlign:"left", fontWeight:600, color:"#fff", background:col, whiteSpace:"nowrap" });
      const tdC = { padding:"8px 11px" };
      const sInpC = { padding:"6px 10px", border:"1px solid #d1d5db", borderRadius:7, fontSize:12, fontFamily:"inherit", outline:"none" };
      const subView = custTab || "list";

      const enriched = data.customers.map((c,idx) => {
        const vehs = data.vehicles.filter(v => v.customerId === c.id);
        return { ...c, _sn:idx+1,
          _brands:[...new Set(vehs.map(v=>v.make))].join(", "),
          _models:[...new Set(vehs.map(v=>v.model))].join(", "),
          _years:[...new Set(vehs.map(v=>v.year))].join(", "),
          _expiry:vehs.map(v=>v.registrationExpiry).filter(Boolean).sort()[0]||"",
          _vehCount:vehs.length };
      });
      const filtered = enriched.filter(c => {
        const q = searchTerm.toLowerCase();
        return (!q || [c.name,c.phone,c.email,c.id].some(f=>String(f||"").toLowerCase().includes(q)))
          && (!custFilterBrand  || c._brands.toLowerCase().includes(custFilterBrand.toLowerCase()))
          && (!custFilterModel  || c._models.toLowerCase().includes(custFilterModel.toLowerCase()))
          && (!custFilterYear   || c._years.includes(custFilterYear))
          && (!custFilterExpiry || (c._expiry && c._expiry <= custFilterExpiry));
      });
      const hasFilter = custFilterBrand||custFilterModel||custFilterYear||custFilterExpiry;

      return (
        <div>
          {/* Sub-tab switcher + action buttons */}
          <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap", alignItems:"center" }}>
            {[["list","👥 Customer List","#16a34a"],["vehicles","🚗 Vehicles","#0f4c81"]].map(([id,label,col]) => (
              <button key={id} onClick={()=>{ setCustTab(id); setSelectedCustomer(null); }}
                style={{ padding:"9px 20px", border:`2px solid ${subView===id?col:"#e5e7eb"}`, borderRadius:9, cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:subView===id?700:400, background:subView===id?col+"18":"#fff", color:subView===id?col:"#6b7280", transition:"all 0.15s" }}>
                {label}
              </button>
            ))}
            <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
              <button onClick={()=>openModal("customer")}
                style={{ background:"#16a34a", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                ➕ Add Customer
              </button>
              <button onClick={()=>openModal("vehicle")}
                style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                ➕ Register Vehicle
              </button>
            </div>
          </div>

          {/* Filters */}
          <div style={{ background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:10, padding:"12px 14px", marginBottom:14 }}>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap", alignItems:"flex-end" }}>
              <div style={{ flex:"1 1 160px" }}>
                <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>🔍 Search</label>
                <input placeholder="Name, phone, ID…" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} style={{ ...sInpC, width:"100%" }}/>
              </div>
              {[["🚗 Brand",custFilterBrand,setCustFilterBrand,"Toyota",105],
                ["Model",custFilterModel,setCustFilterModel,"Patrol",105],
                ["Year",custFilterYear,setCustFilterYear,"2022",65]
              ].map(([lbl,val,set,ph,w])=>(
                <div key={lbl}>
                  <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>{lbl}</label>
                  <input placeholder={ph} value={val} onChange={e=>set(e.target.value)} style={{ ...sInpC, width:w }}/>
                </div>
              ))}
              <div>
                <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>📅 Expiry Before</label>
                <input type="date" value={custFilterExpiry} onChange={e=>setCustFilterExpiry(e.target.value)} style={{ ...sInpC, width:145 }}/>
              </div>
              {(hasFilter||searchTerm) && (
                <button onClick={()=>{setSearchTerm("");setCustFilterBrand("");setCustFilterModel("");setCustFilterYear("");setCustFilterExpiry("");}}
                  style={{ ...sInpC, background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", cursor:"pointer", fontWeight:600, alignSelf:"flex-end" }}>
                  ✕ Clear
                </button>
              )}
            </div>
            {hasFilter && <p style={{ margin:"8px 0 0", fontSize:12, color:"#6b7280" }}>Showing {filtered.length} of {data.customers.length} customers</p>}
          </div>

          {/* ── Customer List ── */}
          {subView==="list" && (
            <div>
              {/* ── Customer Profile Panel (shown on name click) ── */}
              {selectedCustomer && (() => {
                const c = selectedCustomer;
                const cVehs  = data.vehicles.filter(v => v.customerId === c.id);
                const cJobs  = data.jobs.filter(j => j.customerId === c.id);
                const cInvs  = data.invoices.filter(i => i.customerId === c.id);
                const cQuots = data.quotations.filter(q => q.customerId === c.id);
                const totalBilled  = cInvs.reduce((s,i) => s + i.total, 0);
                const totalPaid    = cInvs.reduce((s,i) => s + (i.paid||0), 0);
                const totalBalance = totalBilled - totalPaid;
                const paidInvs     = cInvs.filter(i => i.status === "Paid");
                const loyaltySpend = paidInvs.reduce((s,i) => s + i.total, 0);
                const loyaltyEarned= settings.loyaltyEnabled ? parseFloat((loyaltySpend * (settings.loyaltyDiscountPct/100)).toFixed(2)) : 0;
                const loyaltyAvail = parseFloat(Math.max(0, loyaltyEarned - (c.loyaltyRedeemed||0)).toFixed(2));
                const tier = loyaltySpend>=settings.loyaltyTierGold?"Gold 🥇":loyaltySpend>=settings.loyaltyTierSilver?"Silver 🥈":loyaltySpend>=settings.loyaltyTierBronze?"Bronze 🥉":"New 🆕";
                const tierColor = {"Gold 🥇":"#f59e0b","Silver 🥈":"#9ca3af","Bronze 🥉":"#b45309","New 🆕":"#3b82f6"}[tier];
                const todayP = new Date().toISOString().split("T")[0];

                return (
                  <div style={{ background:"#fff", border:"2px solid #0f4c81", borderRadius:14, marginBottom:20, overflow:"hidden" }}>
                    {/* Profile Header */}
                    <div style={{ background:"linear-gradient(135deg,#0f4c81,#1e40af)", padding:"18px 22px", display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                        <div style={{ width:52, height:52, borderRadius:"50%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, fontWeight:800, color:"#fff", flexShrink:0 }}>
                          {c.name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
                            <h3 style={{ margin:0, fontSize:18, fontWeight:800, color:"#fff" }}>{c.name}</h3>
                            <span style={{ background:tierColor+"33", color:"#fff", border:"1px solid rgba(255,255,255,0.3)", borderRadius:20, padding:"2px 10px", fontSize:12, fontWeight:700 }}>{tier}</span>
                          </div>
                          <p style={{ margin:0, fontSize:13, color:"rgba(255,255,255,0.8)" }}>📞 {c.phone} {c.email && `· ✉️ ${c.email}`}</p>
                          <p style={{ margin:"2px 0 0", fontSize:12, color:"rgba(255,255,255,0.65)" }}>
                            ID: {c.id} · Source: {c.referredBy||"Walk-in"} · Since: {c.createdAt||"—"}
                          </p>
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                        <button onClick={()=>openModal("customer",c)}
                          style={{ background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.3)", color:"#fff", borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                          ✏️ Edit
                        </button>
                        <button onClick={()=>setSelectedCustomer(null)}
                          style={{ background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.25)", color:"rgba(255,255,255,0.8)", borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
                          ✕ Close
                        </button>
                      </div>
                    </div>

                    {/* KPI Row */}
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))", gap:0, borderBottom:"1px solid #e5e7eb" }}>
                      {[
                        ["🚗 Vehicles",   cVehs.length,               "#eff6ff","#0f4c81"],
                        ["📋 Jobs",        cJobs.length,               "#faf5ff","#7c3aed"],
                        ["🧾 Invoices",    cInvs.length,               "#f0fdf4","#16a34a"],
                        ["💰 Billed",      `QAR ${totalBilled.toFixed(2)}`,  "#f0fdf4","#16a34a"],
                        ["✅ Paid",         `QAR ${totalPaid.toFixed(2)}`,    "#f0fdf4","#166534"],
                        ["⏳ Balance",      `QAR ${totalBalance.toFixed(2)}`, totalBalance>0?"#fef2f2":"#f0fdf4", totalBalance>0?"#dc2626":"#16a34a"],
                        ["🏆 Loyalty",     `QAR ${loyaltyAvail.toFixed(2)}`,  "#fef9c3","#92400e"],
                      ].map(([label,value,bg,col])=>(
                        <div key={label} style={{ background:bg, padding:"12px 16px", borderRight:"1px solid #e5e7eb", textAlign:"center" }}>
                          <p style={{ margin:"0 0 3px", fontSize:11, color:"#6b7280", fontWeight:600 }}>{label}</p>
                          <p style={{ margin:0, fontSize:15, fontWeight:700, color:col }}>{value}</p>
                        </div>
                      ))}
                    </div>

                    <div style={{ padding:"16px 22px" }}>
                      {/* Vehicles */}
                      <div style={{ marginBottom:18 }}>
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                          <h4 style={{ margin:0, fontSize:13, fontWeight:700, color:"#374151" }}>🚗 Registered Vehicles</h4>
                          <button onClick={()=>openModal("vehicle",{customerId:c.id,_custMode:"existing"})}
                            style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:7, padding:"5px 12px", cursor:"pointer", fontSize:11, fontWeight:600, fontFamily:"inherit" }}>
                            ➕ Add Vehicle
                          </button>
                        </div>
                        {cVehs.length===0
                          ? <p style={{ color:"#9ca3af", fontSize:12, margin:0 }}>No vehicles registered yet.</p>
                          : <div style={{ display:"grid", gap:8 }}>
                              {cVehs.map(v => {
                                const ea = v.registrationExpiry && v.registrationExpiry < todayP;
                                const ew = v.registrationExpiry && v.registrationExpiry >= todayP && v.registrationExpiry <= new Date(Date.now()+30*864e5).toISOString().split("T")[0];
                                return (
                                  <div key={v.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:9, padding:"10px 14px" }}>
                                    <div>
                                      <span style={{ fontWeight:700, fontSize:14, color:"#0f4c81" }}>{v.plateNo}</span>
                                      <span style={{ marginLeft:10, fontSize:13, color:"#374151" }}>{v.make} {v.model} {v.year}</span>
                                      {v.registrationExpiry && <span style={{ marginLeft:10, background:ea?"#fee2e2":ew?"#fef9c3":"#f0fdf4", color:ea?"#991b1b":ew?"#854d0e":"#166534", padding:"2px 8px", borderRadius:6, fontSize:11, fontWeight:600 }}>{ea?"⚠️ ":ew?"⏳ ":"✅ "}{v.registrationExpiry}</span>}
                                    </div>
                                    <button onClick={()=>{ setActiveTab("jobs"); openModal("job",{vehicleId:v.id,customerId:c.id,status:"Pending",priority:"Normal",startDate:todayP}); }}
                                      style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:7, padding:"5px 12px", cursor:"pointer", fontSize:11, fontWeight:600, fontFamily:"inherit" }}>
                                      📋 New Job Card
                                    </button>
                                  </div>
                                );
                              })}
                            </div>}
                      </div>

                      {/* Jobs */}
                      {cJobs.length>0 && (
                        <div style={{ marginBottom:18 }}>
                          <h4 style={{ margin:"0 0 10px", fontSize:13, fontWeight:700, color:"#374151" }}>📋 Job History</h4>
                          <div style={{ overflowX:"auto" }}>
                            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                              <thead><tr style={{ background:"#f3f4f6" }}>
                                {["ID","Type","Status","Priority","Assigned","Start Date","Cost"].map(h=><th key={h} style={{ padding:"7px 10px", textAlign:"left", fontWeight:600, color:"#374151", borderBottom:"1px solid #e5e7eb" }}>{h}</th>)}
                              </tr></thead>
                              <tbody>
                                {cJobs.map(j=>(
                                  <tr key={j.id} style={{ borderBottom:"1px solid #f3f4f6" }}>
                                    <td style={{ padding:"7px 10px", fontWeight:600, color:"#0f4c81" }}>{j.id}</td>
                                    <td style={{ padding:"7px 10px" }}>{j.jobType}</td>
                                    <td style={{ padding:"7px 10px" }}><Badge s={j.status}/></td>
                                    <td style={{ padding:"7px 10px" }}><span style={{ background:j.priority==="Urgent"?"#fee2e2":j.priority==="High"?"#fff7ed":"#f3f4f6", color:j.priority==="Urgent"?"#dc2626":j.priority==="High"?"#c2410c":"#374151", padding:"1px 7px", borderRadius:20, fontSize:11 }}>{j.priority}</span></td>
                                    <td style={{ padding:"7px 10px", color:"#6b7280" }}>{j.assignedTo||"—"}</td>
                                    <td style={{ padding:"7px 10px", color:"#6b7280" }}>{j.startDate}</td>
                                    <td style={{ padding:"7px 10px", fontWeight:600 }}>QAR {(j.actualCost||j.estimatedCost||0).toLocaleString()}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* Invoices */}
                      {cInvs.length>0 && (
                        <div style={{ marginBottom:18 }}>
                          <h4 style={{ margin:"0 0 10px", fontSize:13, fontWeight:700, color:"#374151" }}>🧾 Invoice History</h4>
                          <div style={{ overflowX:"auto" }}>
                            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                              <thead><tr style={{ background:"#f3f4f6" }}>
                                {["Invoice","Date","Vehicle","Total","Paid","Balance","Status"].map(h=><th key={h} style={{ padding:"7px 10px", textAlign:"left", fontWeight:600, color:"#374151", borderBottom:"1px solid #e5e7eb" }}>{h}</th>)}
                              </tr></thead>
                              <tbody>
                                {cInvs.map(inv=>{
                                  const v = data.vehicles.find(x=>x.id===inv.vehicleId);
                                  const bal = inv.total-(inv.paid||0);
                                  return(
                                    <tr key={inv.id} style={{ borderBottom:"1px solid #f3f4f6" }}>
                                      <td style={{ padding:"7px 10px", fontWeight:700, color:"#0f4c81" }}>{inv.id}</td>
                                      <td style={{ padding:"7px 10px", color:"#6b7280" }}>{inv.date}</td>
                                      <td style={{ padding:"7px 10px" }}>{v?`${v.make} ${v.model} (${v.plateNo})`:"—"}</td>
                                      <td style={{ padding:"7px 10px", fontWeight:600 }}>QAR {Number(inv.total).toFixed(2)}</td>
                                      <td style={{ padding:"7px 10px", color:"#16a34a", fontWeight:600 }}>QAR {Number(inv.paid||0).toFixed(2)}</td>
                                      <td style={{ padding:"7px 10px", color:bal>0?"#dc2626":"#16a34a", fontWeight:600 }}>QAR {bal.toFixed(2)}</td>
                                      <td style={{ padding:"7px 10px" }}><Badge s={inv.status}/></td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* Loyalty summary */}
                      <div style={{ background:"linear-gradient(135deg,#fef9c3,#fef3c7)", border:"1px solid #f59e0b", borderRadius:10, padding:"12px 16px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
                        <div>
                          <p style={{ margin:"0 0 2px", fontSize:13, fontWeight:700, color:"#92400e" }}>🏆 Loyalty Status — {tier}</p>
                          <p style={{ margin:0, fontSize:12, color:"#92400e" }}>Total spend: QAR {loyaltySpend.toFixed(2)} · Earned: QAR {loyaltyEarned.toFixed(2)} · Redeemed: QAR {(c.loyaltyRedeemed||0).toFixed(2)} · <b>Available: QAR {loyaltyAvail.toFixed(2)}</b></p>
                        </div>
                        {loyaltyAvail>0 && (
                          <button onClick={()=>{ setForm({items:[{desc:"",qty:1,rate:"",total:0}],loyaltyDiscount:loyaltyAvail,customerId:c.id}); setModal("invoice"); }}
                            style={{ background:"#f59e0b", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>
                            🧾 Invoice with 10% Discount
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* ── Customer Table — names are clickable ── */}
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                  <thead><tr>
                    {["#","ID","Name ↗","Phone","Source","Brand","Model","Year","Reg. Expiry","Vehicles"].map(h=>(
                      <th key={h} style={thC("#16a34a")}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {filtered.map((c,i)=>{
                      const ea = c._expiry && c._expiry < todayC;
                      const ew = c._expiry && c._expiry >= todayC && c._expiry <= new Date(Date.now()+30*864e5).toISOString().split("T")[0];
                      const isSelected = selectedCustomer?.id === c.id;
                      return (
                        <tr key={c.id} style={{ borderBottom:"1px solid #f3f4f6", background:isSelected?"#eff6ff":i%2===0?"#fff":"#fafafa", cursor:"pointer" }}
                          onClick={()=>setSelectedCustomer(isSelected ? null : c)}>
                          <td style={{ ...tdC, color:"#9ca3af", fontWeight:600, fontSize:12 }}>{c._sn}</td>
                          <td style={{ ...tdC, color:"#6b7280", fontSize:12 }}>{c.id}</td>
                          <td style={{ ...tdC }}>
                            <span style={{ fontWeight:700, color:"#0f4c81", textDecoration:"underline", textDecorationStyle:"dotted", textUnderlineOffset:3 }}>
                              {c.name}
                            </span>
                            {isSelected && <span style={{ marginLeft:8, background:"#0f4c81", color:"#fff", borderRadius:20, padding:"1px 7px", fontSize:10, fontWeight:700 }}>▼ Open</span>}
                          </td>
                          <td style={tdC}>{c.phone}</td>
                          <td style={tdC}><span style={{ background:c.referredBy==="BNI"?"#dbeafe":"#f3f4f6", color:c.referredBy==="BNI"?"#1e40af":"#374151", padding:"2px 8px", borderRadius:20, fontSize:11 }}>{c.referredBy||"Walk-in"}</span></td>
                          <td style={tdC}>{c._brands||"—"}</td>
                          <td style={tdC}>{c._models||"—"}</td>
                          <td style={tdC}>{c._years||"—"}</td>
                          <td style={tdC}>
                            {c._expiry
                              ? <span style={{ background:ea?"#fee2e2":ew?"#fef9c3":"#f0fdf4", color:ea?"#991b1b":ew?"#854d0e":"#166534", padding:"2px 8px", borderRadius:6, fontSize:11, fontWeight:600 }}>
                                  {ea?"⚠️ ":ew?"⏳ ":"✅ "}{c._expiry}
                                </span>
                              : <span style={{ color:"#9ca3af" }}>—</span>}
                          </td>
                          <td style={{ ...tdC, textAlign:"center" }}>{c._vehCount}</td>
                        </tr>
                      );
                    })}
                    {filtered.length===0 && <tr><td colSpan={10} style={{ ...tdC, textAlign:"center", color:"#9ca3af", padding:"2rem" }}>No customers match your filters.</td></tr>}
                  </tbody>
                </table>
                <p style={{ margin:"8px 0 0", fontSize:11, color:"#9ca3af" }}>👆 Click any customer name to view their full profile, vehicles, jobs and invoices.</p>
              </div>
            </div>
          )}

          {/* ── Vehicles sub-view with 📋 Job Card button ── */}
          {subView==="vehicles" && (()=>{
            const vehs = data.vehicles.filter(v=>{
              if (!searchTerm) return true;
              const q = searchTerm.toLowerCase();
              const c = data.customers.find(x=>x.id===v.customerId);
              return [c?.name,c?.phone,v.make,v.model,v.plateNo].some(f=>String(f||"").toLowerCase().includes(q));
            });
            return (
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                  <thead><tr>
                    {["#","Plate","Make & Model","Year","Colour","Mileage","Reg. Expiry","Owner","Actions"].map(h=>(
                      <th key={h} style={thC("#0f4c81")}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {vehs.map((v,i)=>{
                      const cust = data.customers.find(c=>c.id===v.customerId);
                      const ea = v.registrationExpiry && v.registrationExpiry < todayC;
                      const ew = v.registrationExpiry && v.registrationExpiry >= todayC && v.registrationExpiry <= new Date(Date.now()+30*864e5).toISOString().split("T")[0];
                      return (
                        <tr key={v.id} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa" }}>
                          <td style={{ ...tdC, color:"#9ca3af", fontWeight:600, fontSize:12 }}>{i+1}</td>
                          <td style={{ ...tdC, fontWeight:700, color:"#0f4c81" }}>{v.plateNo}</td>
                          <td style={{ ...tdC, fontWeight:500 }}>{v.make} {v.model}</td>
                          <td style={tdC}>{v.year}</td>
                          <td style={tdC}>{v.color}</td>
                          <td style={tdC}>{parseInt(v.mileage||0).toLocaleString()} km</td>
                          <td style={tdC}>
                            {v.registrationExpiry
                              ? <span style={{ background:ea?"#fee2e2":ew?"#fef9c3":"#f0fdf4", color:ea?"#991b1b":ew?"#854d0e":"#166534", padding:"2px 8px", borderRadius:6, fontSize:11, fontWeight:600 }}>
                                  {ea?"⚠️ ":ew?"⏳ ":"✅ "}{v.registrationExpiry}
                                </span>
                              : <span style={{ color:"#9ca3af" }}>—</span>}
                          </td>
                          <td style={{ ...tdC, fontWeight:500 }}>{cust?.name||"—"}</td>
                          <td style={tdC}>
                            <div style={{ display:"flex", gap:5, flexWrap:"nowrap" }}>
                              <button onClick={()=>openModal("vehicle",v)}
                                style={{ background:"none", border:"1px solid #d1d5db", borderRadius:6, padding:"4px 9px", cursor:"pointer", fontSize:11 }}>
                                ✏️ Edit
                              </button>
                              <button onClick={()=>{ setActiveTab("jobs"); openModal("job",{ vehicleId:v.id, customerId:v.customerId, status:"Pending", priority:"Normal", startDate:new Date().toISOString().split("T")[0] }); }}
                                style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:6, padding:"4px 9px", cursor:"pointer", fontSize:11, fontWeight:700 }}>
                                📋 Job Card
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {vehs.length===0 && <tr><td colSpan={9} style={{ ...tdC, textAlign:"center", color:"#9ca3af", padding:"2rem" }}>No vehicles found.</td></tr>}
                  </tbody>
                </table>
              </div>
            );
          })()}
        </div>
      );
    };

    // ── MAIN RETURN: Landing shows tab cards. Data only on click. ──
    return (
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: "0 0 6px" }}>Reports & Analytics</h2>
        <p style={{ margin: "0 0 20px", fontSize: 13, color: "#6b7280" }}>
          Select a report tab to view detailed data.
        </p>

        {/* ── LANDING: Grouped folder cards ── */}
        {!reportTab && (
          <div style={{ display:"grid", gap:20 }}>
            {GROUPS.map(grp => (
              <div key={grp.id} style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:14, overflow:"hidden" }}>
                {/* Group header */}
                <div style={{ background:grp.bg, borderBottom:"1px solid #e5e7eb", padding:"12px 20px", display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize:20 }}>{grp.icon}</span>
                  <span style={{ fontWeight:800, fontSize:15, color:grp.color }}>{grp.label}</span>
                  <span style={{ fontSize:12, color:"#6b7280", marginLeft:4 }}>
                    {RTABS.filter(t=>t.group===grp.id).length} reports
                  </span>
                </div>
                {/* Report rows inside group */}
                <div style={{ padding:"8px 0" }}>
                  {RTABS.filter(t => t.group === grp.id).map((t, i, arr) => (
                    <button key={t.id}
                      onClick={() => { setReportTab(t.id); if (t.id === "customers") setCustTab("list"); }}
                      style={{ display:"flex", alignItems:"center", gap:14, width:"100%", padding:"13px 20px",
                        background:"transparent", border:"none", borderBottom: i < arr.length-1 ? "1px solid #f3f4f6" : "none",
                        cursor:"pointer", fontFamily:"inherit", textAlign:"left", transition:"background 0.12s" }}
                      onMouseEnter={e=>e.currentTarget.style.background=t.color+"0d"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      <div style={{ width:38, height:38, borderRadius:10, background:t.color+"15",
                        display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>
                        {t.icon}
                      </div>
                      <div style={{ flex:1 }}>
                        <p style={{ margin:"0 0 2px", fontSize:14, fontWeight:700, color:"#111827" }}>{t.label}</p>
                        <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>{t.desc}</p>
                      </div>
                      <span style={{ fontSize:18, color:t.color, flexShrink:0 }}>›</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── DETAIL VIEW: Sidebar nav + content ── */}
        {reportTab && (() => {
          const active = RTABS.find(t => t.id === reportTab);
          return (
            <div style={{ display:"flex", gap:16, alignItems:"flex-start" }}>
              {/* Left sidebar navigation */}
              <div style={{ width:220, flexShrink:0, background:"#fff", border:"1px solid #e5e7eb", borderRadius:14, overflow:"hidden" }}>
                <div style={{ padding:"12px 16px", background:"#f9fafb", borderBottom:"1px solid #e5e7eb" }}>
                  <button onClick={()=>setReportTab(null)}
                    style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", cursor:"pointer", fontSize:12, color:"#6b7280", fontFamily:"inherit", padding:0, fontWeight:600 }}>
                    ← All Reports
                  </button>
                </div>
                {GROUPS.map(grp => (
                  <div key={grp.id} style={{ borderBottom:"1px solid #f3f4f6" }}>
                    <div style={{ padding:"8px 16px 4px", fontSize:10, fontWeight:800, color:"#9ca3af", letterSpacing:1, textTransform:"uppercase" }}>
                      {grp.label}
                    </div>
                    {RTABS.filter(t => t.group === grp.id).map(t => (
                      <button key={t.id} onClick={() => { setReportTab(t.id); if (t.id === "customers") setCustTab("list"); }}
                        style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"9px 16px",
                          background: reportTab===t.id ? t.color+"15" : "transparent",
                          border:"none", borderLeft: reportTab===t.id ? `3px solid ${t.color}` : "3px solid transparent",
                          cursor:"pointer", fontFamily:"inherit", fontSize:13,
                          fontWeight: reportTab===t.id ? 700 : 400,
                          color: reportTab===t.id ? t.color : "#374151",
                          textAlign:"left", transition:"all 0.12s" }}>
                        <span style={{ fontSize:15 }}>{t.icon}</span>
                        {t.label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              {/* Right content panel */}
              <div style={{ flex:1, minWidth:0 }}>
                {/* Content header */}
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18, background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:"14px 18px" }}>
                  <div style={{ width:42, height:42, borderRadius:10, background:active?.color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>
                    {active?.icon}
                  </div>
                  <div>
                    <h3 style={{ margin:"0 0 2px", fontSize:16, fontWeight:800, color:active?.color }}>{active?.label}</h3>
                    <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>{active?.desc}</p>
                  </div>
                </div>

                {reportTab === "sales"      && renderSales()}
                {reportTab === "purchase"   && renderPurchase()}
                {reportTab === "statement"  && renderStatement()}
                {reportTab === "ageing"     && renderAgeing()}
                {reportTab === "pnl"        && renderPnL()}
                {reportTab === "trial"      && renderTrial()}
                {reportTab === "balance"    && renderBalSheet()}
                {reportTab === "customers"  && renderCustomersTab()}
                {reportTab === "vehhistory" && renderVehHistory()}
              </div>
            </div>
          );
        })()}
      </div>
    );
  };

  const renderBNI = () => (
    <div>
      {makeDateBar("Filter BNI Leads by Date:")}
      <div style={{ background: "linear-gradient(135deg, #1d4ed8, #1e40af)", borderRadius: 12, padding: "20px 24px", marginBottom: 20, color: "#fff" }}>
        <h2 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 700 }}>BNI Al Maha Chapter — Qatar</h2>
        <p style={{ margin: 0, opacity: 0.85, fontSize: 14 }}>Track your BNI referrals, leads, and business network growth</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 20 }}>
        <MetricCard label="Total BNI Leads" value={data.bniLeads.length} icon="ti-users" color="#eff6ff" />
        <MetricCard label="Converted" value={data.bniLeads.filter(l => l.status === "Converted").length} icon="ti-check" color="#f0fdf4" />
        <MetricCard label="BNI Revenue" value={`QAR ${data.bniLeads.filter(l => l.status === "Converted").reduce((s, l) => s + l.value, 0).toLocaleString()}`} icon="ti-currency-dollar" color="#faf5ff" />
      </div>
      <Card>
        <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Referral Log</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead><tr style={{ background: "#f9fafb" }}>{["#","Date","Referred By","Customer","Status","Value"].map(h => <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "#374151", borderBottom: "1px solid #e5e7eb" }}>{h}</th>)}</tr></thead>
          <tbody>
            {data.bniLeads.map((l, i) => (
              <tr key={l.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "10px 12px", color: "#9ca3af", fontWeight: 600 }}>{i + 1}</td>
                <td style={{ padding: "10px 12px", color: "#6b7280" }}>{l.date}</td>
                <td style={{ padding: "10px 12px", fontWeight: 500 }}>{l.referredBy}</td>
                <td style={{ padding: "10px 12px" }}>{l.customerName}</td>
                <td style={{ padding: "10px 12px" }}><Badge s={l.status} /></td>
                <td style={{ padding: "10px 12px", fontWeight: 600, color: "#16a34a" }}>{l.value > 0 ? `QAR ${l.value.toFixed(2)}` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card style={{ marginTop: 16, background: "#fffbeb", border: "1px solid #fde68a" }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: "#92400e" }}>BNI Growth Tips for Your Workshop</h3>
        {["Share monthly vehicle maintenance tips at BNI meetings — position yourself as the go-to auto expert in Al Maha.","Offer exclusive 10% discount for BNI members and their families to drive referrals.","Track the 'Thank You for Closed Business' (TYFCB) for each BNI referral that converts.","Ask every happy customer for a referral — even non-BNI customers can refer to your BNI network.","Follow up with pending BNI leads within 24 hours for best conversion rates."].map((tip, i) => (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
            <span style={{ background: "#fef3c7", color: "#92400e", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
            <p style={{ margin: 0, fontSize: 13, color: "#78350f" }}>{tip}</p>
          </div>
        ))}
      </Card>
    </div>
  );

  // ── VEHICLE INSPECTION ────────────────────────────────────────
  const renderInspection = () => {
    const [selVeh,   setSelVeh]   = [data._insVeh||"",    v=>setData(d=>({...d,_insVeh:v}))];
    const [selInsp,  setSelInsp]  = [data._insSelId||null, v=>setData(d=>({...d,_insSelId:v}))];
    const [insVSearch, setInsVSearch] = [data._insVSearch||"", v=>setData(d=>({...d,_insVSearch:v}))];

    const SECTIONS = [
      { id:"exterior", label:AR?"الهيكل الخارجي":"Exterior", icon:"🚗",
        items:[
          AR?"الهيكل الأمامي":"Front bumper & grille",
          AR?"المصابيح الأمامية":"Headlights & indicators",
          AR?"الغطاء الأمامي":"Bonnet condition",
          AR?"الزجاج الأمامي":"Windscreen (cracks/chips)",
          AR?"الأبواب الجانبية":"Door panels & handles",
          AR?"الزجاج الجانبي":"Side windows",
          AR?"الهيكل الخلفي":"Rear bumper",
          AR?"المصابيح الخلفية":"Tail lights & brake lights",
          AR?"الزجاج الخلفي":"Rear windscreen",
        ]},
      { id:"interior", label:AR?"المقصورة الداخلية":"Interior", icon:"💺",
        items:[
          AR?"عجلة القيادة":"Steering wheel & airbag",
          AR?"لوحة القيادة":"Dashboard & warning lights",
          AR?"المقاعد":"Seat condition & belts",
          AR?"السقف الداخلي":"Headliner & sun visors",
          AR?"الأرضية":"Floor mats & carpets",
          AR?"مكيف الهواء":"AC function & vents",
          AR?"الصوتيات":"Audio system & controls",
        ]},
      { id:"mechanical", label:AR?"الميكانيكا":"Mechanical", icon:"🔧",
        items:[
          AR?"محرك السيارة":"Engine condition & leaks",
          AR?"مستوى الزيت":"Engine oil level & colour",
          AR?"سائل التبريد":"Coolant level & condition",
          AR?"سائل الفرامل":"Brake fluid level",
          AR?"ناقل الحركة":"Transmission fluid",
          AR?"البطارية":"Battery condition & terminals",
          AR?"المرشحات":"Air & fuel filters",
          AR?"أحزمة المحرك":"Drive belts condition",
        ]},
      { id:"tyres", label:AR?"الإطارات والفرامل":"Tyres & Brakes", icon:"⚙️",
        items:[
          AR?"الإطار الأمامي الأيسر":"Front left tyre",
          AR?"الإطار الأمامي الأيمن":"Front right tyre",
          AR?"الإطار الخلفي الأيسر":"Rear left tyre",
          AR?"الإطار الخلفي الأيمن":"Rear right tyre",
          AR?"الإطار الاحتياطي":"Spare tyre",
          AR?"الفرامل الأمامية":"Front brakes",
          AR?"الفرامل الخلفية":"Rear brakes",
          AR?"سوائل الفرامل":"Brake lines & hoses",
        ]},
      { id:"electrical", label:AR?"الكهرباء":"Electrical", icon:"⚡",
        items:[
          AR?"المصابيح الداخلية":"Interior lights",
          AR?"مساحات الزجاج":"Wipers & washers",
          AR?"المرايا الكهربائية":"Electric mirrors",
          AR?"مستشعرات الرادار":"Sensors & radar",
          AR?"قفل المركبة":"Central locking",
        ]},
    ];

    const CONDITIONS = AR
      ? [{v:"good",l:"جيد",c:"#16a34a",bg:"#f0fdf4"},{v:"fair",l:"مقبول",c:"#d97706",bg:"#fffbeb"},{v:"poor",l:"سيء",c:"#dc2626",bg:"#fef2f2"},{v:"na",l:"لا ينطبق",c:"#9ca3af",bg:"#f3f4f6"}]
      : [{v:"good",l:"Good",c:"#16a34a",bg:"#f0fdf4"},{v:"fair",l:"Fair",c:"#d97706",bg:"#fffbeb"},{v:"poor",l:"Poor",c:"#dc2626",bg:"#fef2f2"},{v:"na",l:"N/A",c:"#9ca3af",bg:"#f3f4f6"}];

    const veh  = data.vehicles.find(v=>v.id===selVeh);
    const cust = veh ? data.customers.find(c=>c.id===veh.customerId) : null;

    // Get or build current inspection for this vehicle
    const curInsp = (data.inspections||[]).find(i=>i.id===selInsp);

    const getItemResult = (sId, iIdx) => curInsp?.results?.[`${sId}_${iIdx}`] || {};
    const setItemResult = (sId, iIdx, field, value) => {
      setData(d=>{
        const insp = d.inspections.find(i=>i.id===selInsp);
        if(!insp) return d;
        const updated = {...insp, results:{...insp.results, [`${sId}_${iIdx}`]:{...insp.results?.[`${sId}_${iIdx}`],[field]:value}}, updatedAt:new Date().toISOString().split("T")[0]};
        return {...d, inspections:d.inspections.map(i=>i.id===selInsp?updated:i)};
      });
    };

    const startNewInspection = (vehicleId) => {
      const id = `INS${String((data.inspections||[]).length+1).padStart(3,"0")}`;
      const newInsp = { id, vehicleId, date:new Date().toISOString().split("T")[0], results:{}, photos:{}, overallNotes:"", inspector:"", status:"In Progress" };
      setData(d=>({...d, inspections:[...(d.inspections||[]), newInsp]}));
      setSelInsp(id);
      setSelVeh(vehicleId);
    };

    const buildWhatsAppReport = () => {
      if(!curInsp||!veh) return "";
      const lines = [
        `🔍 *Vehicle Inspection Report*`,
        `_Al Enjazat Technical Works · Qatar_`,
        ``,
        `🚗 *Vehicle:* ${veh.make} ${veh.model} ${veh.year||""} (${veh.plateNo||"—"})`,
        `👤 *Customer:* ${cust?.name||"—"}`,
        `📅 *Date:* ${curInsp.date}`,
        `🔖 *Ref:* ${curInsp.id}`,
        ``,
      ];
      SECTIONS.forEach(sec=>{
        const secResults = sec.items.map((item,idx)=>{
          const r = getItemResult(sec.id, idx);
          return r.cond ? `  ${item}: *${r.cond.toUpperCase()}*${r.note?` — ${r.note}`:""}` : null;
        }).filter(Boolean);
        if(secResults.length){
          lines.push(`*${sec.icon} ${sec.label}*`);
          secResults.forEach(l=>lines.push(l));
          lines.push("");
        }
      });
      if(curInsp.overallNotes) lines.push(`📝 *Notes:* ${curInsp.overallNotes}`);
      lines.push(``, `_Powered by Al Enjazat Technical Works ERP_`);
      return lines.join("\n");
    };

    const overallScore = () => {
      if(!curInsp) return null;
      const vals = Object.values(curInsp.results||{}).map(r=>r.cond).filter(Boolean);
      if(!vals.length) return null;
      const scored = vals.filter(v=>v!=="na");
      const good = scored.filter(v=>v==="good").length;
      const pct  = Math.round(good/scored.length*100);
      return {pct, good, fair:scored.filter(v=>v==="fair").length, poor:scored.filter(v=>v==="poor").length, total:scored.length};
    };

    const score = overallScore();
    const filteredVehs = data.vehicles.filter(v=>{
      const c=data.customers.find(cu=>cu.id===v.customerId);
      const q=insVSearch.toLowerCase();
      return !q||[v.make,v.model,v.plateNo,v.year,c?.name].some(f=>String(f||"").toLowerCase().includes(q));
    });

    return (
      <div dir={AR?"rtl":"ltr"}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, color:dm?"#f1f5f9":"#111827", margin:"0 0 2px" }}>
              🔍 {AR?"فحص المركبة":"Vehicle Inspection"}
            </h2>
            <p style={{ margin:0, fontSize:13, color:dm?"#94a3b8":"#6b7280" }}>
              {AR?"نموذج فحص ما قبل العمل مع الصور والملاحظات":"Pre-job inspection form with photo notes and WhatsApp delivery"}
            </p>
          </div>
          {selInsp && curInsp && (
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={()=>openWA(buildWhatsAppReport(), cust?.phone)}
                style={{ background:"#25D366", color:"#fff", border:"none", borderRadius:8, padding:"9px 16px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
                📲 {AR?"إرسال للعميل":"Send to Customer"}
              </button>
              <button onClick={()=>printDoc(`Inspection ${curInsp.id}`, `
                <h1>Vehicle Inspection Report — ${curInsp.id}</h1>
                <div class="kv">
                  <div class="kv-row"><span class="kv-label">Vehicle</span><span class="kv-val">${veh?.make} ${veh?.model} (${veh?.plateNo})</span></div>
                  <div class="kv-row"><span class="kv-label">Customer</span><span class="kv-val">${cust?.name||"—"}</span></div>
                  <div class="kv-row"><span class="kv-label">Date</span><span class="kv-val">${curInsp.date}</span></div>
                  <div class="kv-row"><span class="kv-label">Inspector</span><span class="kv-val">${curInsp.inspector||"—"}</span></div>
                </div>
                ${SECTIONS.map(sec=>`
                  <h2>${sec.icon} ${sec.label}</h2>
                  <table><tr><th>#</th><th>Item</th><th>Condition</th><th>Notes</th></tr>
                  ${sec.items.map((item,idx)=>{const r=curInsp.results?.[`${sec.id}_${idx}`]||{};return`<tr><td>${idx+1}</td><td>${item}</td><td>${r.cond||"—"}</td><td>${r.note||"—"}</td></tr>`}).join("")}
                  </table>`).join("")}
                ${curInsp.overallNotes?`<h2>Overall Notes</h2><p>${curInsp.overallNotes}</p>`:""}
              `)}
                style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"9px 16px", cursor:"pointer", fontSize:13, fontFamily:"inherit", color:dm?"#f1f5f9":"#374151" }}>
                🖨️ {AR?"طباعة":"Print"}
              </button>
            </div>
          )}
        </div>

        {/* ── Step 1: Vehicle selection ── */}
        {!selInsp && (
          <div>
            {/* Recent inspections */}
            {(data.inspections||[]).length>0 && (
              <div style={{ background:dm?"#1e293b":"#fff", border:`1px solid ${dm?"#334155":"#e5e7eb"}`, borderRadius:12, overflow:"hidden", marginBottom:16 }}>
                <div style={{ background:"#0f4c81", padding:"10px 16px" }}>
                  <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>🔍 {AR?"الفحوصات الأخيرة":"Recent Inspections"}</span>
                </div>
                <div style={{ padding:"8px" }}>
                  {(data.inspections||[]).slice(-5).reverse().map((insp,i)=>{
                    const v=data.vehicles.find(x=>x.id===insp.vehicleId);
                    const c=v?data.customers.find(x=>x.id===v.customerId):null;
                    const vals=Object.values(insp.results||{}).filter(r=>r.cond&&r.cond!=="na");
                    const pct=vals.length?Math.round(vals.filter(r=>r.cond==="good").length/vals.length*100):null;
                    return(
                      <div key={insp.id} onClick={()=>{setSelVeh(insp.vehicleId);setSelInsp(insp.id);}}
                        style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 12px", background:i%2===0?dm?"#1e293b":"#fff":dm?"#0f172a":"#fafafa", borderRadius:8, marginBottom:4, cursor:"pointer" }}
                        onMouseEnter={e=>e.currentTarget.style.background=dm?"#334155":"#eff6ff"}
                        onMouseLeave={e=>e.currentTarget.style.background=i%2===0?dm?"#1e293b":"#fff":dm?"#0f172a":"#fafafa"}>
                        <div>
                          <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:13, color:dm?"#f1f5f9":"#111827" }}>{insp.id} — {v?.plateNo||"—"} ({v?.make} {v?.model})</p>
                          <p style={{ margin:0, fontSize:11, color:dm?"#94a3b8":"#6b7280" }}>{c?.name||"—"} · {insp.date} · {insp.status}</p>
                        </div>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          {pct!==null && <span style={{ background:pct>=80?"#f0fdf4":pct>=50?"#fffbeb":"#fef2f2", color:pct>=80?"#16a34a":pct>=50?"#d97706":"#dc2626", borderRadius:20, padding:"2px 10px", fontSize:12, fontWeight:700 }}>{pct}%</span>}
                          <span style={{ color:"#0f4c81", fontSize:16 }}>›</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Vehicle picker */}
            <div style={{ background:dm?"#1e293b":"#fff", border:`1px solid ${dm?"#334155":"#e5e7eb"}`, borderRadius:12, overflow:"hidden" }}>
              <div style={{ background:"#374151", padding:"10px 16px" }}>
                <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>🚗 {AR?"اختر المركبة":"Select Vehicle to Inspect"}</span>
              </div>
              <div style={{ padding:"12px" }}>
                <div style={{ position:"relative", marginBottom:10 }}>
                  <input placeholder={AR?"بحث عن مركبة…":"Search vehicle, plate, customer…"} value={insVSearch} onChange={e=>setInsVSearch(e.target.value)}
                    style={{ width:"100%", padding:"8px 12px 8px 34px", border:`1px solid ${dm?"#475569":"#d1d5db"}`, borderRadius:8, fontSize:12, fontFamily:"inherit", background:dm?"#0f172a":"#f9fafb", color:dm?"#f1f5f9":"#111827", outline:"none" }}/>
                  <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", color:"#9ca3af" }}>🔍</span>
                </div>
                <div style={{ maxHeight:340, overflowY:"auto" }}>
                  {filteredVehs.map((v,i)=>{
                    const c=data.customers.find(cu=>cu.id===v.customerId);
                    const lastInsp=(data.inspections||[]).filter(ins=>ins.vehicleId===v.id).sort((a,b)=>b.date?.localeCompare(a.date))[0];
                    return(
                      <div key={v.id} onClick={()=>startNewInspection(v.id)}
                        style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 12px", background:i%2===0?dm?"#1e293b":"#fff":dm?"#0f172a":"#fafafa", borderRadius:8, marginBottom:4, cursor:"pointer", transition:"background 0.1s" }}
                        onMouseEnter={e=>e.currentTarget.style.background=dm?"#334155":"#eff6ff"}
                        onMouseLeave={e=>e.currentTarget.style.background=i%2===0?dm?"#1e293b":"#fff":dm?"#0f172a":"#fafafa"}>
                        <div style={{ width:40, height:40, borderRadius:10, background:"#eff6ff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>🚗</div>
                        <div style={{ flex:1 }}>
                          <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:14, color:dm?"#f1f5f9":"#111827" }}>{v.plateNo||"No plate"} — {v.make} {v.model}</p>
                          <p style={{ margin:0, fontSize:12, color:dm?"#94a3b8":"#6b7280" }}>{c?.name||"—"} · {v.year||"—"}{lastInsp?` · Last: ${lastInsp.date}`:""}</p>
                        </div>
                        <span style={{ background:"#0f4c81", color:"#fff", borderRadius:8, padding:"5px 12px", fontSize:11, fontWeight:600 }}>{AR?"بدء الفحص":"Start Inspection"}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 2: Inspection form ── */}
        {selInsp && curInsp && veh && (
          <div>
            {/* Vehicle + score header */}
            <div style={{ background:"linear-gradient(135deg,#0f4c81,#1e40af)", borderRadius:12, padding:"16px 20px", marginBottom:16, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
              <div>
                <p style={{ margin:"0 0 3px", fontSize:18, fontWeight:900, color:"#fff" }}>{veh.plateNo||"—"}</p>
                <p style={{ margin:"0 0 3px", fontSize:14, opacity:0.9, color:"#fff" }}>{veh.make} {veh.model} {veh.year||""}</p>
                <p style={{ margin:0, fontSize:12, opacity:0.75, color:"#fff" }}>👤 {cust?.name||"—"} · 📅 {curInsp.date} · 🔖 {curInsp.id}</p>
              </div>
              <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                {score && (
                  <div style={{ background:"rgba(255,255,255,0.15)", borderRadius:10, padding:"10px 16px", textAlign:"center" }}>
                    <p style={{ margin:"0 0 3px", fontSize:24, fontWeight:900, color:score.pct>=80?"#86efac":score.pct>=50?"#fcd34d":"#fca5a5" }}>{score.pct}%</p>
                    <p style={{ margin:"0 0 2px", fontSize:10, opacity:0.8, color:"#fff" }}>✅{score.good} ⚠️{score.fair} ❌{score.poor}</p>
                  </div>
                )}
                <button onClick={()=>{setSelInsp(null);setSelVeh("");}}
                  style={{ background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.3)", color:"#fff", borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
                  ← {AR?"المركبات":"Vehicles"}
                </button>
              </div>
            </div>

            {/* Inspector + overall notes */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 2fr", gap:10, marginBottom:14 }}>
              <div style={{ background:dm?"#1e293b":"#fff", border:`1px solid ${dm?"#334155":"#e5e7eb"}`, borderRadius:9, padding:"12px 14px" }}>
                <label style={{ display:"block", fontSize:11, color:dm?"#94a3b8":"#6b7280", fontWeight:700, marginBottom:5 }}>{AR?"اسم الفاحص":"Inspector Name"}</label>
                <input value={curInsp.inspector||""} onChange={e=>setData(d=>({...d,inspections:d.inspections.map(i=>i.id===curInsp.id?{...i,inspector:e.target.value}:i)}))}
                  style={{ width:"100%", padding:"6px 10px", border:`1px solid ${dm?"#475569":"#d1d5db"}`, borderRadius:7, fontSize:13, fontFamily:"inherit", background:dm?"#0f172a":"#f9fafb", color:dm?"#f1f5f9":"#111827", outline:"none" }}
                  placeholder={AR?"أدخل الاسم":"Enter name"}/>
              </div>
              <div style={{ background:dm?"#1e293b":"#fff", border:`1px solid ${dm?"#334155":"#e5e7eb"}`, borderRadius:9, padding:"12px 14px" }}>
                <label style={{ display:"block", fontSize:11, color:dm?"#94a3b8":"#6b7280", fontWeight:700, marginBottom:5 }}>{AR?"ملاحظات عامة":"Overall Notes / Customer Complaint"}</label>
                <input value={curInsp.overallNotes||""} onChange={e=>setData(d=>({...d,inspections:d.inspections.map(i=>i.id===curInsp.id?{...i,overallNotes:e.target.value}:i)}))}
                  style={{ width:"100%", padding:"6px 10px", border:`1px solid ${dm?"#475569":"#d1d5db"}`, borderRadius:7, fontSize:13, fontFamily:"inherit", background:dm?"#0f172a":"#f9fafb", color:dm?"#f1f5f9":"#111827", outline:"none" }}
                  placeholder={AR?"أي شكاوى أو ملاحظات من العميل":"Customer complaints, special notes…"}/>
              </div>
            </div>

            {/* Sections */}
            {SECTIONS.map(sec=>(
              <div key={sec.id} style={{ background:dm?"#1e293b":"#fff", border:`1px solid ${dm?"#334155":"#e5e7eb"}`, borderRadius:12, overflow:"hidden", marginBottom:12 }}>
                <div style={{ background:dm?"#0f172a":"#f9fafb", borderBottom:`1px solid ${dm?"#334155":"#e5e7eb"}`, padding:"10px 16px", display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontSize:18 }}>{sec.icon}</span>
                  <span style={{ fontWeight:700, fontSize:14, color:dm?"#f1f5f9":"#111827" }}>{sec.label}</span>
                  <span style={{ fontSize:11, color:dm?"#64748b":"#9ca3af", marginLeft:4 }}>
                    {sec.items.filter((_,idx)=>getItemResult(sec.id,idx).cond).length}/{sec.items.length} {AR?"تم الفحص":"checked"}
                  </span>
                </div>
                <div style={{ padding:"8px 12px" }}>
                  {sec.items.map((item,idx)=>{
                    const result = getItemResult(sec.id, idx);
                    const photos = curInsp.photos?.[`${sec.id}_${idx}`]||[];
                    return(
                      <div key={idx} style={{ padding:"10px 8px", borderBottom:idx<sec.items.length-1?`1px solid ${dm?"#334155":"#f3f4f6"}`:"none" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
                          {/* Serial */}
                          <span style={{ fontSize:11, color:dm?"#64748b":"#9ca3af", fontWeight:600, width:22, flexShrink:0 }}>{idx+1}</span>
                          {/* Item name */}
                          <span style={{ flex:1, fontSize:13, fontWeight:500, color:dm?"#f1f5f9":"#374151", minWidth:140 }}>{item}</span>
                          {/* Condition buttons */}
                          <div style={{ display:"flex", gap:4, flexShrink:0 }}>
                            {CONDITIONS.map(cond=>(
                              <button key={cond.v} type="button"
                                onClick={()=>setItemResult(sec.id,idx,"cond",result.cond===cond.v?"":cond.v)}
                                style={{ padding:"4px 10px", border:`2px solid ${result.cond===cond.v?cond.c:"#e5e7eb"}`, borderRadius:7, cursor:"pointer", fontFamily:"inherit", fontSize:11, fontWeight:result.cond===cond.v?700:400, background:result.cond===cond.v?cond.bg:dm?"#0f172a":"#fff", color:result.cond===cond.v?cond.c:dm?"#94a3b8":"#6b7280", transition:"all 0.12s", whiteSpace:"nowrap" }}>
                                {cond.l}
                              </button>
                            ))}
                          </div>
                          {/* Photo upload */}
                          <label style={{ flexShrink:0, cursor:"pointer", fontSize:11, color:dm?"#94a3b8":"#6b7280", border:`1px solid ${dm?"#475569":"#d1d5db"}`, borderRadius:6, padding:"4px 8px", display:"flex", alignItems:"center", gap:4 }}>
                            📷 {photos.length>0?photos.length:""}
                            <input type="file" accept="image/*" multiple style={{ display:"none" }} onChange={e=>{
                              const files = Array.from(e.target.files);
                              files.forEach(file=>{
                                const reader = new FileReader();
                                reader.onload = ev => {
                                  setData(d=>{
                                    const insp = d.inspections.find(i=>i.id===curInsp.id);
                                    if(!insp) return d;
                                    const key = `${sec.id}_${idx}`;
                                    const existing = insp.photos?.[key]||[];
                                    const updated = {...insp, photos:{...insp.photos,[key]:[...existing,{data:ev.target.result,name:file.name}]}};
                                    return {...d,inspections:d.inspections.map(i=>i.id===curInsp.id?updated:i)};
                                  });
                                };
                                reader.readAsDataURL(file);
                              });
                            }}/>
                          </label>
                        </div>
                        {/* Note field — shown when condition selected */}
                        {result.cond && result.cond!=="na" && (
                          <div style={{ marginTop:6, marginLeft:32 }}>
                            <input value={result.note||""} onChange={e=>setItemResult(sec.id,idx,"note",e.target.value)}
                              placeholder={AR?"أضف ملاحظة…":"Add note…"}
                              style={{ width:"100%", maxWidth:480, padding:"5px 10px", border:`1px solid ${dm?"#475569":"#d1d5db"}`, borderRadius:7, fontSize:12, fontFamily:"inherit", background:dm?"#0f172a":"#f9fafb", color:dm?"#f1f5f9":"#111827", outline:"none" }}/>
                          </div>
                        )}
                        {/* Photo thumbnails */}
                        {photos.length>0 && (
                          <div style={{ display:"flex", gap:6, marginTop:6, marginLeft:32, flexWrap:"wrap" }}>
                            {photos.map((ph,pi)=>(
                              <div key={pi} style={{ position:"relative" }}>
                                <img src={ph.data} alt="" style={{ width:60, height:60, objectFit:"cover", borderRadius:6, border:`1px solid ${dm?"#475569":"#e5e7eb"}` }}/>
                                <button onClick={()=>setData(d=>{
                                  const insp=d.inspections.find(i=>i.id===curInsp.id);
                                  const key=`${sec.id}_${idx}`;
                                  const updated={...insp,photos:{...insp.photos,[key]:insp.photos[key].filter((_,xi)=>xi!==pi)}};
                                  return {...d,inspections:d.inspections.map(i=>i.id===curInsp.id?updated:i)};
                                })} style={{ position:"absolute", top:-4, right:-4, background:"#dc2626", border:"none", color:"#fff", borderRadius:"50%", width:16, height:16, cursor:"pointer", fontSize:9, display:"flex", alignItems:"center", justifyContent:"center", padding:0 }}>✕</button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Bottom action bar */}
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginTop:4 }}>
              <button onClick={()=>{setData(d=>({...d,inspections:d.inspections.map(i=>i.id===curInsp.id?{...i,status:"Completed"}:i)}));showNotif(AR?"تم إكمال الفحص":"Inspection marked complete");}}
                style={{ background:"#16a34a", color:"#fff", border:"none", borderRadius:8, padding:"9px 20px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
                ✅ {AR?"إتمام الفحص":"Mark Complete"}
              </button>
              <button onClick={()=>openWA(buildWhatsAppReport(), cust?.phone)}
                style={{ background:"#25D366", color:"#fff", border:"none", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
                📲 {AR?"إرسال للعميل عبر واتساب":"Send via WhatsApp"}
              </button>
              <button onClick={()=>{setData(d=>({...d,inspections:d.inspections.filter(i=>i.id!==curInsp.id)}));setSelInsp(null);setSelVeh("");showNotif(AR?"تم الحذف":"Deleted");}}
                style={{ background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontSize:13, fontFamily:"inherit", marginLeft:"auto" }}>
                🗑️ {AR?"حذف الفحص":"Delete Inspection"}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ── CALENDAR / BOOKING ────────────────────────────────────────
  const renderCalendar = () => {
    const today = new Date();
    const [calYear,  setCalYear]  = [data._calYear  || today.getFullYear(),  v => setData(d=>({...d,_calYear:v}))];
    const [calMonth, setCalMonth] = [data._calMonth !== undefined ? data._calMonth : today.getMonth(), v => setData(d=>({...d,_calMonth:v}))];
    const [calView,  setCalView]  = [data._calView  || "month",              v => setData(d=>({...d,_calView:v}))];

    const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const dayNames   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

    const firstDay  = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth+1, 0).getDate();

    const prevMonth = () => { if(calMonth===0){setCalMonth(11);setCalYear(calYear-1);}else setCalMonth(calMonth-1); };
    const nextMonth = () => { if(calMonth===11){setCalMonth(0);setCalYear(calYear+1);}else setCalMonth(calMonth+1); };

    const todayStr2 = `${calYear}-${String(calMonth+1).padStart(2,"0")}`;

    // Gather all events for the month: appointments + jobs
    const getEventsForDay = (day) => {
      const ds = `${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
      const apts = (data.appointments||[]).filter(a => a.date === ds);
      const jobs = data.jobs.filter(j => j.startDate === ds);
      return { apts, jobs, all: [...apts.map(a=>({...a,_type:"apt"})), ...jobs.map(j=>({...j,_type:"job"}))] };
    };

    const todayDate = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
    const [selDay, setSelDay] = [data._calSelDay||null, v=>setData(d=>({...d,_calSelDay:v}))];

    const selDayEvents = selDay ? getEventsForDay(parseInt(selDay)) : null;

    return (
      <div>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:"0 0 2px" }}>📅 Booking Calendar</h2>
            <p style={{ margin:0, fontSize:13, color:"#6b7280" }}>Schedule appointments and track upcoming jobs</p>
          </div>
          <button onClick={()=>openModal("appointment",{ date: todayDate, time:"09:00", duration:60 })}
            style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
            ➕ New Appointment
          </button>
        </div>

        {/* KPI strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))", gap:10, marginBottom:16 }}>
          {[
            ["📅 This Month Appts", (data.appointments||[]).filter(a=>a.date?.startsWith(todayStr2)).length, "#eff6ff","#0f4c81"],
            ["🔧 Jobs This Month",  data.jobs.filter(j=>j.startDate?.startsWith(todayStr2)).length, "#f0fdf4","#16a34a"],
            ["⏳ Pending Appts",    (data.appointments||[]).filter(a=>a.status==="Scheduled").length, "#fff7ed","#d97706"],
            ["✅ Confirmed",        (data.appointments||[]).filter(a=>a.status==="Confirmed").length, "#f0fdf4","#16a34a"],
          ].map(([l,v,bg,col])=>(
            <div key={l} style={{ background:bg, border:"1px solid #e5e7eb", borderRadius:10, padding:"11px 14px" }}>
              <p style={{ margin:"0 0 3px", fontSize:11, color:"#6b7280" }}>{l}</p>
              <p style={{ margin:0, fontSize:16, fontWeight:700, color:col }}>{v}</p>
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:16, alignItems:"flex-start" }}>

          {/* Calendar grid */}
          <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:14, overflow:"hidden" }}>
            {/* Nav */}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 18px", background:"#0f4c81" }}>
              <button onClick={prevMonth} style={{ background:"rgba(255,255,255,0.15)", border:"none", color:"#fff", borderRadius:7, padding:"6px 12px", cursor:"pointer", fontSize:16, fontFamily:"inherit" }}>‹</button>
              <span style={{ fontWeight:800, fontSize:17, color:"#fff" }}>{monthNames[calMonth]} {calYear}</span>
              <button onClick={nextMonth} style={{ background:"rgba(255,255,255,0.15)", border:"none", color:"#fff", borderRadius:7, padding:"6px 12px", cursor:"pointer", fontSize:16, fontFamily:"inherit" }}>›</button>
            </div>
            {/* Day headers */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", background:"#f9fafb", borderBottom:"1px solid #e5e7eb" }}>
              {dayNames.map(d=><div key={d} style={{ padding:"8px 4px", textAlign:"center", fontSize:11, fontWeight:700, color:"#6b7280" }}>{d}</div>)}
            </div>
            {/* Day cells */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)" }}>
              {Array(firstDay).fill(null).map((_,i)=><div key={`e${i}`} style={{ minHeight:80, background:"#fafafa", borderBottom:"1px solid #f3f4f6", borderRight:"1px solid #f3f4f6" }}/>)}
              {Array(daysInMonth).fill(null).map((_,i)=>{
                const day = i+1;
                const ds  = `${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
                const { all } = getEventsForDay(day);
                const isToday   = ds === todayDate;
                const isSelected = selDay === String(day);
                return (
                  <div key={day} onClick={()=>setSelDay(isSelected?null:String(day))}
                    style={{ minHeight:80, padding:"4px 6px", borderBottom:"1px solid #f3f4f6", borderRight:"1px solid #f3f4f6", cursor:"pointer", background: isSelected?"#eff6ff": isToday?"#fef9c3":"#fff", transition:"background 0.1s" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:3 }}>
                      <span style={{ fontSize:13, fontWeight:isToday?800:500, color:isToday?"#0f4c81":"#374151",
                        background:isToday?"#0f4c81":"transparent", color:isToday?"#fff":"#374151",
                        borderRadius:"50%", width:22, height:22, display:"flex", alignItems:"center", justifyContent:"center" }}>
                        {day}
                      </span>
                    </div>
                    {all.slice(0,3).map((ev,ei)=>(
                      <div key={ei} style={{ fontSize:10, fontWeight:600, padding:"1px 5px", borderRadius:4, marginBottom:2, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis",
                        background: ev._type==="apt" ? (ev.status==="Confirmed"?"#dcfce7":"#fef9c3") : "#dbeafe",
                        color: ev._type==="apt" ? (ev.status==="Confirmed"?"#166534":"#92400e") : "#1e40af" }}>
                        {ev._type==="apt" ? `📅 ${ev.time||""} ${ev.customerName||ev.title||"Appointment"}` : `🔧 ${ev.jobType||ev.id}`}
                      </div>
                    ))}
                    {all.length>3 && <div style={{ fontSize:10, color:"#9ca3af" }}>+{all.length-3} more</div>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Side panel — selected day or upcoming list */}
          <div>
            {selDay && selDayEvents ? (
              <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden" }}>
                <div style={{ background:"#0f4c81", padding:"12px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>
                    {monthNames[calMonth]} {selDay}, {calYear}
                  </span>
                  <button onClick={()=>setSelDay(null)} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.7)", cursor:"pointer", fontSize:16, padding:0 }}>✕</button>
                </div>
                <div style={{ padding:"12px" }}>
                  <button onClick={()=>{
                    const ds=`${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(parseInt(selDay)).padStart(2,"0")}`;
                    openModal("appointment",{date:ds,time:"09:00",duration:60});
                  }} style={{ width:"100%", background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"8px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit", marginBottom:12 }}>
                    ➕ Add Appointment
                  </button>
                  {selDayEvents.all.length===0 && <p style={{ color:"#9ca3af", fontSize:12, textAlign:"center", padding:"1rem 0" }}>No events this day</p>}
                  {selDayEvents.apts.map(a=>(
                    <div key={a.id} style={{ background:"#fef9c3", border:"1px solid #fde68a", borderRadius:8, padding:"10px 12px", marginBottom:8 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                        <div>
                          <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:13 }}>{a.title||a.customerName||"Appointment"}</p>
                          <p style={{ margin:"0 0 2px", fontSize:11, color:"#6b7280" }}>🕐 {a.time||"—"} · {a.duration||60} mins</p>
                          {a.customerName&&<p style={{ margin:"0 0 2px", fontSize:11, color:"#6b7280" }}>👤 {a.customerName}</p>}
                          {a.phone&&<p style={{ margin:"0 0 2px", fontSize:11, color:"#6b7280" }}>📞 {a.phone}</p>}
                          {a.notes&&<p style={{ margin:0, fontSize:11, color:"#92400e", fontStyle:"italic" }}>📝 {a.notes}</p>}
                        </div>
                        <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                          <span style={{ background:a.status==="Confirmed"?"#dcfce7":"#fef9c3", color:a.status==="Confirmed"?"#166534":"#92400e", borderRadius:20, padding:"1px 8px", fontSize:10, fontWeight:700 }}>{a.status||"Scheduled"}</span>
                          <button onClick={()=>openModal("appointment",{...a})} style={{ background:"none", border:"1px solid #d1d5db", borderRadius:6, padding:"3px 8px", cursor:"pointer", fontSize:10, fontFamily:"inherit" }}>✏️</button>
                          <button onClick={()=>{setData(d=>({...d,appointments:(d.appointments||[]).filter(x=>x.id!==a.id)}));showNotif("Appointment deleted");}} style={{ background:"none", border:"1px solid #fca5a5", borderRadius:6, padding:"3px 8px", cursor:"pointer", fontSize:10, color:"#dc2626", fontFamily:"inherit" }}>🗑️</button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {selDayEvents.jobs.map(j=>{
                    const c=getCustomer(j.customerId), v=getVehicle(j.vehicleId);
                    return (
                      <div key={j.id} style={{ background:"#dbeafe", border:"1px solid #93c5fd", borderRadius:8, padding:"10px 12px", marginBottom:8 }}>
                        <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:13, color:"#1e40af" }}>{j.id} — {j.jobType}</p>
                        <p style={{ margin:"0 0 2px", fontSize:11, color:"#6b7280" }}>👤 {c?.name||"—"} · 🚗 {v?.plateNo||"—"}</p>
                        <p style={{ margin:0, fontSize:11, color:"#6b7280" }}>👷 {j.assignedTo||"—"} · <Badge s={j.status}/></p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden" }}>
                <div style={{ background:"#374151", padding:"12px 16px" }}>
                  <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>📋 Upcoming (Next 14 days)</span>
                </div>
                <div style={{ padding:"12px" }}>
                  {(() => {
                    const upcoming = [];
                    for(let i=0;i<14;i++){
                      const d=new Date(today); d.setDate(today.getDate()+i);
                      const ds=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
                      const apts=(data.appointments||[]).filter(a=>a.date===ds);
                      const jobs=data.jobs.filter(j=>j.startDate===ds);
                      if(apts.length||jobs.length) upcoming.push({ds,d,apts,jobs});
                    }
                    if(!upcoming.length) return <p style={{ color:"#9ca3af", fontSize:12, textAlign:"center", padding:"1rem 0" }}>No upcoming events in next 14 days</p>;
                    return upcoming.map(({ds,d,apts,jobs})=>(
                      <div key={ds} style={{ marginBottom:12 }}>
                        <p style={{ margin:"0 0 5px", fontSize:11, fontWeight:700, color:"#374151" }}>
                          {d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}
                        </p>
                        {apts.map(a=><div key={a.id} style={{ fontSize:11, padding:"4px 8px", background:"#fef9c3", borderRadius:6, marginBottom:3 }}>📅 {a.time} — {a.customerName||a.title}</div>)}
                        {jobs.map(j=><div key={j.id} style={{ fontSize:11, padding:"4px 8px", background:"#dbeafe", borderRadius:6, marginBottom:3 }}>🔧 {j.id} — {j.jobType}</div>)}
                      </div>
                    ));
                  })()}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ── TIMESHEET ─────────────────────────────────────────────────
  const renderTimesheet = () => {
    const today2 = new Date().toISOString().split("T")[0];
    const [tsMonth, setTsMonth] = [data._tsMonth || today2.slice(0,7), v=>setData(d=>({...d,_tsMonth:v}))];
    const [tsStaff, setTsStaff] = [data._tsStaff || "all",            v=>setData(d=>({...d,_tsStaff:v}))];

    const attendance = (data.attendance||[]).filter(a => {
      const matchMonth = a.date?.startsWith(tsMonth);
      const matchStaff = tsStaff==="all" || a.staffId===tsStaff;
      return matchMonth && matchStaff;
    });

    const staffList = data.staff.filter(s=>(s.status||"Active")==="Active");

    const getDayAtt = (staffId, date) => (data.attendance||[]).find(a=>a.staffId===staffId && a.date===date);

    const markAttendance = (staffId, date, status) => {
      const existing = getDayAtt(staffId, date);
      if(existing) {
        setData(d=>({...d, attendance:(d.attendance||[]).map(a=>a.id===existing.id?{...a,status}:a)}));
      } else {
        setData(d=>({...d, attendance:[...(d.attendance||[]),{ id:`ATT-${staffId}-${date}`, staffId, date, status, checkIn:"", checkOut:"", hoursWorked:0, notes:"" }]}));
      }
      showNotif(`Attendance marked: ${status}`);
    };

    // Get all days in selected month
    const [yr, mo] = tsMonth.split("-").map(Number);
    const daysInMo = new Date(yr, mo, 0).getDate();
    const allDays  = Array.from({length:daysInMo},(_,i)=>`${tsMonth}-${String(i+1).padStart(2,"0")}`);

    // Stats
    const totalPresent  = attendance.filter(a=>a.status==="Present").length;
    const totalAbsent   = attendance.filter(a=>a.status==="Absent").length;
    const totalLeave    = attendance.filter(a=>a.status==="Leave").length;
    const totalHours    = attendance.reduce((s,a)=>s+(parseFloat(a.hoursWorked)||0),0);

    const attColor = s => s==="Present"?"#16a34a":s==="Absent"?"#dc2626":s==="Leave"?"#d97706":s==="Half Day"?"#0369a1":"#9ca3af";
    const attBg    = s => s==="Present"?"#f0fdf4":s==="Absent"?"#fef2f2":s==="Leave"?"#fef9c3":s==="Half Day"?"#eff6ff":"#f3f4f6";

    return (
      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:"0 0 2px" }}>🕐 Staff Timesheet</h2>
            <p style={{ margin:0, fontSize:13, color:"#6b7280" }}>Daily attendance and hours tracking</p>
          </div>
          <button onClick={()=>openModal("attendance",{ date:today2, staffId:"", status:"Present", checkIn:"08:00", checkOut:"17:00", hoursWorked:9 })}
            style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
            ➕ Log Attendance
          </button>
        </div>

        {/* Filters */}
        <div style={{ display:"flex", gap:10, marginBottom:14, flexWrap:"wrap", alignItems:"flex-end" }}>
          <div>
            <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>Month</label>
            <input type="month" value={tsMonth} onChange={e=>setTsMonth(e.target.value)}
              style={{ padding:"7px 10px", border:"1px solid #d1d5db", borderRadius:7, fontSize:12, fontFamily:"inherit" }}/>
          </div>
          <div>
            <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>Staff</label>
            <select value={tsStaff} onChange={e=>setTsStaff(e.target.value)}
              style={{ padding:"7px 10px", border:"1px solid #d1d5db", borderRadius:7, fontSize:12, fontFamily:"inherit" }}>
              <option value="all">All Staff</option>
              {staffList.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
        </div>

        {/* KPI strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))", gap:10, marginBottom:16 }}>
          {[["✅ Present",totalPresent,"#f0fdf4","#16a34a"],["❌ Absent",totalAbsent,"#fef2f2","#dc2626"],["🏖️ Leave",totalLeave,"#fef9c3","#d97706"],["⏱️ Total Hours",totalHours.toFixed(1),"#eff6ff","#0f4c81"]].map(([l,v,bg,col])=>(
            <div key={l} style={{ background:bg, border:"1px solid #e5e7eb", borderRadius:10, padding:"11px 14px" }}>
              <p style={{ margin:"0 0 3px", fontSize:11, color:"#6b7280" }}>{l}</p>
              <p style={{ margin:0, fontSize:16, fontWeight:700, color:col }}>{v}</p>
            </div>
          ))}
        </div>

        {/* Monthly grid — staff vs days */}
        <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden", marginBottom:16 }}>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
              <thead>
                <tr style={{ background:"#0f4c81" }}>
                  <th style={{ padding:"9px 14px", color:"#fff", fontWeight:600, textAlign:"left", position:"sticky", left:0, background:"#0f4c81", minWidth:130 }}>Staff</th>
                  {allDays.map(d=>{
                    const dayN = parseInt(d.split("-")[2]);
                    const dow  = new Date(d).getDay();
                    const isWknd = dow===5||dow===6; // Fri/Sat = Qatar weekend
                    const isToday3 = d===today2;
                    return <th key={d} style={{ padding:"6px 4px", color: isToday3?"#fbbf24":isWknd?"#94a3b8":"#fff", fontWeight:isToday3?800:600, textAlign:"center", minWidth:32, background:isToday3?"rgba(255,255,255,0.15)":isWknd?"rgba(0,0,0,0.15)":"transparent" }}>{dayN}</th>;
                  })}
                  <th style={{ padding:"9px 10px", color:"#fff", fontWeight:600, textAlign:"center" }}>Present</th>
                  <th style={{ padding:"9px 10px", color:"#fff", fontWeight:600, textAlign:"center" }}>Hours</th>
                </tr>
              </thead>
              <tbody>
                {staffList.map((s,si)=>{
                  const sAtt = (data.attendance||[]).filter(a=>a.staffId===s.id&&a.date?.startsWith(tsMonth));
                  const sPre = sAtt.filter(a=>a.status==="Present"||a.status==="Half Day").length;
                  const sHrs = sAtt.reduce((t,a)=>t+(parseFloat(a.hoursWorked)||0),0);
                  return (
                    <tr key={s.id} style={{ background:si%2===0?"#fff":"#fafafa", borderBottom:"1px solid #f3f4f6" }}>
                      <td style={{ padding:"8px 14px", fontWeight:600, position:"sticky", left:0, background:si%2===0?"#fff":"#fafafa" }}>
                        {s.name}<br/><span style={{ fontSize:10, color:"#9ca3af", fontWeight:400 }}>{s.role}</span>
                      </td>
                      {allDays.map(d=>{
                        const att = getDayAtt(s.id, d);
                        const dow = new Date(d).getDay();
                        const isWknd = dow===5||dow===6;
                        return (
                          <td key={d} style={{ padding:"2px", textAlign:"center", background:isWknd?"#f8fafc":"transparent" }}>
                            <select value={att?.status||""}
                              onChange={e=>markAttendance(s.id,d,e.target.value)}
                              style={{ width:28, padding:"1px", border:`1px solid ${att?attColor(att.status):"#e5e7eb"}`, borderRadius:4, fontSize:9, background:att?attBg(att.status):"#fff", color:att?attColor(att.status):"#9ca3af", cursor:"pointer", textAlign:"center" }}>
                              <option value="">—</option>
                              <option value="Present">P</option>
                              <option value="Absent">A</option>
                              <option value="Leave">L</option>
                              <option value="Half Day">H</option>
                            </select>
                          </td>
                        );
                      })}
                      <td style={{ padding:"8px 10px", textAlign:"center", fontWeight:700, color:"#16a34a" }}>{sPre}</td>
                      <td style={{ padding:"8px 10px", textAlign:"center", fontWeight:700, color:"#0f4c81" }}>{sHrs.toFixed(1)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          {[["P","Present","#16a34a","#f0fdf4"],["A","Absent","#dc2626","#fef2f2"],["L","Leave","#d97706","#fef9c3"],["H","Half Day","#0369a1","#eff6ff"]].map(([code,label,col,bg])=>(
            <div key={code} style={{ display:"flex", alignItems:"center", gap:6, background:bg, border:`1px solid ${col}44`, borderRadius:7, padding:"5px 10px" }}>
              <span style={{ fontWeight:700, fontSize:12, color:col }}>{code}</span>
              <span style={{ fontSize:12, color:"#374151" }}>{label}</span>
            </div>
          ))}
          <span style={{ fontSize:11, color:"#9ca3af", alignSelf:"center" }}>Fri/Sat = Qatar weekend (shaded)</span>
        </div>
      </div>
    );
  };

  const renderStaff = () => {
    const statusColor = {"Active":"#16a34a","On Leave":"#d97706","Resigned":"#6b7280","Terminated":"#dc2626"};
    const statusBg    = {"Active":"#f0fdf4","On Leave":"#fef9c3","Resigned":"#f3f4f6","Terminated":"#fee2e2"};

    const expiryAlert = (date) => {
      if (!date) return null;
      const today = new Date().toISOString().split("T")[0];
      const days  = Math.round((new Date(date)-new Date(today))/864e5);
      if (days < 0) return { label:`EXPIRED ${Math.abs(days)}d ago`, bg:"#fee2e2", col:"#991b1b" };
      if (days <= 60) return { label:`Expires in ${days}d`, bg:"#fef9c3", col:"#92400e" };
      return { label:`✅ ${date}`, bg:"#f0fdf4", col:"#166534" };
    };

    const printStaff = () => printDoc("Staff List",`<h1>Staff Directory</h1><table><tr><th>ID</th><th>Name</th><th>Role</th><th>Phone</th><th>Nationality</th><th>Salary</th><th>Joined</th><th>Contract End</th><th>Passport No</th><th>Passport Expiry</th><th>QID No</th><th>QID Expiry</th></tr>${data.staff.map(s=>`<tr><td>${s.id}</td><td>${s.name}</td><td>${s.role}</td><td>${s.phone||""}</td><td>${s.nationality||""}</td><td>QAR ${s.salary||0}</td><td>${s.joinDate||""}</td><td>${s.contractEnd||""}</td><td>${s.passportNo||""}</td><td>${s.passportExpiry||""}</td><td>${s.qidNo||""}</td><td>${s.qidExpiry||""}</td></tr>`).join("")}</table>`);

    return (
      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:0 }}>Staff Management ({data.staff.length})</h2>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={printStaff} style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>🖨️ Print All</button>
            <button onClick={exportAll} style={{ background:"none", border:"1px solid #16a34a", color:"#16a34a", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>⬇️ Export All Data</button>
            <button onClick={()=>openModal("staff",{})} style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"8px 18px", cursor:"pointer", fontSize:13, fontWeight:600, fontFamily:"inherit" }}>➕ Add Staff</button>
          </div>
        </div>
        <p style={{ fontSize:12, color:"#9ca3af", margin:"0 0 14px" }}>👆 Click any staff card to view full HR details</p>

        <div style={{ display:"grid", gap:12 }}>
          {data.staff.map(s => {
            const jobs      = data.jobs.filter(j => j.assignedTo === s.role);
            const completed = jobs.filter(j => j.status === "Completed").length;
            const active    = jobs.filter(j => !["Completed","Cancelled"].includes(j.status)).length;
            const returned  = jobs.filter(j => j.status === "Cancelled").length;
            const initials  = s.name.split(" ").map(n=>n[0]).join("").toUpperCase().slice(0,2);
            const isOpen    = selectedStaff?.id === s.id;
            const ppExp     = expiryAlert(s.passportExpiry);
            const idExp     = expiryAlert(s.qidExpiry);
            const ctExp     = expiryAlert(s.contractEnd);
            const hasAlert  = [ppExp,idExp,ctExp].some(e=>e&&e.col!=="#166534");

            // ── 3% Service Charge Allocation ───────────────────
            // All completed jobs across the whole workshop (not just this staff's role)
            const allCompletedJobs = data.jobs.filter(j => j.status === "Completed");
            const totalStaffCount  = data.staff.filter(x => (x.status||"Active") === "Active").length || 1;
            // Each job allocates 3% of its service charge, split equally among all active staff
            const allocationRows   = allCompletedJobs.map(j => {
              const jobRevenue   = Number(j.actualCost || j.estimatedCost || 0);
              const totalAlloc   = parseFloat((jobRevenue * 0.03).toFixed(2));          // 3% of job
              const staffShare   = parseFloat((totalAlloc / totalStaffCount).toFixed(2)); // per staff
              return { ...j, jobRevenue, totalAlloc, staffShare };
            });
            const totalEarned  = parseFloat(allocationRows.reduce((s,r) => s + r.staffShare, 0).toFixed(2));
            const totalRevPool = parseFloat(allocationRows.reduce((s,r) => s + r.totalAlloc, 0).toFixed(2));

            return (
              <div key={s.id} style={{ background:"#fff", border:`1px solid ${isOpen?"#0f4c81":"#e5e7eb"}`, borderRadius:13, overflow:"hidden", boxShadow:isOpen?"0 2px 12px rgba(15,76,129,0.10)":"none" }}>
                {/* Summary row */}
                <div onClick={()=>setSelectedStaff(isOpen?null:s)} style={{ padding:"14px 18px", cursor:"pointer", display:"flex", alignItems:"center", gap:14 }}>
                  <div style={{ width:48, height:48, borderRadius:"50%", background:"linear-gradient(135deg,#0f4c81,#1e40af)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:16, color:"#fff", flexShrink:0 }}>{initials}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                      <span style={{ fontWeight:800, fontSize:15 }}>{s.name}</span>
                      <span style={{ background:statusBg[s.status||"Active"], color:statusColor[s.status||"Active"], padding:"2px 9px", borderRadius:20, fontSize:11, fontWeight:700 }}>{s.status||"Active"}</span>
                      {hasAlert && <span style={{ background:"#fee2e2", color:"#dc2626", padding:"1px 7px", borderRadius:20, fontSize:10, fontWeight:700 }}>⚠️ Doc Alert</span>}
                    </div>
                    <p style={{ margin:"2px 0 0", fontSize:13, color:"#6b7280" }}>{s.role} · 📞 {s.phone||"—"} · Joined: {s.joinDate||"—"}</p>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    <p style={{ margin:0, fontWeight:700, fontSize:14, color:"#0f4c81" }}>QAR {Number(s.salary||0).toLocaleString()}/mo</p>
                    <p style={{ margin:"2px 0 0", fontSize:11, color:"#9ca3af" }}>{active} active · {completed} done</p>
                    <p style={{ margin:"2px 0 0", fontSize:11, fontWeight:600, color:"#16a34a" }}>🎁 3% Share: QAR {totalEarned.toFixed(2)}</p>
                  </div>
                </div>

                {/* Expanded HR details */}
                {isOpen && (
                  <div style={{ borderTop:"1px solid #e5e7eb", background:"#f9fafb", padding:"18px" }}>
                    {/* Job Stats */}
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(110px,1fr))", gap:8, marginBottom:18 }}>
                      {[["📋 Total Jobs",jobs.length,"#eff6ff","#0f4c81"],
                        ["✅ Completed",completed,"#f0fdf4","#16a34a"],
                        ["🔧 Active",active,"#faf5ff","#7c3aed"],
                        ["❌ Cancelled",returned,"#fef2f2","#dc2626"],
                        ["🎁 3% Allocation",`QAR ${totalEarned.toFixed(2)}`,"#fef9c3","#92400e"],
                      ].map(([l,v,bg,col])=>(
                        <div key={l} style={{ background:bg, border:"1px solid #e5e7eb", borderRadius:9, padding:"10px 12px", textAlign:"center" }}>
                          <p style={{ margin:"0 0 3px", fontSize:10, color:"#6b7280", fontWeight:600 }}>{l}</p>
                          <p style={{ margin:0, fontWeight:800, fontSize:typeof v==="number"?20:15, color:col }}>{v}</p>
                        </div>
                      ))}
                    </div>

                    {/* Personal Details */}
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
                      {/* Left column */}
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:10, padding:"14px" }}>
                        <h4 style={{ margin:"0 0 10px", fontSize:13, fontWeight:700, color:"#0f4c81" }}>👤 Personal Information</h4>
                        {[["Full Name",s.name],["Nationality",s.nationality||"—"],["Role",s.role],["Status",s.status||"Active"],["Monthly Salary",`QAR ${Number(s.salary||0).toLocaleString()}`],["Date Joined",s.joinDate||"—"],["Contract End",s.contractEnd||"—"],["Vacation Days/Year",`${s.vacationDays||21} days`],["Home Address",s.homeAddress||"—"],["Emergency Contact",s.emergencyContact||"—"],].map(([k,v])=>(
                          <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"5px 0", borderBottom:"1px solid #f3f4f6", fontSize:12 }}>
                            <span style={{ color:"#6b7280" }}>{k}</span><span style={{ fontWeight:500, textAlign:"right", maxWidth:"55%" }}>{v}</span>
                          </div>
                        ))}
                      </div>
                      {/* Right column — Documents */}
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:10, padding:"14px" }}>
                        <h4 style={{ margin:"0 0 10px", fontSize:13, fontWeight:700, color:"#7c3aed" }}>📄 Documents & IDs</h4>
                        {[["Passport No",s.passportNo||"—"],["Passport Expiry",s.passportExpiry||"—",ppExp],["QID Number",s.qidNo||"—"],["QID Expiry",s.qidExpiry||"—",idExp],["Contract End",s.contractEnd||"—",ctExp],["Email",s.email||"—"],].map(([k,v,alert])=>(
                          <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"5px 0", borderBottom:"1px solid #f3f4f6", fontSize:12, alignItems:"center" }}>
                            <span style={{ color:"#6b7280" }}>{k}</span>
                            {alert
                              ? <span style={{ background:alert.bg, color:alert.col, padding:"2px 8px", borderRadius:6, fontSize:10, fontWeight:700 }}>{alert.label}</span>
                              : <span style={{ fontWeight:500 }}>{v}</span>}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recent jobs */}
                    {jobs.slice(-4).reverse().length > 0 && (
                      <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:10, padding:"12px 14px", marginBottom:14 }}>
                        <h4 style={{ margin:"0 0 8px", fontSize:13, fontWeight:700, color:"#374151" }}>🔧 Recent Jobs Assigned</h4>
                        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                          <thead><tr style={{ background:"#f3f4f6" }}>
                            {["Job ID","Type","Status","Customer","Vehicle","Cost"].map(h=><th key={h} style={{ padding:"6px 9px", textAlign:"left", fontWeight:600, color:"#374151" }}>{h}</th>)}
                          </tr></thead>
                          <tbody>
                            {jobs.slice(-4).reverse().map(j=>(
                              <tr key={j.id} style={{ borderBottom:"1px solid #f3f4f6" }}>
                                <td style={{ padding:"6px 9px", color:"#0f4c81", fontWeight:600 }}>{j.id}</td>
                                <td style={{ padding:"6px 9px" }}>{j.jobType}</td>
                                <td style={{ padding:"6px 9px" }}><Badge s={j.status}/></td>
                                <td style={{ padding:"6px 9px" }}>{getCustomer(j.customerId)?.name||"—"}</td>
                                <td style={{ padding:"6px 9px" }}>{getVehicle(j.vehicleId)?.plateNo||"—"}</td>
                                <td style={{ padding:"6px 9px", fontWeight:600 }}>QAR {j.actualCost||j.estimatedCost||0}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* ── 3% Service Charge Allocation ─────────────── */}
                    <div style={{ background:"#fff", border:"2px solid #f59e0b", borderRadius:12, overflow:"hidden", marginBottom:14 }}>
                      {/* Header */}
                      <div style={{ background:"linear-gradient(135deg,#f59e0b,#d97706)", padding:"12px 16px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8 }}>
                        <div>
                          <p style={{ margin:"0 0 2px", fontWeight:800, fontSize:14, color:"#fff" }}>🎁 3% Service Charge Allocation</p>
                          <p style={{ margin:0, fontSize:11, color:"rgba(255,255,255,0.85)" }}>
                            3% of every completed job is shared equally among all {totalStaffCount} active staff members
                          </p>
                        </div>
                        <div style={{ textAlign:"right" }}>
                          <p style={{ margin:"0 0 2px", fontSize:11, color:"rgba(255,255,255,0.8)" }}>Total Pool (3% of all jobs)</p>
                          <p style={{ margin:"0 0 2px", fontSize:17, fontWeight:900, color:"#fff" }}>QAR {totalRevPool.toFixed(2)}</p>
                          <p style={{ margin:0, fontSize:10, color:"rgba(255,255,255,0.8)" }}>÷ {totalStaffCount} staff = QAR {(totalRevPool/totalStaffCount).toFixed(2)} each</p>
                        </div>
                      </div>

                      {/* Summary highlight */}
                      <div style={{ background:"#fef9c3", padding:"10px 16px", borderBottom:"1px solid #fde68a", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                        <p style={{ margin:0, fontSize:13, fontWeight:700, color:"#92400e" }}>
                          {s.name}'s Total Allocation
                        </p>
                        <p style={{ margin:0, fontSize:18, fontWeight:900, color:"#d97706" }}>
                          QAR {totalEarned.toFixed(2)}
                        </p>
                      </div>

                      {/* Per-job breakdown */}
                      {allocationRows.length > 0 ? (
                        <div style={{ maxHeight:260, overflowY:"auto" }}>
                          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                            <thead><tr style={{ background:"#fef3c7", position:"sticky", top:0 }}>
                              {["#","Job ID","Job Type","Customer","Vehicle","Service Charge","3% Pool","Your Share"].map(h=>(
                                <th key={h} style={{ padding:"7px 10px", textAlign:"left", fontWeight:700, color:"#92400e", borderBottom:"1px solid #fde68a" }}>{h}</th>
                              ))}
                            </tr></thead>
                            <tbody>
                              {allocationRows.map((j,i) => (
                                <tr key={j.id} style={{ borderBottom:"1px solid #fef9c3", background:i%2===0?"#fff":"#fffbeb" }}>
                                  <td style={{ padding:"7px 10px", color:"#9ca3af", fontWeight:600 }}>{i+1}</td>
                                  <td style={{ padding:"7px 10px", fontWeight:700, color:"#0f4c81" }}>{j.id}</td>
                                  <td style={{ padding:"7px 10px" }}>{j.jobType}</td>
                                  <td style={{ padding:"7px 10px" }}>{getCustomer(j.customerId)?.name||"—"}</td>
                                  <td style={{ padding:"7px 10px" }}>{getVehicle(j.vehicleId)?.plateNo||"—"}</td>
                                  <td style={{ padding:"7px 10px", fontWeight:600 }}>QAR {j.jobRevenue.toFixed(2)}</td>
                                  <td style={{ padding:"7px 10px", color:"#d97706", fontWeight:600 }}>QAR {j.totalAlloc.toFixed(2)}</td>
                                  <td style={{ padding:"7px 10px", fontWeight:800, color:"#16a34a" }}>QAR {j.staffShare.toFixed(2)}</td>
                                </tr>
                              ))}
                            </tbody>
                            <tfoot>
                              <tr style={{ background:"#fef3c7", borderTop:"2px solid #f59e0b" }}>
                                <td colSpan={5} style={{ padding:"8px 10px", fontWeight:700, fontSize:13, color:"#92400e" }}>TOTALS ({allocationRows.length} jobs)</td>
                                <td style={{ padding:"8px 10px", fontWeight:700, color:"#374151" }}>QAR {allocationRows.reduce((s,r)=>s+r.jobRevenue,0).toFixed(2)}</td>
                                <td style={{ padding:"8px 10px", fontWeight:700, color:"#d97706" }}>QAR {totalRevPool.toFixed(2)}</td>
                                <td style={{ padding:"8px 10px", fontWeight:900, color:"#16a34a", fontSize:14 }}>QAR {totalEarned.toFixed(2)}</td>
                              </tr>
                            </tfoot>
                          </table>
                        </div>
                      ) : (
                        <p style={{ padding:"1.5rem", color:"#9ca3af", fontSize:12, margin:0, textAlign:"center" }}>
                          No completed jobs yet. Allocation will appear once jobs are marked Completed.
                        </p>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                      <button onClick={()=>openModal("staff",{...s})}
                        style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>✏️ Edit Staff</button>
                      <button onClick={()=>printDoc(`Staff — ${s.name}`,`<h1>${s.name}</h1><h2>Personal Details</h2><div class="kv">${[["Role",s.role],["Nationality",s.nationality||"—"],["Salary",`QAR ${s.salary||0}/mo`],["Phone",s.phone||"—"],["Email",s.email||"—"],["Joined",s.joinDate||"—"],["Contract End",s.contractEnd||"—"],["Vacation Days",`${s.vacationDays||21}/year`],["Home Address",s.homeAddress||"—"],["Emergency",s.emergencyContact||"—"]].map(([k,v])=>`<div class="kv-row"><span class="kv-label">${k}</span><span class="kv-val">${v}</span></div>`).join("")}</div><h2>Documents</h2><div class="kv">${[["Passport No",s.passportNo||"—"],["Passport Expiry",s.passportExpiry||"—"],["QID No",s.qidNo||"—"],["QID Expiry",s.qidExpiry||"—"]].map(([k,v])=>`<div class="kv-row"><span class="kv-label">${k}</span><span class="kv-val">${v}</span></div>`).join("")}</div><h2>Job Statistics</h2><div class="kv"><div class="kv-row"><span class="kv-label">Total Jobs</span><span class="kv-val">${jobs.length}</span></div><div class="kv-row"><span class="kv-label">Completed</span><span class="kv-val">${completed}</span></div><div class="kv-row"><span class="kv-label">Active</span><span class="kv-val">${active}</span></div><div class="kv-row"><span class="kv-label">Cancelled</span><span class="kv-val">${returned}</span></div></div>`)}
                        style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>🖨️ Print Profile</button>
                      <button onClick={()=>{setData(d=>({...d,staff:d.staff.filter(x=>x.id!==s.id)}));setSelectedStaff(null);showNotif(`${s.name} removed`);}}
                        style={{ background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>🗑️ Delete</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          {data.staff.length===0 && <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:"3rem", textAlign:"center", color:"#9ca3af" }}>No staff added yet.</div>}
        </div>
      </div>
    );
  };

  const renderModal = () => {
    if (!modal) return null;

    if (modal === "enquiry") {
      const saveEnquiry = () => {
        if (!form.customerName || !form.mobile) return showNotif("Customer name & mobile required","error");
        const today = new Date().toISOString().split("T")[0];
        setData(d => ({
          ...d,
          enquiries: form.id
            ? d.enquiries.map(e => e.id === form.id ? { ...form } : e)
            : [...(d.enquiries||[]), { ...form, id: nextId("ENQ", d.enquiries||[]), date: today, status: form.status||"New", convertedVehicleId: null }]
        }));
        showNotif(form.id ? "Enquiry updated" : "Enquiry recorded ✅");
        closeModal();
      };
      return (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", display:"flex", alignItems:"flex-start", justifyContent:"center", zIndex:1000, paddingTop:24, paddingBottom:24, overflowY:"auto" }}
          onMouseDown={e=>{ if(e.target===e.currentTarget) closeModal(); }}>
          <div style={{ background:"#fff", borderRadius:14, padding:24, width:580, maxWidth:"97vw" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <h3 style={{ margin:0, fontSize:16, fontWeight:700, color:"#0f4c81" }}>{form.id?"Edit Enquiry":"Record New Enquiry"}</h3>
              <button onClick={closeModal} style={{ background:"none", border:"none", cursor:"pointer", fontSize:20, color:"#9ca3af" }}>×</button>
            </div>

            {/* Customer Details */}
            <div style={{ background:"#eff6ff", borderRadius:8, padding:"7px 13px", marginBottom:12, fontSize:12, fontWeight:700, color:"#0f4c81" }}>👤 Customer Details</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:10 }}>
              <InputRow label="Customer Name *">
                <input style={inp} value={form.customerName||""} onChange={e=>setForm(f=>({...f,customerName:e.target.value}))} placeholder="Full name"/>
              </InputRow>
              <InputRow label="Mobile Number *">
                <input style={inp} value={form.mobile||""} onChange={e=>setForm(f=>({...f,mobile:e.target.value}))} placeholder="+974 5XXX XXXX"/>
              </InputRow>
            </div>

            {/* Vehicle Details */}
            <div style={{ background:"#f0fdf4", borderRadius:8, padding:"7px 13px", marginBottom:12, fontSize:12, fontWeight:700, color:"#16a34a" }}>🚗 Vehicle Details</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:10 }}>
              <InputRow label="Vehicle Brand">
                <input style={inp} value={form.vehicleBrand||""} onChange={e=>setForm(f=>({...f,vehicleBrand:e.target.value}))} placeholder="Toyota, BMW…"/>
              </InputRow>
              <InputRow label="Vehicle Model">
                <input style={inp} value={form.vehicleModel||""} onChange={e=>setForm(f=>({...f,vehicleModel:e.target.value}))} placeholder="Land Cruiser…"/>
              </InputRow>
              <InputRow label="Manufacture Year">
                <input style={inp} value={form.manufactureYear||""} onChange={e=>setForm(f=>({...f,manufactureYear:e.target.value}))} placeholder="2022"/>
              </InputRow>
            </div>

            {/* Complaints */}
            <div style={{ background:"#fffbeb", borderRadius:8, padding:"7px 13px", marginBottom:12, fontSize:12, fontWeight:700, color:"#92400e" }}>🔧 Complaints / Issues Reported</div>
            <InputRow label="Describe the vehicle complaints or service required *">
              <textarea style={{ ...inp, height:90, resize:"vertical" }} value={form.complaints||""} onChange={e=>setForm(f=>({...f,complaints:e.target.value}))} placeholder="e.g. Engine noise on startup, AC not cooling, brake squealing, warning light on dashboard, oil leak…"/>
            </InputRow>

            {/* Notes & Status */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              <InputRow label="Internal Notes">
                <input style={inp} value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} placeholder="e.g. Booked for tomorrow 10am"/>
              </InputRow>
              <InputRow label="Status">
                <select style={sel} value={form.status||"New"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
                  {["New","Contacted","Closed"].map(s=><option key={s}>{s}</option>)}
                </select>
              </InputRow>
            </div>

            <div style={{ display:"flex", gap:10, marginTop:18 }}>
              <button onClick={saveEnquiry} style={{ flex:1, background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"11px", cursor:"pointer", fontWeight:700, fontSize:14, fontFamily:"inherit" }}>
                {form.id ? "Update Enquiry" : "Save Enquiry"}
              </button>
              <button onClick={closeModal} style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"11px 20px", cursor:"pointer", fontFamily:"inherit" }}>Cancel</button>
            </div>
          </div>
        </div>
      );
    }

    if (modal === "quotation") {
      const qItems = (form.items || [{desc:"",qty:1,rate:"",total:0,itemId:"",_search:""}]).map(it=>({_search:"",itemId:"", ...it}));
      const setItems = (newItems) => setForm(f=>({...f,items:newItems}));
      const updItem = (idx,field,val) => {
        const items = [...qItems];
        items[idx] = {...items[idx],[field]:val};
        if(field==="qty"||field==="rate"){
          const q=parseFloat(field==="qty"?val:items[idx].qty)||0;
          const r=parseFloat(field==="rate"?val:items[idx].rate)||0;
          items[idx].total=parseFloat((q*r).toFixed(2));
        }
        setItems(items);
      };
      const subTotal = qItems.reduce((s,i)=>s+(parseFloat(i.total)||0),0);
      const loyDisc  = form.loyaltyDiscount||0;
      const grandTotal = parseFloat((subTotal - loyDisc).toFixed(2));
      // Check if customer has loyalty discount
      const custInvs = data.invoices.filter(i=>i.customerId===form.customerId&&i.status==="Paid");
      const custSpend = custInvs.reduce((s,i)=>s+i.total,0);
      const loyPct = settings.loyaltyEnabled ? settings.loyaltyDiscountPct/100 : 0;
      const suggestedDisc = custSpend >= settings.loyaltyMinSpend ? parseFloat((custSpend*loyPct).toFixed(2)) : 0;
      return(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",display:"flex",alignItems:"flex-start",justifyContent:"center",zIndex:1000,paddingTop:20,paddingBottom:20,overflowY:"auto"}}>
          <div style={{background:"#fff",borderRadius:14,padding:24,width:660,maxWidth:"97vw"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h3 style={{margin:0,fontSize:17,fontWeight:700,color:"#0f4c81"}}>{form.id?"Edit Quotation":"New Quotation"}</h3>
              <button onClick={closeModal} style={{background:"none",border:"none",cursor:"pointer",fontSize:20,color:"#9ca3af"}}>×</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
              <InputRow label="Customer *">
                <select style={sel} value={form.customerId||""} onChange={e=>setForm(f=>({...f,customerId:e.target.value,vehicleId:"",loyaltyDiscount:0}))}>
                  <option value="">Select customer</option>
                  {data.customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </InputRow>
              <InputRow label="Vehicle *">
                <select style={sel} value={form.vehicleId||""} onChange={e=>setForm(f=>({...f,vehicleId:e.target.value}))}>
                  <option value="">Select vehicle</option>
                  {data.vehicles.filter(v=>!form.customerId||v.customerId===form.customerId).map(v=><option key={v.id} value={v.id}>{v.plateNo} — {v.make} {v.model}</option>)}
                </select>
              </InputRow>
              <InputRow label="Valid Until">
                <input style={inp} type="date" value={form.validUntil||""} onChange={e=>setForm(f=>({...f,validUntil:e.target.value}))}/>
              </InputRow>
              <InputRow label="Status">
                <select style={sel} value={form.status||"Draft"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
                  {["Draft","Sent","Accepted","Rejected"].map(s=><option key={s}>{s}</option>)}
                </select>
              </InputRow>
            </div>
            {form.customerId && suggestedDisc>0 && (
              <div style={{background:"#fef9c3",border:"1px solid #f59e0b",borderRadius:8,padding:"8px 14px",marginBottom:10,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:12,color:"#92400e",fontWeight:600}}>🏆 Loyalty reward available: {settings.loyaltyDiscountPct}% discount = QAR {suggestedDisc.toFixed(2)}</span>
                <button type="button" onClick={()=>setForm(f=>({...f,loyaltyDiscount:suggestedDisc}))} style={{background:"#f59e0b",color:"#fff",border:"none",borderRadius:6,padding:"4px 12px",cursor:"pointer",fontSize:12,fontWeight:600}}>Apply</button>
              </div>
            )}
            {/* ── Line items with inline search ── */}
            <div style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <label style={{fontSize:13,fontWeight:700,color:"#374151"}}>
                  Line Items <span style={{color:"#9ca3af",fontWeight:400,fontSize:12}}>— type in Description to search inventory</span>
                </label>
                <button type="button" onClick={()=>setItems([...qItems,{desc:"",qty:1,rate:"",total:0,itemId:"",_search:""}])}
                  style={{background:"#eff6ff",color:"#1d4ed8",border:"1px solid #bfdbfe",borderRadius:6,padding:"4px 14px",cursor:"pointer",fontSize:12,fontWeight:600}}>
                  + Add Row
                </button>
              </div>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead><tr style={{background:"#0f4c81"}}>
                  {["#","Item / Search Inventory","Qty","Rate (QAR)","Total (QAR)",""].map(h=>(
                    <th key={h} style={{padding:"8px 8px",color:"#fff",fontWeight:600,textAlign:h==="Item / Search Inventory"?"left":"center",fontSize:12,whiteSpace:"nowrap"}}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>{qItems.map((item,idx)=>{
                  const searchVal = item._search !== undefined ? item._search : item.desc;
                  const matches = searchVal.length > 0
                    ? data.inventory.filter(inv =>
                        inv.item.toLowerCase().includes(searchVal.toLowerCase()) ||
                        (inv.brand||"").toLowerCase().includes(searchVal.toLowerCase()) ||
                        (inv.partNo||"").toLowerCase().includes(searchVal.toLowerCase()) ||
                        (inv.category||"").toLowerCase().includes(searchVal.toLowerCase())
                      )
                    : [];
                  const showDropdown = matches.length > 0 && !item.itemId;
                  return (
                    <tr key={idx} style={{borderBottom:"1px solid #f3f4f6",background:idx%2===0?"#fff":"#fafafa",verticalAlign:"top"}}>
                      <td style={{padding:"10px 8px",textAlign:"center",color:"#9ca3af",fontWeight:700,fontSize:12,width:28}}>{idx+1}</td>
                      <td style={{padding:"3px 5px",position:"relative"}}>
                        {/* If item already selected from inventory, show as a tag */}
                        {item.itemId ? (
                          <div style={{display:"flex",alignItems:"center",gap:6,background:"#f0fdf4",border:"1px solid #86efac",borderRadius:7,padding:"5px 8px"}}>
                            <div style={{flex:1}}>
                              <span style={{fontSize:11,color:"#16a34a",fontWeight:700,display:"block",lineHeight:1.2}}>{data.inventory.find(x=>x.id===item.itemId)?.type==="Service"?"🔧":"🔩"} {item.desc}</span>
                              {data.inventory.find(x=>x.id===item.itemId)?.brand && (
                                <span style={{fontSize:10,color:"#6b7280"}}>{data.inventory.find(x=>x.id===item.itemId)?.brand}</span>
                              )}
                            </div>
                            <button type="button"
                              onClick={()=>{const it=[...qItems];it[idx]={...it[idx],itemId:"",desc:"",rate:"",total:0,_search:""};setItems(it);}}
                              style={{background:"none",border:"none",cursor:"pointer",color:"#6b7280",fontSize:14,padding:0,flexShrink:0}}
                              title="Change item">✕</button>
                          </div>
                        ) : (
                          <div>
                            <input
                              style={{...inp,padding:"6px 8px",fontSize:12,background:showDropdown?"#fff":"#fff"}}
                              value={searchVal}
                              onChange={e=>{
                                const it=[...qItems];
                                it[idx]={...it[idx],_search:e.target.value,desc:e.target.value,itemId:""};
                                setItems(it);
                              }}
                              placeholder="Type to search inventory (item, brand, category…)"
                            />
                            {/* Inline search results dropdown */}
                            {showDropdown && (
                              <div style={{position:"absolute",top:"100%",left:0,right:0,background:"#fff",border:"1px solid #0f4c81",borderRadius:"0 0 9px 9px",zIndex:100,boxShadow:"0 4px 16px rgba(0,0,0,0.12)",maxHeight:200,overflowY:"auto"}}>
                                {matches.map(inv=>(
                                  <div key={inv.id}
                                    onMouseDown={e=>{
                                      e.preventDefault();
                                      const it=[...qItems];
                                      it[idx]={...it[idx],itemId:inv.id,desc:inv.item,rate:inv.salePrice,total:parseFloat((Number(it[idx].qty||1)*Number(inv.salePrice)).toFixed(2)),_search:""};
                                      setItems(it);
                                      // auto-add next row if last
                                      // auto-add next empty row handled by setItems below
                                    }}
                                    style={{padding:"8px 12px",cursor:"pointer",borderBottom:"1px solid #f3f4f6",display:"flex",justifyContent:"space-between",alignItems:"center"}}
                                    onMouseEnter={e=>e.currentTarget.style.background="#eff6ff"}
                                    onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
                                    <div>
                                      <span style={{fontSize:12,fontWeight:600,color:"#111827"}}>{inv.type==="Service"?"🔧 ":"🔩 "}{inv.item}</span>
                                      <span style={{fontSize:10,color:"#9ca3af",marginLeft:6}}>{inv.brand||""} {inv.partNo?"· "+inv.partNo:""} · {inv.category}</span>
                                    </div>
                                    <span style={{fontSize:12,fontWeight:700,color:"#16a34a",flexShrink:0,marginLeft:8}}>QAR {inv.salePrice}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                      <td style={{padding:"3px 5px",width:54}}>
                        <input style={{...inp,padding:"6px 5px",textAlign:"center",fontSize:12}} type="number" min="1"
                          value={item.qty} onChange={e=>updItem(idx,"qty",e.target.value)}/>
                      </td>
                      <td style={{padding:"3px 5px",width:90}}>
                        <input style={{...inp,padding:"6px 7px",textAlign:"right",fontSize:12}} type="number" min="0" step="0.01"
                          value={item.rate} onChange={e=>updItem(idx,"rate",e.target.value)} placeholder="0.00"
                          onBlur={()=>{ if(idx===qItems.length-1&&item.rate&&item.desc) setItems([...qItems,{desc:"",qty:1,rate:"",total:0,itemId:"",_search:""}]); }}/>
                      </td>
                      <td style={{padding:"3px 8px",textAlign:"right",fontWeight:700,color:"#0f4c81",fontSize:13}}>{Number(item.total||0).toFixed(2)}</td>
                      <td style={{width:26,textAlign:"center",verticalAlign:"middle"}}>
                        {qItems.length>1&&<button type="button" onClick={()=>setItems(qItems.filter((_,i)=>i!==idx))} style={{background:"none",border:"none",cursor:"pointer",color:"#ef4444",fontSize:16}}>×</button>}
                      </td>
                    </tr>
                  );
                })}</tbody>
              </table>
              <div style={{background:"#f9fafb",borderRadius:"0 0 8px 8px",padding:"8px 14px"}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:loyDisc>0?4:0}}><span>Subtotal</span><span style={{fontWeight:600}}>QAR {subTotal.toFixed(2)}</span></div>
                {loyDisc>0&&<div style={{display:"flex",justifyContent:"space-between",fontSize:13,color:"#d97706",marginBottom:4}}><span>🏆 Loyalty Discount (10%)</span><span style={{fontWeight:600}}>−QAR {loyDisc.toFixed(2)} <button type="button" onClick={()=>setForm(f=>({...f,loyaltyDiscount:0}))} style={{background:"none",border:"none",cursor:"pointer",color:"#ef4444",fontSize:12,marginLeft:4}}>✕</button></span></div>}
                <div style={{display:"flex",justifyContent:"space-between",fontSize:15,fontWeight:700,color:"#0f4c81",borderTop:"1px solid #e5e7eb",paddingTop:4}}><span>Total (No VAT)</span><span>QAR {grandTotal.toFixed(2)}</span></div>
              </div>
            </div>
            {form.jobId && (
              <div style={{background:"#f5f3ff",border:"1px solid #c4b5fd",borderRadius:8,padding:"9px 13px",marginBottom:10,display:"flex",alignItems:"center",gap:9}}>
                <span style={{fontSize:18}}>📋</span>
                <div>
                  <p style={{margin:"0 0 1px",fontSize:12,fontWeight:700,color:"#7c3aed"}}>From Job Card: {form.jobId}</p>
                  <p style={{margin:0,fontSize:11,color:"#6b7280"}}>Pre-filled with job type, assigned staff and estimated cost</p>
                </div>
              </div>
            )}
            <InputRow label="Notes / Terms"><textarea style={{...inp,height:55,resize:"vertical"}} value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} placeholder="Payment terms, warranty, special notes…"/></InputRow>
            <div style={{display:"flex",gap:10,marginTop:16}}>
              <button onClick={()=>{const total=grandTotal;setForm(f=>({...f,items:qItems,subtotal:subTotal,total,loyaltyDiscount:loyDisc}));saveQuotation();}} style={{flex:1,background:"#0f4c81",color:"#fff",border:"none",borderRadius:8,padding:"10px",cursor:"pointer",fontWeight:700,fontSize:14}}>Save Quotation</button>
              <button onClick={closeModal} style={{background:"none",border:"1px solid #d1d5db",borderRadius:8,padding:"10px 20px",cursor:"pointer"}}>Cancel</button>
            </div>
          </div>
        </div>
      );
    }

    if (modal === "customer") return (
      <ModalWrap title={form.id ? "Edit Customer" : "New Customer"} onSave={saveCustomer} onClose={closeModal}>
        <InputRow label="Full Name *"><input style={inp} value={form.name || ""} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Mohammed Al-Khalid" /></InputRow>
        <InputRow label="Phone *"><input style={inp} value={form.phone || ""} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+974 5XXX XXXX" /></InputRow>
        <InputRow label="Email"><input style={inp} value={form.email || ""} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" /></InputRow>
        <InputRow label="Nationality"><input style={inp} value={form.nationality || ""} onChange={e => setForm(f => ({ ...f, nationality: e.target.value }))} /></InputRow>
        <InputRow label="How did they find us?">
          <select style={sel} value={form.referredBy || ""} onChange={e => setForm(f => ({ ...f, referredBy: e.target.value }))}>
            <option value="">Select source</option>
            {["BNI","Walk-in","Google","Instagram","WhatsApp","Referral - Friend","Referral - Family","Other"].map(s => <option key={s}>{s}</option>)}
          </select>
        </InputRow>
        <InputRow label="Notes"><textarea style={{ ...inp, height: 60, resize: "vertical" }} value={form.notes || ""} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} /></InputRow>
      </ModalWrap>
    );

    if (modal === "vehicle") return (
      <ModalWrap title={form.id ? "Edit Vehicle" : "Register Vehicle"} onSave={saveVehicle} onClose={closeModal}>
        {/* Customer: select existing OR create new inline */}
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", fontSize: 12, color: "#374151", marginBottom: 6, fontWeight: 600 }}>Customer *</label>
          <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
            {[["existing","Select Existing"],["new","Create New Customer"]].map(([v,l]) => (
              <button key={v} type="button"
                onClick={() => setForm(f => ({ ...f, _custMode: v, customerId: v==="new"?"":f.customerId }))}
                style={{ flex:1, padding:"7px 10px", border:`2px solid ${(form._custMode||"existing")===v?"#0f4c81":"#d1d5db"}`, borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontSize:12, fontWeight:(form._custMode||"existing")===v?700:400, background:(form._custMode||"existing")===v?"#eff6ff":"#fff", color:(form._custMode||"existing")===v?"#0f4c81":"#374151" }}>
                {l}
              </button>
            ))}
          </div>
          {(form._custMode||"existing") === "existing" ? (
            <select style={sel} value={form.customerId||""} onChange={e => setForm(f => ({ ...f, customerId: e.target.value }))}>
              <option value="">Select customer</option>
              {data.customers.map(c => <option key={c.id} value={c.id}>{c.name} — {c.phone}</option>)}
            </select>
          ) : (
            <div style={{ background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:8, padding:"10px 12px" }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:8 }}>
                <div>
                  <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>Name *</label>
                  <input style={{...inp, fontSize:12}} placeholder="Customer full name" value={form._newCustName||""} onChange={e => setForm(f=>({...f,_newCustName:e.target.value}))}/>
                </div>
                <div>
                  <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>Phone *</label>
                  <input style={{...inp, fontSize:12}} placeholder="+974 XXXX XXXX" value={form._newCustPhone||""} onChange={e => setForm(f=>({...f,_newCustPhone:e.target.value}))}/>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                <div>
                  <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>Email</label>
                  <input style={{...inp, fontSize:12}} placeholder="email@example.com" value={form._newCustEmail||""} onChange={e => setForm(f=>({...f,_newCustEmail:e.target.value}))}/>
                </div>
                <div>
                  <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>Source</label>
                  <select style={{...sel, fontSize:12}} value={form._newCustRef||""} onChange={e => setForm(f=>({...f,_newCustRef:e.target.value}))}>
                    <option value="">Select</option>
                    {["Walk-in","BNI","Google","Instagram","WhatsApp","Referral","Other"].map(o=><option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <InputRow label="Make *"><input style={inp} value={form.make || ""} onChange={e => setForm(f => ({ ...f, make: e.target.value }))} placeholder="Toyota" /></InputRow>
          <InputRow label="Model"><input style={inp} value={form.model || ""} onChange={e => setForm(f => ({ ...f, model: e.target.value }))} placeholder="Land Cruiser" /></InputRow>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <InputRow label="Year"><input style={inp} value={form.year || ""} onChange={e => setForm(f => ({ ...f, year: e.target.value }))} placeholder="2022" /></InputRow>
          <InputRow label="Color"><input style={inp} value={form.color || ""} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} /></InputRow>
        </div>
        <InputRow label="Plate Number (Qatar) *"><input style={inp} value={form.plateNo || ""} onChange={e => setForm(f => ({ ...f, plateNo: e.target.value }))} placeholder="1234 QAT" /></InputRow>
        <InputRow label="VIN / Chassis Number"><input style={inp} value={form.vin || ""} onChange={e => setForm(f => ({ ...f, vin: e.target.value }))} /></InputRow>
        <InputRow label="Current Mileage (km)"><input style={inp} type="number" value={form.mileage || ""} onChange={e => setForm(f => ({ ...f, mileage: e.target.value }))} /></InputRow>
        <InputRow label="Vehicle Registration Expiry"><input style={inp} type="date" value={form.registrationExpiry || ""} onChange={e => setForm(f => ({ ...f, registrationExpiry: e.target.value }))} /></InputRow>
      </ModalWrap>
    );

    if (modal === "job") return (
      <ModalWrap title={form.id ? "Edit Job Card" : "New Job Card"} onSave={saveJob} onClose={closeModal}>
        <InputRow label="Vehicle *">
          <select style={sel} value={form.vehicleId || ""} onChange={e => setForm(f => ({ ...f, vehicleId: e.target.value }))}>
            <option value="">Select vehicle</option>
            {data.vehicles.map(v => <option key={v.id} value={v.id}>{v.plateNo} — {v.make} {v.model} ({getCustomer(v.customerId)?.name})</option>)}
          </select>
        </InputRow>
        <InputRow label="Job Type *">
          <select style={sel} value={form.jobType || ""} onChange={e => setForm(f => ({ ...f, jobType: e.target.value }))}>
            <option value="">Select type</option>
            {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </InputRow>
        <InputRow label="Assign To">
          <select style={sel} value={form.assignedTo || ""} onChange={e => setForm(f => ({ ...f, assignedTo: e.target.value }))}>
            <option value="">Select staff</option>
            {STAFF_ROLES.map(r => <option key={r}>{r}</option>)}
          </select>
        </InputRow>
        <InputRow label="Status">
          <select style={sel} value={form.status || "Pending"} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
            {["Pending","In Progress","Waiting for Parts","Completed","Cancelled"].map(s => <option key={s}>{s}</option>)}
          </select>
        </InputRow>
        <InputRow label="Priority">
          <select style={sel} value={form.priority || "Normal"} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
            {["Normal","High","Urgent"].map(p => <option key={p}>{p}</option>)}
          </select>
        </InputRow>
        <InputRow label="Description"><textarea style={{ ...inp, height: 70, resize: "vertical" }} value={form.description || ""} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></InputRow>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <InputRow label="Estimated Cost (QAR)"><input style={inp} type="number" value={form.estimatedCost || ""} onChange={e => setForm(f => ({ ...f, estimatedCost: parseFloat(e.target.value) }))} /></InputRow>
          <InputRow label="Start Date"><input style={inp} type="date" value={form.startDate || ""} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} /></InputRow>
        </div>
      </ModalWrap>
    );

    if (modal === "staff") {
      const saveStaff = () => {
        if (!form.name || !form.role) return showNotif("Name and role required","error");
        setData(d=>({...d,staff:form.id?d.staff.map(x=>x.id===form.id?{...form}:x):[...d.staff,{...form,id:nextId("S",d.staff)}]}));
        showNotif(form.id?"Staff updated":"Staff added"); closeModal();
      };
      const SI = { ...inp, fontSize:13 };
      return (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", display:"flex", alignItems:"flex-start", justifyContent:"center", zIndex:1000, paddingTop:20, paddingBottom:20, overflowY:"auto" }}
          onMouseDown={e=>{if(e.target===e.currentTarget)closeModal();}}>
          <div style={{ background:"#fff", borderRadius:14, padding:24, width:680, maxWidth:"97vw" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <h3 style={{ margin:0, fontSize:16, fontWeight:700, color:"#0f4c81" }}>{form.id?"Edit Staff Member":"Add New Staff Member"}</h3>
              <button onClick={closeModal} style={{ background:"none", border:"none", cursor:"pointer", fontSize:20, color:"#9ca3af" }}>×</button>
            </div>

            {/* Section: Basic Info */}
            <div style={{ background:"#eff6ff", borderRadius:9, padding:"8px 14px", marginBottom:12, fontSize:12, fontWeight:700, color:"#0f4c81" }}>👤 Personal Information</div>
            <StaffRow>
              <StaffField label="Full Name *" half><input style={SI} value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="Mohammed Al-Rashid"/></StaffField>
              <StaffField label="Role *" half><select style={{...SI}} value={form.role||""} onChange={e=>setForm(f=>({...f,role:e.target.value}))}>
                <option value="">Select role</option>
                {["Supervisor","Electrician/AC","Mechanic","Cleaner","Driver","Admin","Other"].map(r=><option key={r}>{r}</option>)}
              </select></StaffField>
            </StaffRow>
            <StaffRow>
              <StaffField label="Nationality" half><input style={SI} value={form.nationality||""} onChange={e=>setForm(f=>({...f,nationality:e.target.value}))} placeholder="Indian, Qatari…"/></StaffField>
              <StaffField label="Status" half><select style={SI} value={form.status||"Active"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
                {["Active","On Leave","Resigned","Terminated"].map(s=><option key={s}>{s}</option>)}
              </select></StaffField>
            </StaffRow>
            <StaffRow>
              <StaffField label="Phone" half><input style={SI} value={form.phone||""} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} placeholder="+974 5XXX XXXX"/></StaffField>
              <StaffField label="Email" half><input style={SI} value={form.email||""} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="name@email.com"/></StaffField>
            </StaffRow>
            <StaffField label="Home Address"><input style={SI} value={form.homeAddress||""} onChange={e=>setForm(f=>({...f,homeAddress:e.target.value}))} placeholder="City, Country"/></StaffField>
            <StaffField label="Emergency Contact"><input style={SI} value={form.emergencyContact||""} onChange={e=>setForm(f=>({...f,emergencyContact:e.target.value}))} placeholder="Name — +971 XXXX XXXX"/></StaffField>

            {/* Section: Employment */}
            <div style={{ background:"#f0fdf4", borderRadius:9, padding:"8px 14px", margin:"14px 0 12px", fontSize:12, fontWeight:700, color:"#166534" }}>💼 Employment Details</div>
            <StaffRow>
              <StaffField label="Monthly Salary (QAR)" half><input style={SI} type="number" value={form.salary||""} onChange={e=>setForm(f=>({...f,salary:parseFloat(e.target.value)||0}))}/></StaffField>
              <StaffField label="Vacation Days / Year" half><input style={SI} type="number" value={form.vacationDays||21} onChange={e=>setForm(f=>({...f,vacationDays:parseInt(e.target.value)||21}))}/></StaffField>
            </StaffRow>
            <StaffRow>
              <StaffField label="Date of Joining" half><input style={SI} type="date" value={form.joinDate||""} onChange={e=>setForm(f=>({...f,joinDate:e.target.value}))}/></StaffField>
              <StaffField label="Contract End Date" half><input style={SI} type="date" value={form.contractEnd||""} onChange={e=>setForm(f=>({...f,contractEnd:e.target.value}))}/></StaffField>
            </StaffRow>

            {/* Section: Documents */}
            <div style={{ background:"#faf5ff", borderRadius:9, padding:"8px 14px", margin:"14px 0 12px", fontSize:12, fontWeight:700, color:"#6d28d9" }}>📄 Documents & IDs</div>
            <StaffRow>
              <StaffField label="Passport Number" half><input style={SI} value={form.passportNo||""} onChange={e=>setForm(f=>({...f,passportNo:e.target.value}))} placeholder="A12345678"/></StaffField>
              <StaffField label="Passport Expiry Date" half><input style={SI} type="date" value={form.passportExpiry||""} onChange={e=>setForm(f=>({...f,passportExpiry:e.target.value}))}/></StaffField>
            </StaffRow>
            <StaffRow>
              <StaffField label="QID Number" half><input style={SI} value={form.qidNo||""} onChange={e=>setForm(f=>({...f,qidNo:e.target.value}))} placeholder="28XXXXXXXXX"/></StaffField>
              <StaffField label="QID Expiry Date" half><input style={SI} type="date" value={form.qidExpiry||""} onChange={e=>setForm(f=>({...f,qidExpiry:e.target.value}))}/></StaffField>
            </StaffRow>

            <div style={{ display:"flex", gap:10, marginTop:20 }}>
              <button onClick={saveStaff} style={{ flex:1, background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"10px", cursor:"pointer", fontWeight:700, fontSize:14, fontFamily:"inherit" }}>
                {form.id?"Update Staff":"Save Staff Member"}
              </button>
              <button onClick={closeModal} style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"10px 20px", cursor:"pointer", fontFamily:"inherit" }}>Cancel</button>
            </div>
          </div>
        </div>
      );
    }

    if (modal === "expense") return (
      <ModalWrap title={form.id ? "Edit Expense" : "Record Expense"} onSave={saveExpense} onClose={closeModal}>
        <InputRow label="Category">
          <select style={sel} value={form.category || ""} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
            <option value="">Select category</option>
            {EXPENSE_CATS.map(c => <option key={c}>{c}</option>)}
          </select>
        </InputRow>
        <InputRow label="Description *"><input style={inp} value={form.description || ""} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></InputRow>
        <InputRow label="Amount (QAR) *"><input style={inp} type="number" value={form.amount || ""} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} /></InputRow>
        <InputRow label="Date"><input style={inp} type="date" value={form.date || ""} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} /></InputRow>
        <InputRow label="Payment Method">
          <select style={sel} value={form.paidBy || ""} onChange={e => setForm(f => ({ ...f, paidBy: e.target.value }))}>
            {["Cash","Bank Transfer","Cheque","Card"].map(m => <option key={m}>{m}</option>)}
          </select>
        </InputRow>
      </ModalWrap>
    );

    if (modal === "invoice") {
      const iItems = (form.items || [{desc:"",qty:1,rate:"",total:0,itemId:"",_search:""}]).map(it=>({_search:"",itemId:"", ...it}));
      const setIItems = (newItems) => setForm(f=>({...f,items:newItems}));
      const updIItem = (idx,field,val) => {
        const items=[...iItems]; items[idx]={...items[idx],[field]:val};
        if(field==="qty"||field==="rate"){const q=parseFloat(field==="qty"?val:items[idx].qty)||0;const r=parseFloat(field==="rate"?val:items[idx].rate)||0;items[idx].total=parseFloat((q*r).toFixed(2));}
        setIItems(items);
      };
      const iSubTotal   = iItems.reduce((s,i)=>s+(parseFloat(i.total)||0),0);
      const iLoyDisc    = form.loyaltyDiscount||0;
      const iGenDisc    = form.generalDiscount||0;  // manual discount
      const iGrandTotal = parseFloat((iSubTotal - iLoyDisc - iGenDisc).toFixed(2));
      const custInvs  = data.invoices.filter(i=>i.customerId===form.customerId&&i.status==="Paid");
      const custSpend = custInvs.reduce((s,i)=>s+i.total,0);
      const suggestedDisc = parseFloat((custSpend*0.10).toFixed(2));
      return(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",display:"flex",alignItems:"flex-start",justifyContent:"center",zIndex:1000,paddingTop:20,paddingBottom:20,overflowY:"auto"}}>
          <div style={{background:"#fff",borderRadius:14,padding:24,width:660,maxWidth:"97vw"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h3 style={{margin:0,fontSize:17,fontWeight:700,color:"#0f4c81"}}>{form.id?"Edit Invoice":"New Invoice"}</h3>
              <button onClick={closeModal} style={{background:"none",border:"none",cursor:"pointer",fontSize:20,color:"#9ca3af"}}>×</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
              <InputRow label="Customer *">
                <select style={sel} value={form.customerId||""} onChange={e=>setForm(f=>({...f,customerId:e.target.value,vehicleId:"",loyaltyDiscount:0}))}>
                  <option value="">Select customer</option>
                  {data.customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </InputRow>
              <InputRow label="Vehicle *">
                <select style={sel} value={form.vehicleId||""} onChange={e=>setForm(f=>({...f,vehicleId:e.target.value}))}>
                  <option value="">Select vehicle</option>
                  {data.vehicles.filter(v=>!form.customerId||v.customerId===form.customerId).map(v=><option key={v.id} value={v.id}>{v.plateNo} — {v.make} {v.model}</option>)}
                </select>
              </InputRow>
              <InputRow label="Invoice Date">
                <input style={inp} type="date" value={form.date||new Date().toISOString().split("T")[0]} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/>
              </InputRow>
              <InputRow label="Payment Method">
                <select style={sel} value={form.paymentMethod||""} onChange={e=>setForm(f=>({...f,paymentMethod:e.target.value}))}>
                  <option value="">Select method</option>
                  {["Cash","Card","Bank Transfer","Cheque"].map(m=><option key={m}>{m}</option>)}
                </select>
              </InputRow>
              <InputRow label="Due Date">
                <input style={inp} type="date" value={form.dueDate||""} onChange={e=>setForm(f=>({...f,dueDate:e.target.value}))}/>
              </InputRow>
              <InputRow label="Status">
                <select style={sel} value={form.status||"Unpaid"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
                  {["Unpaid","Paid","Partial"].map(s=><option key={s}>{s}</option>)}
                </select>
              </InputRow>
            </div>
            {form.customerId && suggestedDisc>0 && (
              <div style={{background:"#fef9c3",border:"1px solid #f59e0b",borderRadius:8,padding:"8px 14px",marginBottom:10,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:12,color:"#92400e",fontWeight:600}}>🏆 Loyalty reward available: {settings.loyaltyDiscountPct}% discount = QAR {suggestedDisc.toFixed(2)}</span>
                <button type="button" onClick={()=>setForm(f=>({...f,loyaltyDiscount:suggestedDisc}))} style={{background:"#f59e0b",color:"#fff",border:"none",borderRadius:6,padding:"4px 12px",cursor:"pointer",fontSize:12,fontWeight:600}}>Apply 10%</button>
              </div>
            )}
            <div style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <label style={{fontSize:13,fontWeight:700,color:"#374151"}}>
                  Line Items <span style={{color:"#9ca3af",fontWeight:400,fontSize:12}}>— type to search inventory</span>
                </label>
                <button type="button" onClick={()=>setIItems([...iItems,{desc:"",qty:1,rate:"",total:0,itemId:"",_search:""}])}
                  style={{background:"#eff6ff",color:"#1d4ed8",border:"1px solid #bfdbfe",borderRadius:6,padding:"4px 14px",cursor:"pointer",fontSize:12,fontWeight:600}}>
                  + Add Row
                </button>
              </div>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead><tr style={{background:"#0f4c81"}}>
                  {["#","Item / Search Inventory","Qty","Rate (QAR)","Total (QAR)",""].map(h=>(
                    <th key={h} style={{padding:"8px 8px",color:"#fff",fontWeight:600,textAlign:h==="Item / Search Inventory"?"left":"center",fontSize:12,whiteSpace:"nowrap"}}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>{iItems.map((item,idx)=>{
                  const searchVal = item._search !== undefined ? item._search : item.desc;
                  const matches = searchVal.length > 0
                    ? data.inventory.filter(inv =>
                        inv.item.toLowerCase().includes(searchVal.toLowerCase()) ||
                        (inv.brand||"").toLowerCase().includes(searchVal.toLowerCase()) ||
                        (inv.partNo||"").toLowerCase().includes(searchVal.toLowerCase()) ||
                        (inv.category||"").toLowerCase().includes(searchVal.toLowerCase())
                      )
                    : [];
                  const showDropdown = matches.length > 0 && !item.itemId;
                  return (
                    <tr key={idx} style={{borderBottom:"1px solid #f3f4f6",background:idx%2===0?"#fff":"#fafafa",verticalAlign:"top"}}>
                      <td style={{padding:"10px 8px",textAlign:"center",color:"#9ca3af",fontWeight:700,fontSize:12,width:28}}>{idx+1}</td>
                      <td style={{padding:"3px 5px",position:"relative"}}>
                        {item.itemId ? (
                          <div style={{display:"flex",alignItems:"center",gap:6,background:"#f0fdf4",border:"1px solid #86efac",borderRadius:7,padding:"5px 8px"}}>
                            <div style={{flex:1}}>
                              <span style={{fontSize:11,color:"#16a34a",fontWeight:700,display:"block",lineHeight:1.2}}>{data.inventory.find(x=>x.id===item.itemId)?.type==="Service"?"🔧":"🔩"} {item.desc}</span>
                              {data.inventory.find(x=>x.id===item.itemId)?.brand && (
                                <span style={{fontSize:10,color:"#6b7280"}}>{data.inventory.find(x=>x.id===item.itemId)?.brand}</span>
                              )}
                            </div>
                            <button type="button"
                              onClick={()=>{const it=[...iItems];it[idx]={...it[idx],itemId:"",desc:"",rate:"",total:0,_search:""};setIItems(it);}}
                              style={{background:"none",border:"none",cursor:"pointer",color:"#6b7280",fontSize:14,padding:0,flexShrink:0}}
                              title="Change item">✕</button>
                          </div>
                        ) : (
                          <div>
                            <input
                              style={{...inp,padding:"6px 8px",fontSize:12}}
                              value={searchVal}
                              onChange={e=>{
                                const it=[...iItems];
                                it[idx]={...it[idx],_search:e.target.value,desc:e.target.value,itemId:""};
                                setIItems(it);
                              }}
                              placeholder="Type to search inventory (item, brand, category…)"
                            />
                            {showDropdown && (
                              <div style={{position:"absolute",top:"100%",left:0,right:0,background:"#fff",border:"1px solid #0f4c81",borderRadius:"0 0 9px 9px",zIndex:100,boxShadow:"0 4px 16px rgba(0,0,0,0.12)",maxHeight:200,overflowY:"auto"}}>
                                {matches.map(inv=>(
                                  <div key={inv.id}
                                    onMouseDown={e=>{
                                      e.preventDefault();
                                      const it=[...iItems];
                                      it[idx]={...it[idx],itemId:inv.id,desc:inv.item,rate:inv.salePrice,total:parseFloat((Number(it[idx].qty||1)*Number(inv.salePrice)).toFixed(2)),_search:""};
                                      const isLast = idx === it.length - 1;
                                      const updated = isLast ? [...it, {desc:"",qty:1,rate:"",total:0,itemId:"",_search:""}] : it;
                                      setIItems(updated);
                                    }}
                                    style={{padding:"8px 12px",cursor:"pointer",borderBottom:"1px solid #f3f4f6",display:"flex",justifyContent:"space-between",alignItems:"center"}}
                                    onMouseEnter={e=>e.currentTarget.style.background="#eff6ff"}
                                    onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
                                    <div>
                                      <span style={{fontSize:12,fontWeight:600,color:"#111827"}}>{inv.type==="Service"?"🔧 ":"🔩 "}{inv.item}</span>
                                      <span style={{fontSize:10,color:"#9ca3af",marginLeft:6}}>{inv.brand||""} {inv.partNo?"· "+inv.partNo:""} · {inv.category}</span>
                                    </div>
                                    <span style={{fontSize:12,fontWeight:700,color:"#16a34a",flexShrink:0,marginLeft:8}}>QAR {inv.salePrice}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                      <td style={{padding:"3px 5px",width:54}}>
                        <input style={{...inp,padding:"6px 5px",textAlign:"center",fontSize:12}} type="number" min="1"
                          value={item.qty} onChange={e=>updIItem(idx,"qty",e.target.value)}/>
                      </td>
                      <td style={{padding:"3px 5px",width:90}}>
                        <input style={{...inp,padding:"6px 7px",textAlign:"right",fontSize:12}} type="number" min="0" step="0.01"
                          value={item.rate} onChange={e=>updIItem(idx,"rate",e.target.value)} placeholder="0.00"
                          onBlur={()=>{ if(idx===iItems.length-1&&item.rate&&item.desc) setIItems([...iItems,{desc:"",qty:1,rate:"",total:0,itemId:"",_search:""}]); }}/>
                      </td>
                      <td style={{padding:"3px 8px",textAlign:"right",fontWeight:700,color:"#0f4c81",fontSize:13}}>{Number(item.total||0).toFixed(2)}</td>
                      <td style={{width:26,textAlign:"center",verticalAlign:"middle"}}>
                        {iItems.length>1&&<button type="button" onClick={()=>setIItems(iItems.filter((_,i)=>i!==idx))} style={{background:"none",border:"none",cursor:"pointer",color:"#ef4444",fontSize:16}}>×</button>}
                      </td>
                    </tr>
                  );
                })}</tbody>
              </table>
              <div style={{background:"#f8fafc",border:"1px solid #e5e7eb",borderRadius:"0 0 10px 10px",overflow:"hidden"}}>

                {/* Sub-total row */}
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 14px",borderBottom:"1px solid #f3f4f6"}}>
                  <span style={{fontSize:13,color:"#6b7280"}}>Sub-total</span>
                  <span style={{fontSize:13,fontWeight:600,color:"#374151"}}>QAR {iSubTotal.toFixed(2)}</span>
                </div>

                {/* Loyalty discount row */}
                {iLoyDisc>0&&(
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 14px",borderBottom:"1px solid #fde68a",background:"#fffbeb"}}>
                    <span style={{fontSize:13,color:"#d97706",fontStyle:"italic"}}>🏆 Loyalty Discount</span>
                    <span style={{fontSize:13,fontWeight:600,color:"#d97706",display:"flex",alignItems:"center",gap:8}}>
                      − QAR {iLoyDisc.toFixed(2)}
                      <button type="button" onClick={()=>setForm(f=>({...f,loyaltyDiscount:0}))}
                        style={{background:"none",border:"none",cursor:"pointer",color:"#ef4444",fontSize:13,padding:0,lineHeight:1}}>✕</button>
                    </span>
                  </div>
                )}

                {/* ── General Discount ── */}
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 14px",borderBottom:"1px solid #f3f4f6",background:iGenDisc>0?"#fdf4ff":"transparent"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:13,color:iGenDisc>0?"#7c3aed":"#6b7280",fontWeight:iGenDisc>0?600:400}}>🏷️ Discount</span>
                    <div style={{display:"flex",alignItems:"center",gap:4,background:"#f3f4f6",borderRadius:6,padding:"2px 6px"}}>
                      <input type="number" min="0" max="100" step="1"
                        value={form._discPct||0}
                        onChange={e=>{
                          const pct=Math.min(100,Math.max(0,parseFloat(e.target.value)||0));
                          const amt=parseFloat((iSubTotal*pct/100).toFixed(2));
                          setForm(f=>({...f,_discPct:pct,generalDiscount:amt}));
                        }}
                        style={{width:44,border:"none",background:"transparent",fontSize:12,fontFamily:"inherit",textAlign:"center",outline:"none",color:"#374151"}}
                        placeholder="0"
                      />
                      <span style={{fontSize:11,color:"#6b7280"}}>%</span>
                      <span style={{fontSize:11,color:"#d1d5db",margin:"0 3px"}}>|</span>
                      <input type="number" min="0" step="0.01"
                        value={form.generalDiscount||""}
                        onChange={e=>{
                          const amt=Math.max(0,parseFloat(e.target.value)||0);
                          const pct=iSubTotal>0?parseFloat((amt/iSubTotal*100).toFixed(1)):0;
                          setForm(f=>({...f,generalDiscount:amt,_discPct:pct}));
                        }}
                        style={{width:70,border:"none",background:"transparent",fontSize:12,fontFamily:"inherit",textAlign:"right",outline:"none",color:"#374151"}}
                        placeholder="QAR"
                      />
                    </div>
                  </div>
                  <span style={{fontSize:13,fontWeight:600,color:iGenDisc>0?"#7c3aed":"#9ca3af"}}>
                    {iGenDisc>0?`− QAR ${iGenDisc.toFixed(2)}`:"—"}
                  </span>
                </div>

                {/* ── INVOICE TOTAL ── */}
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 14px",borderBottom:"2px solid #0f4c81",background:"#eff6ff"}}>
                  <span style={{fontSize:14,fontWeight:800,color:"#0f4c81",letterSpacing:0.3}}>INVOICE TOTAL</span>
                  <span style={{fontSize:16,fontWeight:900,color:"#0f4c81"}}>QAR {iGrandTotal.toFixed(2)}</span>
                </div>

                {/* ── AMOUNT PAID — editable input ── */}
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 14px",borderBottom:"1px solid #d1fae5",background:"#f0fdf4"}}>
                  <div>
                    <span style={{fontSize:13,fontWeight:700,color:"#166534"}}>Amount Paid</span>
                    <span style={{fontSize:11,color:"#6b7280",marginLeft:8}}>enter payment received</span>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <span style={{fontSize:12,color:"#166534",fontWeight:600}}>QAR</span>
                    <input
                      type="number" min="0" step="0.01"
                      value={form.paid||""}
                      onChange={e=>setForm(f=>({...f,paid:parseFloat(e.target.value)||0}))}
                      placeholder="0.00"
                      style={{width:110,padding:"5px 10px",border:"2px solid #86efac",borderRadius:7,fontSize:14,fontWeight:700,color:"#166534",textAlign:"right",fontFamily:"inherit",outline:"none",background:"#fff"}}
                    />
                  </div>
                </div>

                {/* ── BALANCE DUE / PAID IN FULL ── */}
                {(() => {
                  const bal = parseFloat((iGrandTotal - (form.paid||0)).toFixed(2));
                  return bal > 0 ? (
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 14px",borderTop:"2px solid #dc2626",background:"#fef2f2"}}>
                      <span style={{fontSize:14,fontWeight:900,color:"#991b1b",letterSpacing:0.3}}>BALANCE DUE</span>
                      <span style={{fontSize:16,fontWeight:900,color:"#dc2626"}}>QAR {bal.toFixed(2)}</span>
                    </div>
                  ) : (
                    <div style={{padding:"10px 14px",borderTop:"2px solid #16a34a",background:"#f0fdf4",textAlign:"center"}}>
                      <span style={{border:"2px solid #16a34a",borderRadius:6,padding:"3px 18px",color:"#16a34a",fontWeight:900,fontSize:12,letterSpacing:2}}>✓ PAID IN FULL</span>
                    </div>
                  );
                })()}

              </div>
            </div>
            <InputRow label="Notes"><textarea style={{...inp,height:50,resize:"vertical"}} value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} placeholder="Notes, payment terms…"/></InputRow>
            <div style={{display:"flex",gap:10,marginTop:16}}>
              <button onClick={()=>saveInvoice(iItems)} style={{flex:1,background:"#0f4c81",color:"#fff",border:"none",borderRadius:8,padding:"10px",cursor:"pointer",fontWeight:700,fontSize:14}}>Save Invoice</button>
              <button onClick={closeModal} style={{background:"none",border:"1px solid #d1d5db",borderRadius:8,padding:"10px 20px",cursor:"pointer"}}>Cancel</button>
            </div>
          </div>
        </div>
      );
    }

    if (modal === "inventoryItem") {
      const INV_CATS = ["Lubricants","Spare Parts","Electrical","Brake","AC","Tyres","Labour","Consumables","Tools","Other"];
      const isService = (form.type||"Part") === "Service";
      return (
        <ModalWrap title={form.id?(isService?"Edit Service":"Edit Part"):(isService?"Add Service":"Add Part")} onSave={()=>{
          if (!form.item) return showNotif("Item name required","error");
          setData(d=>({...d,inventory:form.id?d.inventory.map(x=>x.id===form.id?{...form}:x):[...d.inventory,{...form,id:nextId("IN",d.inventory),qty:parseInt(form.qty)||0,minQty:parseInt(form.minQty)||0}]}));
          showNotif(form.id?"Item updated":"Item added"); closeModal();
        }} onClose={closeModal}>
          {/* Part / Service toggle */}
          <div style={{ display:"flex", gap:6, marginBottom:14 }}>
            {[["Part","🔩 Part"],["Service","🔧 Service"]].map(([v,l]) => (
              <button key={v} type="button" onClick={()=>setForm(f=>({...f,type:v,unitCost:v==="Service"?0:f.unitCost||""}))}
                style={{ flex:1, padding:"8px", border:`2px solid ${(form.type||"Part")===v?"#0f4c81":"#e5e7eb"}`, borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:(form.type||"Part")===v?700:400, background:(form.type||"Part")===v?"#eff6ff":"#fff", color:(form.type||"Part")===v?"#0f4c81":"#6b7280" }}>
                {l}
              </button>
            ))}
          </div>
          {!isService && (
            <InputRow label="Brand">
              <input style={inp} value={form.brand||""} onChange={e=>setForm(f=>({...f,brand:e.target.value}))} placeholder="Castrol, NGK, Brembo…"/>
            </InputRow>
          )}
          <InputRow label="Item / Description *">
            <input style={inp} value={form.item||""} onChange={e=>setForm(f=>({...f,item:e.target.value}))} placeholder={isService?"e.g. General Service Labour":"e.g. Engine Oil 5W-30 4L"}/>
          </InputRow>
          <InputRow label="Part No / SKU">
            <input style={inp} value={form.partNo||""} onChange={e=>setForm(f=>({...f,partNo:e.target.value}))} placeholder={isService?"SVC-001":"EO-5W30-4L"}/>
          </InputRow>
          <InputRow label="Category">
            <select style={sel} value={form.category||""} onChange={e=>setForm(f=>({...f,category:e.target.value}))}>
              <option value="">Select category</option>
              {INV_CATS.map(c=><option key={c}>{c}</option>)}
            </select>
          </InputRow>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <InputRow label="Sale Price (QAR) *">
              <input style={inp} type="number" min="0" step="0.01" value={form.salePrice||""} onChange={e=>setForm(f=>({...f,salePrice:parseFloat(e.target.value)||0}))} placeholder="0.00"/>
            </InputRow>
            {!isService && (
              <InputRow label="Unit Cost (QAR)">
                <input style={inp} type="number" min="0" step="0.01" value={form.unitCost||""} onChange={e=>setForm(f=>({...f,unitCost:parseFloat(e.target.value)||0}))} placeholder="0.00"/>
              </InputRow>
            )}
          </div>
          {!isService && (
            <div style={{ background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:9, padding:"12px 14px", marginTop:4 }}>
              <p style={{ margin:"0 0 10px", fontSize:12, fontWeight:700, color:"#374151" }}>📦 Stock Control</p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                <InputRow label="Current Stock (units)">
                  <input style={inp} type="number" min="0" value={form.qty||0} onChange={e=>setForm(f=>({...f,qty:parseInt(e.target.value)||0}))} placeholder="0"/>
                </InputRow>
                <InputRow label="Reorder Level" hint="Alert when stock falls below this">
                  <input style={inp} type="number" min="0" value={form.minQty||0} onChange={e=>setForm(f=>({...f,minQty:parseInt(e.target.value)||0}))} placeholder="5"/>
                </InputRow>
              </div>
              {(form.qty||0) <= (form.minQty||0) && (form.qty||0) >= 0 && (form.minQty||0) > 0 && (
                <p style={{ margin:"8px 0 0", fontSize:11, color:"#dc2626", fontWeight:600 }}>⚠️ Stock is at or below reorder level</p>
              )}
              <p style={{ margin:"8px 0 0", fontSize:11, color:"#6b7280" }}>
                Stock value: <b>QAR {((form.qty||0)*(form.unitCost||0)).toFixed(2)}</b>
              </p>
            </div>
          )}
        </ModalWrap>
      );
    }

    // ── Appointment modal ────────────────────────────────────────
    if (modal === "appointment") return (
      <ModalWrap title={form.id?"Edit Appointment":"New Appointment"} onSave={()=>{
        if(!form.date||!form.customerName) return showNotif("Date and customer name required","error");
        if(form.id){
          setData(d=>({...d,appointments:(d.appointments||[]).map(a=>a.id===form.id?{...form}:a)}));
          showNotif("Appointment updated");
        } else {
          setData(d=>({...d,appointments:[...(d.appointments||[]),{...form,id:`APT${String((d.appointments||[]).length+1).padStart(3,"0")}`}]}));
          showNotif("Appointment booked!");
        }
        closeModal();
      }} onClose={closeModal}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          <InputRow label="Date *"><input style={inp} type="date" value={form.date||""} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></InputRow>
          <InputRow label="Time"><input style={inp} type="time" value={form.time||"09:00"} onChange={e=>setForm(f=>({...f,time:e.target.value}))}/></InputRow>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          <InputRow label="Duration (minutes)"><input style={inp} type="number" min="15" step="15" value={form.duration||60} onChange={e=>setForm(f=>({...f,duration:parseInt(e.target.value)||60}))}/></InputRow>
          <InputRow label="Status">
            <select style={sel} value={form.status||"Scheduled"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
              {["Scheduled","Confirmed","Cancelled","Completed"].map(s=><option key={s}>{s}</option>)}
            </select>
          </InputRow>
        </div>
        <InputRow label="Customer Name *"><input style={inp} value={form.customerName||""} onChange={e=>setForm(f=>({...f,customerName:e.target.value}))} placeholder="Customer full name"/></InputRow>
        <InputRow label="Phone"><input style={inp} value={form.phone||""} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} placeholder="+974 XXXX XXXX"/></InputRow>
        <InputRow label="Service / Title"><input style={inp} value={form.title||""} onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder="e.g. AC Service, General Inspection"/></InputRow>
        <InputRow label="Assigned To">
          <select style={sel} value={form.assignedTo||""} onChange={e=>setForm(f=>({...f,assignedTo:e.target.value}))}>
            <option value="">Select staff</option>
            {data.staff.map(s=><option key={s.id} value={s.role}>{s.name} — {s.role}</option>)}
          </select>
        </InputRow>
        <InputRow label="Notes"><textarea style={{...inp,height:50,resize:"vertical"}} value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} placeholder="Special instructions, vehicle details…"/></InputRow>
      </ModalWrap>
    );

    // ── Attendance modal ─────────────────────────────────────────
    if (modal === "attendance") return (
      <ModalWrap title="Log Attendance" onSave={()=>{
        if(!form.staffId||!form.date) return showNotif("Staff and date required","error");
        const existing = (data.attendance||[]).find(a=>a.staffId===form.staffId&&a.date===form.date);
        if(existing){
          setData(d=>({...d,attendance:(d.attendance||[]).map(a=>a.id===existing.id?{...existing,...form,id:existing.id}:a)}));
          showNotif("Attendance updated");
        } else {
          setData(d=>({...d,attendance:[...(d.attendance||[]),{...form,id:`ATT-${form.staffId}-${form.date}`}]}));
          showNotif("Attendance logged");
        }
        closeModal();
      }} onClose={closeModal}>
        <InputRow label="Staff Member *">
          <select style={sel} value={form.staffId||""} onChange={e=>setForm(f=>({...f,staffId:e.target.value}))}>
            <option value="">Select staff</option>
            {data.staff.map(s=><option key={s.id} value={s.id}>{s.name} — {s.role}</option>)}
          </select>
        </InputRow>
        <InputRow label="Date *"><input style={inp} type="date" value={form.date||""} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/></InputRow>
        <InputRow label="Status">
          <select style={sel} value={form.status||"Present"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
            {["Present","Absent","Leave","Half Day"].map(s=><option key={s}>{s}</option>)}
          </select>
        </InputRow>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
          <InputRow label="Check In"><input style={inp} type="time" value={form.checkIn||"08:00"} onChange={e=>setForm(f=>({...f,checkIn:e.target.value}))}/></InputRow>
          <InputRow label="Check Out"><input style={inp} type="time" value={form.checkOut||"17:00"} onChange={e=>setForm(f=>({...f,checkOut:e.target.value}))}/></InputRow>
          <InputRow label="Hours Worked"><input style={inp} type="number" min="0" step="0.5" value={form.hoursWorked||9} onChange={e=>setForm(f=>({...f,hoursWorked:parseFloat(e.target.value)||0}))}/></InputRow>
        </div>
        <InputRow label="Notes"><input style={inp} value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} placeholder="Reason for absence, overtime notes…"/></InputRow>
      </ModalWrap>
    );

    if (modal === "supplier") return (
      <ModalWrap title={form.id ? "Edit Supplier" : "Add Supplier"} onSave={saveSupplier} onClose={closeModal}>
        <InputRow label="Supplier Name *">
          <input style={inp} value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Al-Mana Auto Parts"/>
        </InputRow>
        <InputRow label="Contact Person">
          <input style={inp} value={form.contactPerson||""} onChange={e=>setForm(f=>({...f,contactPerson:e.target.value}))} placeholder="Name of main contact"/>
        </InputRow>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          <InputRow label="Phone">
            <input style={inp} value={form.phone||""} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} placeholder="+974 XXXX XXXX"/>
          </InputRow>
          <InputRow label="Email">
            <input style={inp} type="email" value={form.email||""} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="supplier@email.com"/>
          </InputRow>
        </div>
        <InputRow label="Supply Category">
          <select style={sel} value={form.category||""} onChange={e=>setForm(f=>({...f,category:e.target.value}))}>
            <option value="">Select category</option>
            {PURCHASE_CATS.map(c=><option key={c}>{c}</option>)}
          </select>
        </InputRow>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          <InputRow label="Payment Terms">
            <select style={sel} value={form.paymentTerms||""} onChange={e=>setForm(f=>({...f,paymentTerms:e.target.value}))}>
              <option value="">Select terms</option>
              {["Cash on delivery","7 days","15 days","30 days","60 days","Advance payment"].map(t=><option key={t}>{t}</option>)}
            </select>
          </InputRow>
          <InputRow label="Credit Limit (QAR)">
            <input style={inp} type="number" min="0" value={form.creditLimit||0} onChange={e=>setForm(f=>({...f,creditLimit:parseFloat(e.target.value)||0}))} placeholder="0"/>
          </InputRow>
        </div>
        <InputRow label="Address">
          <input style={inp} value={form.address||""} onChange={e=>setForm(f=>({...f,address:e.target.value}))} placeholder="Area, Doha, Qatar"/>
        </InputRow>
        <InputRow label="Notes">
          <textarea style={{...inp,height:52,resize:"vertical"}} value={form.notes||""} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} placeholder="Special instructions, notes…"/>
        </InputRow>
      </ModalWrap>
    );

    if (modal === "purchase") return (
      <ModalWrap title={form.id ? "Edit Purchase" : "Record Purchase"} onSave={savePurchase} onClose={closeModal}>
        {/* Supplier — dropdown from master list OR freetext */}
        <InputRow label="Supplier *">
          <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
            <select style={sel} value={form.supplierId||""}
              onChange={e=>{
                const sup = data.suppliers.find(s=>s.id===e.target.value);
                setForm(f=>({...f, supplierId:e.target.value, supplier:sup?sup.name:f.supplier}));
              }}>
              <option value="">— select from list or type below —</option>
              {data.suppliers.map(s=><option key={s.id} value={s.id}>{s.name} {s.paymentTerms?`· ${s.paymentTerms}`:""}</option>)}
            </select>
            <input style={{...inp,fontSize:12}} value={form.supplier||""} onChange={e=>setForm(f=>({...f,supplier:e.target.value,supplierId:""}))} placeholder="Or type supplier name manually"/>
          </div>
        </InputRow>
        <InputRow label="Item Description *"><input style={inp} value={form.item || ""} onChange={e => setForm(f => ({ ...f, item: e.target.value }))} /></InputRow>
        <InputRow label="Link to Inventory Item" hint="Select to auto-update stock quantity">
          <select style={sel} value={form.inventoryItemId || ""} onChange={e => {
            const inv = data.inventory.find(i => i.id === e.target.value);
            setForm(f => ({ ...f, inventoryItemId: e.target.value, item: inv ? (inv.brand ? `${inv.brand} — ${inv.item}` : inv.item) : f.item, category: inv?.category || f.category, unitCost: inv?.unitCost || f.unitCost }));
          }}>
            <option value="">— none (manual entry) —</option>
            {data.inventory.filter(i => i.type === "Part").map(i => (
              <option key={i.id} value={i.id}>{i.brand ? `${i.brand} — ` : ""}{i.item} (Stock: {i.qty || 0})</option>
            ))}
          </select>
        </InputRow>
        <InputRow label="Category">
          <select style={sel} value={form.category || ""} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
            <option value="">Select category</option>
            {PURCHASE_CATS.map(c => <option key={c}>{c}</option>)}
          </select>
        </InputRow>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <InputRow label="Quantity"><input style={inp} type="number" value={form.qty || 1} onChange={e => setForm(f => ({ ...f, qty: e.target.value }))} /></InputRow>
          <InputRow label="Unit Cost (QAR)"><input style={inp} type="number" value={form.unitCost || ""} onChange={e => setForm(f => ({ ...f, unitCost: e.target.value }))} /></InputRow>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <InputRow label="Date"><input style={inp} type="date" value={form.date || ""} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} /></InputRow>
          <InputRow label="Payment Status">
            <select style={sel} value={form.status||"Unpaid"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
              <option value="Unpaid">Unpaid</option>
              <option value="Paid">Paid</option>
            </select>
          </InputRow>
        </div>
        {form.qty && form.unitCost && <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#1d4ed8" }}>Total: QAR {(parseFloat(form.qty) * parseFloat(form.unitCost)).toFixed(2)}</p>}
        {form.inventoryItemId && <div style={{ background:"#f0fdf4", border:"1px solid #86efac", borderRadius:7, padding:"8px 12px", marginTop:8, fontSize:12, color:"#166534", fontWeight:600 }}>✅ Saving will add {form.qty||1} unit(s) to inventory stock</div>}
      </ModalWrap>
    );

    return null;
  };

  // ── SOP Manual ──────────────────────────────────────────────
  const SOP_DATA = [
    { id:"SOP-001", title:"General Vehicle Service", cat:"Mechanical", steps:[
      {n:1,a:"Vehicle Reception",    d:"Record mileage, note visible damage, take photos front/back/sides. Check fuel level.",              r:"Supervisor",   t:"10 min"},
      {n:2,a:"Initial Inspection",   d:"Lift vehicle, check undercarriage for leaks. Check all fluid levels, belt condition, battery.",   r:"Mechanic",     t:"15 min"},
      {n:3,a:"Customer Approval",    d:"Call/WhatsApp customer if additional work found before proceeding. Record approval.",              r:"Supervisor",   t:"10 min"},
      {n:4,a:"Oil & Filter Change",  d:"Drain old oil, replace filter, refill with correct specification. Check oil level after.",        r:"Mechanic",     t:"20 min"},
      {n:5,a:"Fluid Top-Up",         d:"Coolant, brake fluid, power steering fluid, windshield washer. Use correct spec per vehicle.",    r:"Mechanic",     t:"10 min"},
      {n:6,a:"Brake Inspection",     d:"Check pad thickness (replace if <3mm), rotor condition, brake hoses, handbrake function.",       r:"Mechanic",     t:"20 min"},
      {n:7,a:"Tyre Check",           d:"Check pressure (adjust to vehicle spec), tread depth (replace if <1.6mm), visual for damage.",    r:"Mechanic",     t:"15 min"},
      {n:8,a:"Road Test",            d:"2 km drive. Check brakes, steering, acceleration, AC, warning lights. Supervisor must sign off.", r:"Supervisor",   t:"15 min"},
      {n:9,a:"Vehicle Delivery",     d:"Clean interior/exterior. Present job card to customer. Collect payment. Issue receipt.",          r:"Supervisor",   t:"10 min"},
    ]},
    { id:"SOP-002", title:"AC Repair & Service", cat:"AC/Electrical", steps:[
      {n:1,a:"AC Diagnosis",         d:"Connect manifold gauges. Record high/low side pressures. Check for UV dye leak traces.",          r:"Electrician",  t:"20 min"},
      {n:2,a:"Cabin Filter",         d:"Replace cabin air filter. Clean evaporator if blocked. Check drainage pipe.",                    r:"Electrician",  t:"15 min"},
      {n:3,a:"Refrigerant Recovery", d:"Use recovery machine. Never vent to atmosphere. Record weight recovered.",                       r:"Electrician",  t:"20 min"},
      {n:4,a:"Component Replacement",d:"Replace compressor/condenser/expansion valve as needed. Always replace O-rings.",               r:"Electrician",  t:"60-120 min"},
      {n:5,a:"Vacuum & Leak Test",   d:"Pull vacuum to 500 microns or below. Hold 30 min. Recheck if rises above 1000 microns.",        r:"Electrician",  t:"35 min"},
      {n:6,a:"Refrigerant Recharge", d:"Charge to correct weight per vehicle label. Use manufacturer spec refrigerant type.",           r:"Electrician",  t:"20 min"},
      {n:7,a:"Performance Test",     d:"Vent temperature should reach <10°C within 5 min. Check all fan speeds. No noise.",             r:"Electrician",  t:"15 min"},
      {n:8,a:"Delivery",             d:"Road test 3km with AC on. Issue invoice. Advise customer on AC usage.",                         r:"Supervisor",   t:"10 min"},
    ]},
    { id:"SOP-003", title:"Brake System Service", cat:"Mechanical", steps:[
      {n:1,a:"Pre-Work Check",       d:"Check brake pedal feel, fluid level, look for leaks. Road test for pull or noise.",              r:"Mechanic",     t:"10 min"},
      {n:2,a:"Wheel Removal",        d:"Loosen wheel nuts before lifting. Use jack stands — never work under car on jack only.",         r:"Mechanic",     t:"15 min"},
      {n:3,a:"Caliper & Pad Remove", d:"Remove caliper without hanging by hose. Inspect piston for seal leaks. Compress piston.",       r:"Mechanic",     t:"20 min"},
      {n:4,a:"Rotor Inspection",     d:"Measure rotor thickness vs manufacturer minimum. Check for heat cracks, scoring, warping.",      r:"Mechanic",     t:"15 min"},
      {n:5,a:"New Parts Installation",d:"Apply anti-seize on caliper slide pins. Brake lubricant on back of pads only. Never on face.", r:"Mechanic",     t:"25 min"},
      {n:6,a:"Bleed Brakes",         d:"Bleed sequence: Front Right → Rear Left → Rear Right → Front Left. Use fresh DOT4.",           r:"Mechanic",     t:"20 min"},
      {n:7,a:"Bed-In Procedure",     d:"Advise customer: 10 stops from 50km/h, no hard braking for first 200km.",                      r:"Supervisor",   t:"5 min"},
    ]},
    { id:"SOP-004", title:"Electrical Fault Diagnosis", cat:"AC/Electrical", steps:[
      {n:1,a:"OBD-II Scan",          d:"Connect scanner. Record all active and pending fault codes. Clear codes and retest.",            r:"Electrician",  t:"10 min"},
      {n:2,a:"Battery & Charging",   d:"Test battery CCA and voltage (12.6V=full). Alternator output should be 13.8–14.4V.",           r:"Electrician",  t:"15 min"},
      {n:3,a:"Visual Wiring Check",  d:"Inspect for chafed wires, rodent damage, loose connectors, corrosion, blown fuses.",           r:"Electrician",  t:"20 min"},
      {n:4,a:"Component Testing",    d:"Use multimeter per wiring diagram. Test sensors, actuators, relays per DTC guidance.",          r:"Electrician",  t:"30-60 min"},
      {n:5,a:"Repair & Clear",       d:"Repair fault. Clear codes. Perform drive cycle to confirm readiness monitors pass.",            r:"Electrician",  t:"30 min"},
      {n:6,a:"Final Sign-Off",       d:"Re-scan to confirm zero active codes. Supervisor signs job card.",                              r:"Supervisor",   t:"10 min"},
    ]},
  ];

  const renderSOP = () => (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <h2 style={{fontSize:20,fontWeight:700,color:"#111827",margin:0}}>📗 SOP Manual</h2>
        <span style={{fontSize:12,color:"#6b7280"}}>Standard Operating Procedures — Al Enjazat Technical Works</span>
      </div>
      {SOP_DATA.map(sop => (
        <Card key={sop.id} style={{marginBottom:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer"}} onClick={()=>setSopOpen(sopOpen===sop.id?null:sop.id)}>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <span style={{fontSize:22}}>{sop.cat==="Mechanical"?"🔧":"⚡"}</span>
              <div>
                <p style={{margin:0,fontWeight:700,fontSize:14,color:"#0f4c81"}}>{sop.id}: {sop.title}</p>
                <p style={{margin:0,fontSize:12,color:"#6b7280"}}>{sop.cat} · {sop.steps.length} steps</p>
              </div>
            </div>
            <span style={{fontSize:20,color:"#9ca3af",transform:sopOpen===sop.id?"rotate(90deg)":"none",transition:"transform 0.2s"}}>›</span>
          </div>
          {sopOpen===sop.id && (
            <div style={{marginTop:14,overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                <thead><tr style={{background:"#0f4c81"}}>
                  {["Step","Action","Details","Responsible","Time"].map(h=><th key={h} style={{padding:"8px 10px",color:"#fff",fontWeight:600,textAlign:"left"}}>{h}</th>)}
                </tr></thead>
                <tbody>{sop.steps.map((s,i)=>(
                  <tr key={i} style={{background:i%2===0?"#f9fafb":"#fff",borderBottom:"1px solid #e5e7eb"}}>
                    <td style={{padding:"8px 10px",fontWeight:700,color:"#0f4c81",textAlign:"center"}}>{s.n}</td>
                    <td style={{padding:"8px 10px",fontWeight:600,whiteSpace:"nowrap"}}>{s.a}</td>
                    <td style={{padding:"8px 10px",lineHeight:1.6,maxWidth:320}}>{s.d}</td>
                    <td style={{padding:"8px 10px",whiteSpace:"nowrap"}}>
                      <span style={{background:s.r==="Supervisor"?"#fef9c3":s.r==="Mechanic"?"#dbeafe":"#dcfce7",color:s.r==="Supervisor"?"#92400e":s.r==="Mechanic"?"#1e40af":"#166534",padding:"2px 8px",borderRadius:20,fontSize:11,fontWeight:600}}>{s.r}</span>
                    </td>
                    <td style={{padding:"8px 10px",color:"#6b7280",whiteSpace:"nowrap"}}>{s.t}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </Card>
      ))}
    </div>
  );

  // ── Loyalty Program ─────────────────────────────────────────
  const renderLoyalty = () => {
    const custStats = data.customers.map(c => {
      const paidInvs = data.invoices.filter(i => i.customerId===c.id && i.status==="Paid");
      const totalSpend = paidInvs.reduce((s,i)=>s+i.total,0);
      const serviceTotal = totalSpend; // all paid service spend counts
      const discount10pct = parseFloat((serviceTotal * 0.10).toFixed(2));
      const tier = totalSpend>=5000?"Gold 🥇":totalSpend>=2000?"Silver 🥈":totalSpend>=500?"Bronze 🥉":"New 🆕";
      const tierColor = {"Gold 🥇":"#f59e0b","Silver 🥈":"#9ca3af","Bronze 🥉":"#b45309","New 🆕":"#3b82f6"}[tier];
      return { ...c, visits: paidInvs.length, totalSpend, discount10pct, tier, tierColor };
    }).filter(c=>c.totalSpend>0).sort((a,b)=>b.totalSpend-a.totalSpend);

    const totalDiscountsGiven = data.quotations.reduce((s,q)=>s+(q.loyaltyDiscount||0),0)
                              + data.invoices.reduce((s,i)=>s+(i.loyaltyDiscount||0),0);

    return (
      <div>
        <h2 style={{fontSize:20,fontWeight:700,color:"#111827",margin:"0 0 16px"}}>🏆 Customer Loyalty Program</h2>

        {/* Banner */}
        <div style={{background:"linear-gradient(135deg,#0f4c81,#1e40af)",borderRadius:14,padding:"20px 24px",marginBottom:20,color:"#fff"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
            <div>
              <h3 style={{margin:"0 0 6px",fontSize:18,fontWeight:800}}>10% Service Discount — Next Visit Reward</h3>
              <p style={{margin:"0 0 12px",fontSize:13,opacity:0.9}}>Every customer earns a <b>10% discount on their next service charge</b> based on total spend. Applied automatically on quotations and invoices.</p>
              <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                {[["🆕 New","Any spend","#3b82f6"],["🥉 Bronze","QAR 500+","#b45309"],["🥈 Silver","QAR 2,000+","#9ca3af"],["🥇 Gold","QAR 5,000+","#f59e0b"]].map(([t,q,col])=>(
                  <div key={t} style={{background:"rgba(255,255,255,0.15)",borderRadius:9,padding:"8px 16px",textAlign:"center",border:`1px solid rgba(255,255,255,0.25)`}}>
                    <p style={{margin:0,fontWeight:700,fontSize:13}}>{t}</p>
                    <p style={{margin:"2px 0 0",fontSize:11,opacity:0.85}}>{q}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{background:"rgba(255,255,255,0.15)",borderRadius:10,padding:"14px 20px",textAlign:"center",border:"1px solid rgba(255,255,255,0.25)"}}>
              <p style={{margin:"0 0 4px",fontSize:11,opacity:0.8}}>TOTAL DISCOUNTS GIVEN</p>
              <p style={{margin:0,fontSize:24,fontWeight:900}}>QAR {totalDiscountsGiven.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* How it works */}
        <div style={{background:"#fef9c3",border:"1px solid #f59e0b",borderRadius:12,padding:"14px 18px",marginBottom:20,display:"flex",gap:16,flexWrap:"wrap"}}>
          <p style={{margin:0,fontWeight:700,fontSize:13,color:"#92400e"}}>📋 How It Works:</p>
          {[["1️⃣","Customer pays invoice","Their spend is recorded"],["2️⃣","Open New Quotation or Invoice","Select the customer"],["3️⃣","Yellow banner appears","Click 'Apply 10%' button"],["4️⃣","Discount auto-calculated","Deducted from service total"]].map(([num,step,desc])=>(
            <div key={num} style={{display:"flex",alignItems:"flex-start",gap:6}}>
              <span style={{fontSize:16}}>{num}</span>
              <div><p style={{margin:0,fontWeight:600,fontSize:12,color:"#92400e"}}>{step}</p><p style={{margin:0,fontSize:11,color:"#b45309"}}>{desc}</p></div>
            </div>
          ))}
        </div>

        {/* Customer list */}
        {custStats.length===0 && (
          <div style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:"3rem",textAlign:"center",color:"#9ca3af"}}>
            <p style={{fontSize:18,margin:"0 0 8px"}}>🏆</p>
            <p style={{margin:0,fontSize:14}}>No paid invoices yet. Loyalty rewards will appear here once customers complete payments.</p>
          </div>
        )}
        <div style={{display:"grid",gap:14}}>
          {custStats.map(c=>(
            <div key={c.id} style={{background:"#fff",border:`2px solid ${c.tierColor}33`,borderRadius:14,padding:"1.25rem",boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                    <div style={{width:42,height:42,borderRadius:"50%",background:c.tierColor+"22",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:14,color:c.tierColor,border:`2px solid ${c.tierColor}55`}}>
                      {c.name.split(" ").map(n=>n[0]).join("").slice(0,2)}
                    </div>
                    <div>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        <span style={{fontWeight:800,fontSize:16}}>{c.name}</span>
                        <span style={{background:c.tierColor+"22",color:c.tierColor,border:`1px solid ${c.tierColor}55`,borderRadius:20,padding:"2px 10px",fontSize:12,fontWeight:700}}>{c.tier}</span>
                      </div>
                      <p style={{margin:0,fontSize:13,color:"#6b7280"}}>📞 {c.phone} · {c.visits} completed visit{c.visits!==1?"s":""}</p>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:8}}>
                    {[["Total Spend",`QAR ${c.totalSpend.toFixed(2)}`,c.tierColor],["Service Visits",c.visits,"#0f4c81"],["10% Discount Earned",`QAR ${c.discount10pct.toFixed(2)}`,"#16a34a"]].map(([l,v,col])=>(
                      <div key={l} style={{background:"#f9fafb",borderRadius:8,padding:"8px 12px",border:"1px solid #e5e7eb"}}>
                        <p style={{margin:"0 0 2px",fontSize:11,color:"#6b7280",fontWeight:500}}>{l}</p>
                        <p style={{margin:0,fontWeight:700,fontSize:15,color:col}}>{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:8,alignItems:"center"}}>
                  <div style={{background:"linear-gradient(135deg,#fef3c7,#fde68a)",border:"2px solid #f59e0b",borderRadius:12,padding:"14px 20px",textAlign:"center",minWidth:130}}>
                    <p style={{margin:"0 0 2px",fontSize:10,color:"#92400e",fontWeight:700,letterSpacing:0.5}}>NEXT VISIT DISCOUNT</p>
                    <p style={{margin:"0 0 2px",fontSize:32,fontWeight:900,color:"#d97706",lineHeight:1}}>10%</p>
                    <p style={{margin:0,fontSize:13,fontWeight:800,color:"#92400e"}}>= QAR {c.discount10pct.toFixed(2)}</p>
                    <p style={{margin:"4px 0 0",fontSize:10,color:"#b45309"}}>On next service charge</p>
                  </div>
                  <button onClick={()=>{
                    const msg = WA.loyaltyReward(c, c.discount10pct);
                    openWA(msg, c.phone);
                  }} style={{background:"#25D366",color:"#fff",border:"none",borderRadius:8,padding:"8px 16px",cursor:"pointer",fontSize:12,fontWeight:700,width:"100%"}}>
                    📲 Send Reward
                  </button>
                  <button onClick={()=>{setForm({items:[{desc:"",qty:1,rate:"",total:0}],loyaltyDiscount:c.discount10pct,customerId:c.id});setModal("quotation");}} style={{background:"#0f4c81",color:"#fff",border:"none",borderRadius:8,padding:"8px 16px",cursor:"pointer",fontSize:12,fontWeight:700,width:"100%"}}>
                    📄 New Quote with Discount
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ── ALERTS TAB ────────────────────────────────────────────────
  const renderAlerts = () => {
    const today = new Date();
    const todayISO = today.toISOString().split("T")[0];
    const REG_DAYS  = settings.regAlertDays;
    const SVC_DAYS  = settings.serviceAlertDays;

    // Helper: days between two ISO date strings
    const daysDiff = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);

    // ── 1. Registration Expiry Alerts ───────────────────────────
    const regAlerts = [];
    data.vehicles.forEach(v => {
      if (!v.registrationExpiry) return;
      const daysLeft = daysDiff(todayISO, v.registrationExpiry);
      if (daysLeft <= REG_DAYS) {          // within threshold (incl. already expired)
        const cust = data.customers.find(c => c.id === v.customerId);
        regAlerts.push({ ...v, cust, daysLeft });
      }
    });
    regAlerts.sort((a, b) => a.daysLeft - b.daysLeft);  // soonest first

    // ── 2. Service Reminder Alerts ──────────────────────────────
    const svcAlerts = [];
    // For each vehicle, find its most recent completed job
    data.vehicles.forEach(v => {
      const completedJobs = data.jobs
        .filter(j => j.vehicleId === v.id && j.status === "Completed" && j.endDate)
        .sort((a, b) => new Date(b.endDate) - new Date(a.endDate));
      if (!completedJobs.length) return;
      const lastJob = completedJobs[0];
      const daysSince = daysDiff(lastJob.endDate, todayISO);
      if (daysSince >= SVC_DAYS) {
        const cust = data.customers.find(c => c.id === v.customerId);
        svcAlerts.push({ ...v, cust, lastJob, daysSince });
      }
    });
    svcAlerts.sort((a, b) => b.daysSince - a.daysSince); // longest overdue first

    const totalAlerts = regAlerts.length + svcAlerts.length;

    // ── 3. Low Stock Alerts ─────────────────────────────────────
    const lowStockItems = data.inventory.filter(i => i.type==="Part" && (i.minQty||0)>0 && (i.qty||0)<=(i.minQty||0));
    const outOfStock    = lowStockItems.filter(i=>(i.qty||0)===0);
    const nearOut       = lowStockItems.filter(i=>(i.qty||0)>0);

    // ── 4. Overdue Invoices ─────────────────────────────────────
    const overdueInvs = data.invoices.filter(inv => {
      if (inv.status==="Paid") return false;
      if (!inv.dueDate) return false;
      return inv.dueDate < todayISO;
    }).map(inv=>({...inv, cust:getCustomer(inv.customerId), veh:getVehicle(inv.vehicleId), daysOverdue: daysDiff(inv.dueDate, todayISO)}))
      .sort((a,b)=>b.daysOverdue-a.daysOverdue);

    // ── 5. Expiring Staff Documents ─────────────────────────────
    const DOC_WARN_DAYS = 30;
    const expiringDocs = [];
    data.staff.forEach(s => {
      [["Passport", s.passportExpiry],["QID", s.qidExpiry],["Contract", s.contractEnd]].forEach(([docType, expDate]) => {
        if (!expDate) return;
        const daysLeft = daysDiff(todayISO, expDate);
        if (daysLeft <= DOC_WARN_DAYS) expiringDocs.push({ staff:s, docType, expDate, daysLeft });
      });
    });
    expiringDocs.sort((a,b)=>a.daysLeft-b.daysLeft);

    const totalNotifs = totalAlerts + lowStockItems.length + overdueInvs.length + expiringDocs.length;

    const regColor  = d => d < 0 ? "#991b1b" : d <= 3 ? "#dc2626" : "#d97706";
    const regBg     = d => d < 0 ? "#fee2e2" : d <= 3 ? "#fef2f2" : "#fef9c3";
    const regLabel  = d => d < 0 ? `EXPIRED ${Math.abs(d)} day${Math.abs(d)!==1?"s":""} ago` : d === 0 ? "EXPIRES TODAY" : `Expires in ${d} day${d!==1?"s":""}`;

    return (
      <div>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: "0 0 4px" }}>
              🔔 Alerts
              {totalAlerts > 0 && <span style={{ marginLeft: 10, background: "#dc2626", color: "#fff", borderRadius: 20, padding: "2px 10px", fontSize: 13, fontWeight: 700 }}>{totalAlerts}</span>}
            </h2>
            <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>
              Registration alerts within <b>{REG_DAYS} days</b> · Service reminders after <b>{SVC_DAYS} days</b> · Adjust in <button onClick={() => setActiveTab("settings")} style={{ background: "none", border: "none", color: "#0f4c81", cursor: "pointer", fontSize: 13, padding: 0, fontFamily: "inherit", fontWeight: 600, textDecoration: "underline" }}>Settings ⚙️</button>
            </p>
          </div>
          {totalAlerts === 0 && <span style={{ background: "#f0fdf4", border: "1px solid #86efac", color: "#166534", borderRadius: 8, padding: "6px 14px", fontSize: 13, fontWeight: 600 }}>✅ All Clear</span>}
        </div>

        {totalAlerts === 0 && (
          <div style={{ background: "#f0fdf4", border: "2px solid #86efac", borderRadius: 14, padding: "3rem", textAlign: "center" }}>
            <p style={{ fontSize: 36, margin: "0 0 10px" }}>✅</p>
            <p style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: "#166534" }}>No alerts at this time!</p>
            <p style={{ margin: 0, fontSize: 13, color: "#6b7280" }}>Registrations are up to date and all vehicles have been recently serviced.</p>
          </div>
        )}

        {/* ── Section 1: Registration Expiry ── */}
        {regAlerts.length > 0 && (
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: 8, padding: "6px 14px" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#dc2626" }}>🪪 Vehicle Registration Expiry — {regAlerts.length} Alert{regAlerts.length !== 1 ? "s" : ""}</span>
              </div>
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              {regAlerts.map((v, i) => (
                <div key={v.id} style={{ background: "#fff", border: `1px solid ${regColor(v.daysLeft)}44`, borderLeft: `4px solid ${regColor(v.daysLeft)}`, borderRadius: 12, padding: "1rem 1.25rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                    <div style={{ flex: 1 }}>
                      {/* Serial + urgency badge */}
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                        <span style={{ background: "#f3f4f6", color: "#9ca3af", borderRadius: 20, padding: "1px 8px", fontSize: 11, fontWeight: 600 }}>#{i + 1}</span>
                        <span style={{ background: regBg(v.daysLeft), color: regColor(v.daysLeft), borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 700 }}>
                          {v.daysLeft < 0 ? "⛔ " : v.daysLeft <= 3 ? "🚨 " : "⚠️ "}{regLabel(v.daysLeft)}
                        </span>
                      </div>
                      {/* Vehicle info */}
                      <p style={{ margin: "0 0 3px", fontSize: 15, fontWeight: 700, color: "#111827" }}>
                        {v.make} {v.model} — <span style={{ color: "#0f4c81" }}>{v.plateNo}</span>
                      </p>
                      <p style={{ margin: "0 0 2px", fontSize: 13, color: "#374151" }}>
                        👤 <b>{v.cust?.name || "—"}</b> &nbsp;|&nbsp; 📞 {v.cust?.phone || "—"}
                      </p>
                      <p style={{ margin: 0, fontSize: 12, color: "#6b7280" }}>
                        Registration Expiry Date: <b>{v.registrationExpiry}</b> &nbsp;·&nbsp; Year: {v.year} &nbsp;·&nbsp; Colour: {v.color}
                      </p>
                    </div>
                    {/* Action buttons */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 7, minWidth: 150 }}>
                      <button
                        onClick={() => openWA(WA.regReminder(v.cust, v, Math.max(0, v.daysLeft)), v.cust?.phone)}
                        style={{ background: "#25D366", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontSize: 12, fontWeight: 700, fontFamily: "inherit" }}>
                        📲 WhatsApp Reminder
                      </button>
                      <button
                        onClick={() => { setActiveTab("vehicles"); openModal("vehicle", v); }}
                        style={{ background: "none", border: "1px solid #d1d5db", borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontSize: 12, fontFamily: "inherit", color: "#374151" }}>
                        ✏️ Update Expiry Date
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Section 2: General Service Reminders ── */}
        {svcAlerts.length > 0 && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 8, padding: "6px 14px" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#c2410c" }}>🔧 General Service Reminder — {svcAlerts.length} Vehicle{svcAlerts.length !== 1 ? "s" : ""}</span>
              </div>
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              {svcAlerts.map((v, i) => (
                <div key={v.id} style={{ background: "#fff", border: "1px solid #fed7aa44", borderLeft: "4px solid #f59e0b", borderRadius: 12, padding: "1rem 1.25rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                        <span style={{ background: "#f3f4f6", color: "#9ca3af", borderRadius: 20, padding: "1px 8px", fontSize: 11, fontWeight: 600 }}>#{i + 1}</span>
                        <span style={{ background: "#fff7ed", color: "#c2410c", borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 700 }}>
                          🔧 {v.daysSince} days since last service
                        </span>
                      </div>
                      <p style={{ margin: "0 0 3px", fontSize: 15, fontWeight: 700, color: "#111827" }}>
                        {v.make} {v.model} — <span style={{ color: "#0f4c81" }}>{v.plateNo}</span>
                      </p>
                      <p style={{ margin: "0 0 2px", fontSize: 13, color: "#374151" }}>
                        👤 <b>{v.cust?.name || "—"}</b> &nbsp;|&nbsp; 📞 {v.cust?.phone || "—"}
                      </p>
                      <p style={{ margin: 0, fontSize: 12, color: "#6b7280" }}>
                        Last Job: <b>{v.lastJob.id}</b> — {v.lastJob.jobType} &nbsp;·&nbsp; Delivered: <b>{v.lastJob.endDate}</b>
                      </p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 7, minWidth: 150 }}>
                      <button
                        onClick={() => openWA(WA.serviceReminder(v.cust, v, v.daysSince), v.cust?.phone)}
                        style={{ background: "#25D366", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontSize: 12, fontWeight: 700, fontFamily: "inherit" }}>
                        📲 WhatsApp Reminder
                      </button>
                      <button
                        onClick={() => { setActiveTab("jobs"); openModal("job", { vehicleId: v.id, customerId: v.customerId, status: "Pending", priority: "Normal", startDate: todayStr() }); }}
                        style={{ background: "#0f4c81", color: "#fff", border: "none", borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontSize: 12, fontFamily: "inherit", fontWeight: 600 }}>
                        📋 Create Job Card
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ NOTIFICATION CENTRE ══════════════════════════════════ */}
        <div style={{ marginTop:24 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
            <h3 style={{ fontSize:16, fontWeight:800, color:"#111827", margin:0 }}>🔔 Notification Centre</h3>
            {(lowStockItems.length+overdueInvs.length+expiringDocs.length)>0 && (
              <span style={{ background:"#dc2626", color:"#fff", borderRadius:20, padding:"1px 10px", fontSize:12, fontWeight:700 }}>
                {lowStockItems.length+overdueInvs.length+expiringDocs.length}
              </span>
            )}
          </div>

          {/* ── Low Stock ── */}
          {lowStockItems.length>0 && (
            <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden", marginBottom:14 }}>
              <div style={{ background:"#7c3aed", padding:"10px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>📦 Low Stock — {lowStockItems.length} item{lowStockItems.length>1?"s":""}</span>
                <button onClick={()=>setActiveTab("inventory")} style={{ background:"rgba(255,255,255,0.2)", border:"none", color:"#fff", borderRadius:6, padding:"4px 10px", cursor:"pointer", fontSize:11, fontFamily:"inherit" }}>View Inventory →</button>
              </div>
              <div style={{ padding:"8px" }}>
                {lowStockItems.map((item,i)=>(
                  <div key={item.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 12px", background:i%2===0?"#fff":"#fafafa", borderRadius:8, marginBottom:4 }}>
                    <div>
                      <p style={{ margin:"0 0 2px", fontWeight:600, fontSize:13 }}>{item.brand?`${item.brand} — `:""}{item.item}</p>
                      <p style={{ margin:0, fontSize:11, color:"#6b7280" }}>Category: {item.category} · Reorder level: {item.minQty}</p>
                    </div>
                    <span style={{ background:(item.qty||0)===0?"#fee2e2":"#fef9c3", color:(item.qty||0)===0?"#991b1b":"#92400e", borderRadius:20, padding:"3px 12px", fontSize:12, fontWeight:700, flexShrink:0 }}>
                      {(item.qty||0)===0?"Out of Stock":`${item.qty} units left`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Overdue Invoices ── */}
          {overdueInvs.length>0 && (
            <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden", marginBottom:14 }}>
              <div style={{ background:"#dc2626", padding:"10px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>💸 Overdue Invoices — {overdueInvs.length}</span>
                <button onClick={()=>setActiveTab("invoices")} style={{ background:"rgba(255,255,255,0.2)", border:"none", color:"#fff", borderRadius:6, padding:"4px 10px", cursor:"pointer", fontSize:11, fontFamily:"inherit" }}>View Invoices →</button>
              </div>
              <div style={{ padding:"8px" }}>
                {overdueInvs.map((inv,i)=>(
                  <div key={inv.id} onClick={()=>openInvoiceWindow(inv)}
                    style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 12px", background:i%2===0?"#fff":"#fafafa", borderRadius:8, marginBottom:4, cursor:"pointer" }}
                    onMouseEnter={e=>e.currentTarget.style.background="#fef2f2"}
                    onMouseLeave={e=>e.currentTarget.style.background=i%2===0?"#fff":"#fafafa"}>
                    <div>
                      <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:13, color:"#dc2626" }}>{inv.id} — {inv.cust?.name||"—"}</p>
                      <p style={{ margin:0, fontSize:11, color:"#6b7280" }}>Due: {inv.dueDate} · {inv.veh?.plateNo||"—"}</p>
                    </div>
                    <div style={{ textAlign:"right", flexShrink:0 }}>
                      <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:13, color:"#dc2626" }}>QAR {(inv.total-(inv.paid||0)).toFixed(2)}</p>
                      <span style={{ background:"#fee2e2", color:"#991b1b", borderRadius:20, padding:"1px 8px", fontSize:11, fontWeight:700 }}>{inv.daysOverdue}d overdue</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Expiring Staff Documents ── */}
          {expiringDocs.length>0 && (
            <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, overflow:"hidden", marginBottom:14 }}>
              <div style={{ background:"#d97706", padding:"10px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontWeight:700, fontSize:13, color:"#fff" }}>📄 Expiring Staff Documents — {expiringDocs.length}</span>
                <button onClick={()=>setActiveTab("staff")} style={{ background:"rgba(255,255,255,0.2)", border:"none", color:"#fff", borderRadius:6, padding:"4px 10px", cursor:"pointer", fontSize:11, fontFamily:"inherit" }}>View Staff →</button>
              </div>
              <div style={{ padding:"8px" }}>
                {expiringDocs.map((doc,i)=>(
                  <div key={`${doc.staff.id}-${doc.docType}`} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 12px", background:i%2===0?"#fff":"#fafafa", borderRadius:8, marginBottom:4 }}>
                    <div>
                      <p style={{ margin:"0 0 2px", fontWeight:600, fontSize:13 }}>{doc.staff.name} — {doc.docType}</p>
                      <p style={{ margin:0, fontSize:11, color:"#6b7280" }}>Expires: {doc.expDate} · {doc.staff.role}</p>
                    </div>
                    <span style={{ background:doc.daysLeft<0?"#fee2e2":doc.daysLeft<=7?"#fef2f2":"#fef9c3", color:doc.daysLeft<0?"#991b1b":doc.daysLeft<=7?"#dc2626":"#92400e", borderRadius:20, padding:"3px 12px", fontSize:12, fontWeight:700, flexShrink:0 }}>
                      {doc.daysLeft<0?`Expired ${Math.abs(doc.daysLeft)}d ago`:doc.daysLeft===0?"Expires today":`${doc.daysLeft}d left`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* All clear */}
          {lowStockItems.length===0 && overdueInvs.length===0 && expiringDocs.length===0 && (
            <div style={{ background:"#f0fdf4", border:"1px solid #86efac", borderRadius:12, padding:"20px", textAlign:"center" }}>
              <p style={{ margin:0, fontSize:14, fontWeight:600, color:"#16a34a" }}>✅ All clear — no low stock, overdue invoices, or expiring documents</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ── SETTINGS TAB ──────────────────────────────────────────────
  const renderSettings = () => {
    const set = (key, val) => setSettings(s => ({ ...s, [key]: val }));
    const fInp = { ...inp, fontSize: 13 };

    const STABS = [
      { id:"logo",    icon:"🖼️", label:"Company Logo",        color:"#0f4c81", desc:"Upload or remove your company logo" },
      { id:"company", icon:"🏢", label:"Company Information",  color:"#0369a1", desc:"Name, tagline, phone and email" },
      { id:"alerts",  icon:"🔔", label:"Alert Thresholds",     color:"#d97706", desc:"Registration expiry and service reminder days" },
      { id:"loyalty", icon:"🏆", label:"Loyalty Programme",    color:"#16a34a", desc:"Discount rules, tiers and eligible categories" },
      { id:"info",    icon:"ℹ️", label:"Application Info",     color:"#6b7280", desc:"ERP version, stack and data summary" },
      { id:"roadmap", icon:"🚀", label:"Planned Upgrades",     color:"#7c3aed", desc:"Upcoming features and development roadmap" },
    ];

    const renderTabContent = (id) => {

      if (id === "logo") return (
        <div>
          <SettingsRow label="Logo" hint="Shown on dashboard header and printed documents">
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              {settings.logoData
                ? <img src={settings.logoData} alt="logo" style={{ height:56, maxWidth:160, objectFit:"contain", border:"1px solid #e5e7eb", borderRadius:8, padding:4 }}/>
                : <div style={{ width:100, height:56, background:"#f3f4f6", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", border:"2px dashed #d1d5db" }}>
                    <span style={{ fontSize:11, color:"#9ca3af" }}>No logo</span>
                  </div>
              }
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                <label style={{ background:"#0f4c81", color:"#fff", borderRadius:7, padding:"7px 14px", cursor:"pointer", fontSize:12, fontWeight:600 }}>
                  📁 Upload Logo
                  <input type="file" accept="image/*" style={{ display:"none" }} onChange={e=>{
                    const file=e.target.files[0]; if(!file) return;
                    const reader=new FileReader();
                    reader.onload=ev=>setSettings(s=>({...s,logoData:ev.target.result}));
                    reader.readAsDataURL(file); showNotif("Logo uploaded!");
                  }}/>
                </label>
                {settings.logoData && (
                  <button onClick={()=>{setSettings(s=>({...s,logoData:null}));showNotif("Logo removed");}}
                    style={{ background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:7, padding:"6px 14px", cursor:"pointer", fontSize:12, fontWeight:600 }}>
                    🗑️ Remove Logo
                  </button>
                )}
              </div>
            </div>
          </SettingsRow>
        </div>
      );

      if (id === "company") return (
        <div>
          <SettingsRow label="Company Name" hint="Appears on invoices and printouts">
            <input style={fInp} value={settings.companyName} onChange={e=>set("companyName",e.target.value)}/>
          </SettingsRow>
          <SettingsRow label="Tagline" hint="Short description shown on header">
            <input style={fInp} value={settings.tagline} onChange={e=>set("tagline",e.target.value)}/>
          </SettingsRow>
          <SettingsRow label="Phone Number" hint="Workshop contact number">
            <input style={fInp} value={settings.phone} onChange={e=>set("phone",e.target.value)} placeholder="+974 XXXX XXXX"/>
          </SettingsRow>
          <SettingsRow label="Email Address" hint="Workshop email">
            <input style={fInp} value={settings.email} onChange={e=>set("email",e.target.value)} placeholder="info@workshop.qa"/>
          </SettingsRow>
        </div>
      );

      if (id === "alerts") return (
        <div>
          <SettingsRow label="Registration Expiry Alert" hint="Show alert this many days before vehicle registration expires">
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <input type="number" min="1" max="60" style={{ ...fInp, width:80, textAlign:"center" }}
                value={settings.regAlertDays} onChange={e=>set("regAlertDays",parseInt(e.target.value)||7)}/>
              <span style={{ fontSize:13, color:"#6b7280" }}>days before expiry</span>
            </div>
          </SettingsRow>
          <SettingsRow label="Service Reminder" hint="Remind customer this many days after last service">
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <input type="number" min="1" max="365" style={{ ...fInp, width:80, textAlign:"center" }}
                value={settings.serviceAlertDays} onChange={e=>set("serviceAlertDays",parseInt(e.target.value)||45)}/>
              <span style={{ fontSize:13, color:"#6b7280" }}>days after delivery</span>
            </div>
          </SettingsRow>
        </div>
      );

      if (id === "loyalty") return (
        <div>
          <SettingsRow label="Enable Loyalty Programme" hint="Turn on/off the entire loyalty system">
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <button type="button" onClick={()=>set("loyaltyEnabled",!settings.loyaltyEnabled)}
                style={{ width:48, height:26, borderRadius:20, border:"none", cursor:"pointer", background:settings.loyaltyEnabled?"#16a34a":"#d1d5db", position:"relative", transition:"background 0.2s", flexShrink:0 }}>
                <span style={{ position:"absolute", top:3, left:settings.loyaltyEnabled?24:3, width:20, height:20, background:"#fff", borderRadius:"50%", transition:"left 0.2s", display:"block" }}/>
              </button>
              <span style={{ fontSize:13, fontWeight:600, color:settings.loyaltyEnabled?"#16a34a":"#6b7280" }}>
                {settings.loyaltyEnabled?"✅ Active":"⛔ Disabled"}
              </span>
            </div>
          </SettingsRow>
          <SettingsRow label="Discount Percentage" hint="% of total paid spend earned as loyalty discount">
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <input type="number" min="1" max="50" style={{ ...fInp, width:70, textAlign:"center" }}
                value={settings.loyaltyDiscountPct} onChange={e=>set("loyaltyDiscountPct",Math.min(50,Math.max(1,parseInt(e.target.value)||10)))}/>
              <span style={{ fontSize:13, color:"#6b7280" }}>% of total paid spend</span>
            </div>
          </SettingsRow>
          <SettingsRow label="Minimum Spend to Activate" hint="Customer must reach this spend before earning loyalty (0 = no minimum)">
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontSize:12, color:"#6b7280" }}>QAR</span>
              <input type="number" min="0" style={{ ...fInp, width:100, textAlign:"center" }}
                value={settings.loyaltyMinSpend} onChange={e=>set("loyaltyMinSpend",parseInt(e.target.value)||0)}/>
            </div>
          </SettingsRow>
          <SettingsRow label="Reward Expiry" hint="Days before earned reward expires (0 = never)">
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <input type="number" min="0" style={{ ...fInp, width:80, textAlign:"center" }}
                value={settings.loyaltyExpiryDays} onChange={e=>set("loyaltyExpiryDays",parseInt(e.target.value)||0)}/>
              <span style={{ fontSize:13, color:"#6b7280" }}>{settings.loyaltyExpiryDays===0?"days (never expires)":"days"}</span>
            </div>
          </SettingsRow>
          <div style={{ borderTop:"1px solid #f3f4f6", paddingTop:14, marginBottom:14 }}>
            <p style={{ margin:"0 0 10px", fontSize:13, fontWeight:700, color:"#374151" }}>🎖️ Loyalty Tier Thresholds</p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
              {[["🥉 Bronze","loyaltyTierBronze","#b45309","#fef3c7"],["🥈 Silver","loyaltyTierSilver","#6b7280","#f3f4f6"],["🥇 Gold","loyaltyTierGold","#d97706","#fef9c3"]].map(([lbl,key,col,bg])=>(
                <div key={key} style={{ background:bg, border:`1px solid ${col}44`, borderRadius:9, padding:"10px 12px" }}>
                  <p style={{ margin:"0 0 6px", fontSize:12, fontWeight:700, color:col }}>{lbl}</p>
                  <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                    <span style={{ fontSize:11, color:"#6b7280" }}>QAR ≥</span>
                    <input type="number" min="0" style={{ ...fInp, fontSize:12, width:80, textAlign:"center", background:"#fff" }}
                      value={settings[key]} onChange={e=>set(key,parseInt(e.target.value)||0)}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop:"1px solid #f3f4f6", paddingTop:14 }}>
            <p style={{ margin:"0 0 6px", fontSize:13, fontWeight:700, color:"#374151" }}>📦 Eligible Categories</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {["Labour","AC","Tyres","Brake","Electrical","Lubricants","Spare Parts","Consumables","Tools","Other"].map(cat=>{
                const checked=(settings.loyaltyEligibleCategories||[]).includes(cat);
                return(
                  <button key={cat} type="button"
                    onClick={()=>{ const curr=settings.loyaltyEligibleCategories||[]; set("loyaltyEligibleCategories",checked?curr.filter(c=>c!==cat):[...curr,cat]); }}
                    style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 12px", border:`2px solid ${checked?"#0f4c81":"#d1d5db"}`, borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontSize:12, background:checked?"#eff6ff":"#fff", color:checked?"#0f4c81":"#6b7280", fontWeight:checked?700:400 }}>
                    <span>{checked?"☑":"☐"}</span>{cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );

      if (id === "info") return (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {[["ERP Version","v11"],["Stack","React 18 · Single JSX"],["Currency","QAR — No VAT"],["Storage","In-memory (resets on refresh)"],
            ["Customers",data.customers.length],["Vehicles",data.vehicles.length],
            ["Job Cards",data.jobs.length],["Invoices",data.invoices.length],
            ["Inventory Items",data.inventory.length],["Staff",data.staff.length]
          ].map(([k,v])=>(
            <div key={k} style={{ background:"#f9fafb", borderRadius:8, padding:"10px 14px" }}>
              <p style={{ margin:"0 0 2px", fontSize:11, color:"#9ca3af", fontWeight:600 }}>{k}</p>
              <p style={{ margin:0, fontSize:13, fontWeight:600, color:"#111827" }}>{v}</p>
            </div>
          ))}
        </div>
      );

      if (id === "roadmap") return (
        <div style={{ display:"grid", gap:8 }}>
          {[["☁️ Cloud Database","Supabase / PostgreSQL — data persists across sessions","HIGH"],
            ["🔐 Multi-user Login","Owner / Supervisor / Mechanic access levels","HIGH"],
            ["📄 PDF Invoices","Professional printable invoice generation","MEDIUM"],
            ["📲 WhatsApp Business API","Auto-send messages without opening browser tab","MEDIUM"],
            ["📅 Booking Calendar","Schedule appointments in advance","MEDIUM"],
            ["🌐 Arabic Interface","Bilingual English/Arabic toggle","LOW"]
          ].map(([title,desc,pri])=>(
            <div key={title} style={{ display:"flex", alignItems:"flex-start", gap:12, padding:"10px 12px", background:"#f9fafb", borderRadius:8 }}>
              <span style={{ background:pri==="HIGH"?"#fee2e2":pri==="MEDIUM"?"#fef9c3":"#f3f4f6", color:pri==="HIGH"?"#dc2626":pri==="MEDIUM"?"#92400e":"#6b7280", borderRadius:20, padding:"1px 8px", fontSize:10, fontWeight:700, whiteSpace:"nowrap", marginTop:2 }}>{pri}</span>
              <div>
                <p style={{ margin:"0 0 2px", fontSize:13, fontWeight:600, color:"#111827" }}>{title}</p>
                <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      );

      return null;
    };

    const activeStab = STABS.find(t => t.id === settingsTab);

    return (
      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:"0 0 4px" }}>⚙️ Settings</h2>
            <p style={{ margin:0, fontSize:13, color:"#6b7280" }}>
              {settingsTab ? `${activeStab?.icon} ${activeStab?.label}` : "Select a section to configure"}
            </p>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={exportAll} style={{ background:"#16a34a", color:"#fff", border:"none", borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"inherit" }}>⬇️ Export All Data</button>
            <span style={{ background:"#f0fdf4", border:"1px solid #86efac", color:"#166534", borderRadius:8, padding:"6px 14px", fontSize:12, fontWeight:600 }}>✅ Auto-saved</span>
          </div>
        </div>

        {!settingsTab && (
          <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:14, overflow:"hidden" }}>
            {STABS.map((t,i) => (
              <button key={t.id} onClick={()=>setSettingsTab(t.id)}
                style={{ display:"flex", alignItems:"center", gap:14, width:"100%", padding:"15px 20px",
                  background:"transparent", border:"none",
                  borderBottom: i<STABS.length-1?"1px solid #f3f4f6":"none",
                  cursor:"pointer", fontFamily:"inherit", textAlign:"left", transition:"background 0.12s" }}
                onMouseEnter={e=>e.currentTarget.style.background=t.color+"0d"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{ width:42, height:42, borderRadius:11, background:t.color+"15", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{t.icon}</div>
                <div style={{ flex:1 }}>
                  <p style={{ margin:"0 0 2px", fontSize:14, fontWeight:700, color:"#111827" }}>{t.label}</p>
                  <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>{t.desc}</p>
                </div>
                <span style={{ fontSize:20, color:t.color }}>›</span>
              </button>
            ))}
          </div>
        )}

        {settingsTab && (
          <div style={{ display:"flex", gap:16, alignItems:"flex-start" }}>
            <div style={{ width:210, flexShrink:0, background:"#fff", border:"1px solid #e5e7eb", borderRadius:14, overflow:"hidden" }}>
              <div style={{ padding:"12px 16px", background:"#f9fafb", borderBottom:"1px solid #e5e7eb" }}>
                <button onClick={()=>setSettingsTab(null)}
                  style={{ background:"none", border:"none", cursor:"pointer", fontSize:12, color:"#6b7280", fontFamily:"inherit", padding:0, fontWeight:600 }}>
                  ← All Settings
                </button>
              </div>
              {STABS.map(t=>(
                <button key={t.id} onClick={()=>setSettingsTab(t.id)}
                  style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"11px 16px",
                    background:settingsTab===t.id?t.color+"15":"transparent", border:"none",
                    borderLeft:settingsTab===t.id?`3px solid ${t.color}`:"3px solid transparent",
                    cursor:"pointer", fontFamily:"inherit", fontSize:13,
                    fontWeight:settingsTab===t.id?700:400, color:settingsTab===t.id?t.color:"#374151",
                    textAlign:"left", transition:"all 0.12s", borderBottom:"1px solid #f3f4f6" }}>
                  <span style={{ fontSize:16 }}>{t.icon}</span>{t.label}
                </button>
              ))}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18, background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:"14px 18px" }}>
                <div style={{ width:42, height:42, borderRadius:10, background:activeStab?.color+"18", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>
                  {activeStab?.icon}
                </div>
                <div>
                  <h3 style={{ margin:"0 0 2px", fontSize:16, fontWeight:800, color:activeStab?.color }}>{activeStab?.label}</h3>
                  <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>{activeStab?.desc}</p>
                </div>
              </div>
              <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:12, padding:"20px" }}>
                {renderTabContent(settingsTab)}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderInventory = () => {
    const thI = { padding:"9px 12px", textAlign:"left", fontWeight:600, color:"#fff", whiteSpace:"nowrap" };
    const tdI = { padding:"9px 12px", fontSize:13 };
    const [invSearch, setInvSearch] = [data._invSearch||"", v => setData(d=>({...d,_invSearch:v}))];
    const [invFilter, setInvFilter] = [data._invFilter||"All", v => setData(d=>({...d,_invFilter:v}))];

    const displayed = data.inventory.filter(i => {
      const q = invSearch.toLowerCase();
      const matchQ = !q || [i.item,i.brand,i.partNo,i.category].some(f=>String(f||"").toLowerCase().includes(q));
      const matchF = invFilter==="All" || invFilter==="Low Stock" ? true : i.type===invFilter;
      const matchLow = invFilter!=="Low Stock" || (i.type==="Part" && i.qty <= (i.minQty||0) && (i.minQty||0)>0);
      return matchQ && matchF && matchLow;
    });

    const parts      = data.inventory.filter(i=>i.type==="Part");
    const services   = data.inventory.filter(i=>i.type==="Service").length;
    const stockVal   = parts.reduce((s,i)=>(s+(i.qty||0)*(i.unitCost||0)),0);
    const lowStock   = parts.filter(i=>i.qty<=(i.minQty||0)&&(i.minQty||0)>0);
    const totalUnits = parts.reduce((s,i)=>s+(i.qty||0),0);

    const stockColor = (item) => {
      if (item.type==="Service") return { bg:"#f3f4f6", col:"#9ca3af", label:"N/A" };
      const q=item.qty||0, m=item.minQty||0;
      if (q===0)    return { bg:"#fef2f2", col:"#dc2626", label:"Out of Stock" };
      if (q<=m)     return { bg:"#fef9c3", col:"#92400e", label:`Low (${q})` };
      return             { bg:"#f0fdf4", col:"#16a34a", label:`${q} units` };
    };

    return (
      <div>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:"0 0 4px" }}>📦 Inventory</h2>
            <p style={{ margin:0, fontSize:13, color:"#6b7280" }}>
              {data.inventory.length} total &nbsp;·&nbsp;
              <span style={{ color:"#0f4c81", fontWeight:600 }}>🔩 {parts.length} Parts</span> &nbsp;·&nbsp;
              <span style={{ color:"#16a34a", fontWeight:600 }}>🔧 {services} Services</span>
            </p>
          </div>
          <button onClick={()=>openModal("inventoryItem",{})}
            style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"9px 20px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
            ➕ Add Item
          </button>
        </div>

        {/* KPI strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))", gap:10, marginBottom:14 }}>
          {[["📦 Total Parts",   parts.length,              "#eff6ff","#0f4c81"],
            ["🔢 Total Units",   totalUnits,                "#f0fdf4","#16a34a"],
            ["💰 Stock Value",   `QAR ${stockVal.toFixed(2)}`, "#faf5ff","#7c3aed"],
            ["⚠️ Low Stock",     lowStock.length,           lowStock.length>0?"#fef2f2":"#f9fafb", lowStock.length>0?"#dc2626":"#9ca3af"],
          ].map(([l,v,bg,col])=>(
            <div key={l} style={{ background:bg, border:"1px solid #e5e7eb", borderRadius:10, padding:"11px 14px" }}>
              <p style={{ margin:"0 0 3px", fontSize:11, color:"#6b7280" }}>{l}</p>
              <p style={{ margin:0, fontSize:16, fontWeight:700, color:col }}>{v}</p>
            </div>
          ))}
        </div>

        {/* Low stock alert banner */}
        {lowStock.length > 0 && (
          <div style={{ background:"#fef2f2", border:"1px solid #fca5a5", borderRadius:9, padding:"10px 14px", marginBottom:14, display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontSize:16 }}>⚠️</span>
              <div>
                <p style={{ margin:0, fontSize:13, fontWeight:700, color:"#991b1b" }}>{lowStock.length} item{lowStock.length>1?"s":""} need restocking</p>
                <p style={{ margin:0, fontSize:11, color:"#b91c1c" }}>{lowStock.map(i=>i.item).join(" · ")}</p>
              </div>
            </div>
            <button onClick={()=>setInvFilter("Low Stock")}
              style={{ background:"#dc2626", color:"#fff", border:"none", borderRadius:7, padding:"5px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
              View Low Stock
            </button>
          </div>
        )}

        {/* Search + filter bar */}
        <div style={{ display:"flex", gap:10, alignItems:"flex-end", flexWrap:"wrap", marginBottom:14, background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:10, padding:"10px 14px" }}>
          <div style={{ flex:"1 1 200px" }}>
            <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>🔍 Search</label>
            <input placeholder="Brand, part no, item name…" value={invSearch} onChange={e=>setInvSearch(e.target.value)}
              style={{ padding:"6px 10px", border:"1px solid #d1d5db", borderRadius:7, fontSize:12, fontFamily:"inherit", outline:"none", width:"100%" }}/>
          </div>
          <div>
            <label style={{ display:"block", fontSize:11, color:"#6b7280", marginBottom:3, fontWeight:600 }}>Filter</label>
            <div style={{ display:"flex", gap:0, border:"1px solid #d1d5db", borderRadius:7, overflow:"hidden" }}>
              {[["All","All"],["Part","🔩 Parts"],["Service","🔧 Services"],["Low Stock","⚠️ Low Stock"]].map(([f,l])=>(
                <button key={f} onClick={()=>setInvFilter(f)}
                  style={{ padding:"6px 12px", border:"none", cursor:"pointer", fontFamily:"inherit", fontSize:12, fontWeight:invFilter===f?700:400, background:invFilter===f?(f==="Low Stock"?"#dc2626":"#0f4c81"):"#fff", color:invFilter===f?"#fff":"#374151", whiteSpace:"nowrap" }}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          {(invSearch||invFilter!=="All") && (
            <button onClick={()=>{setInvSearch("");setInvFilter("All");}}
              style={{ padding:"6px 12px", border:"1px solid #fca5a5", borderRadius:7, background:"#fff5f5", color:"#dc2626", fontSize:12, cursor:"pointer", fontFamily:"inherit", alignSelf:"flex-end" }}>
              ✕ Clear
            </button>
          )}
          {(invSearch||invFilter!=="All") && <span style={{ fontSize:11, color:"#6b7280", alignSelf:"flex-end", paddingBottom:2 }}>Showing {displayed.length} of {data.inventory.length}</span>}
        </div>

        {/* Table */}
        <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:14, overflow:"hidden" }}>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
              <thead><tr style={{ background:"#0f4c81" }}>
                {["#","Type","Brand","Part No","Item / Description","Category","Stock","Reorder Level","Sale Price","Unit Cost","Stock Value","Action"].map(h=>(
                  <th key={h} style={thI}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {displayed.map((item,i) => {
                  const sc = stockColor(item);
                  const stockVal = item.type==="Part" ? (item.qty||0)*(item.unitCost||0) : null;
                  return (
                    <tr key={item.id} style={{ borderBottom:"1px solid #f3f4f6", background:i%2===0?"#fff":"#fafafa" }}>
                      <td style={{ ...tdI, color:"#9ca3af", fontWeight:600, fontSize:12 }}>{i+1}</td>
                      <td style={tdI}>
                        <span style={{ background:item.type==="Part"?"#eff6ff":"#f0fdf4", color:item.type==="Part"?"#0f4c81":"#16a34a", border:`1px solid ${item.type==="Part"?"#bfdbfe":"#86efac"}`, padding:"2px 9px", borderRadius:20, fontSize:11, fontWeight:700 }}>
                          {item.type==="Part"?"🔩 Part":"🔧 Service"}
                        </span>
                      </td>
                      <td style={{ ...tdI, fontWeight:600 }}>{item.brand||"—"}</td>
                      <td style={{ ...tdI, fontFamily:"monospace", fontSize:11, color:"#6b7280" }}>{item.partNo||"—"}</td>
                      <td style={{ ...tdI, fontWeight:600 }}>{item.item}</td>
                      <td style={tdI}>
                        <span style={{ background:"#f3f4f6", color:"#374151", padding:"2px 8px", borderRadius:20, fontSize:11 }}>{item.category||"—"}</span>
                      </td>
                      {/* Stock qty — colour coded */}
                      <td style={{ ...tdI, fontWeight:700 }}>
                        {item.type==="Service"
                          ? <span style={{ color:"#9ca3af", fontSize:11 }}>N/A</span>
                          : <span style={{ background:sc.bg, color:sc.col, padding:"3px 10px", borderRadius:20, fontSize:12, fontWeight:700, whiteSpace:"nowrap" }}>{sc.label}</span>
                        }
                      </td>
                      <td style={{ ...tdI, color:"#6b7280" }}>{item.type==="Part" ? (item.minQty||0) : "—"}</td>
                      <td style={{ ...tdI, fontWeight:700, color:"#16a34a" }}>QAR {Number(item.salePrice||0).toFixed(2)}</td>
                      <td style={{ ...tdI, color:"#6b7280" }}>{item.unitCost>0?`QAR ${Number(item.unitCost).toFixed(2)}`:"—"}</td>
                      <td style={{ ...tdI, fontWeight:600, color:"#7c3aed" }}>{stockVal!==null ? `QAR ${stockVal.toFixed(2)}` : "—"}</td>
                      <td style={tdI}>
                        <button onClick={()=>openModal("inventoryItem",{...item})}
                          style={{ background:"none", border:"1px solid #d1d5db", borderRadius:6, padding:"4px 9px", cursor:"pointer", fontSize:11 }}>✏️ Edit</button>
                      </td>
                    </tr>
                  );
                })}
                {displayed.length===0 && (
                  <tr><td colSpan={12} style={{ ...tdI, textAlign:"center", color:"#9ca3af", padding:"2.5rem" }}>
                    {data.inventory.length===0 ? "No items yet. Click ➕ Add Item to begin." : "No items match your filter."}
                  </td></tr>
                )}
              </tbody>
              {/* Footer totals row */}
              {displayed.filter(i=>i.type==="Part").length > 0 && (
                <tfoot>
                  <tr style={{ background:"#faf5ff", borderTop:"2px solid #e5e7eb" }}>
                    <td colSpan={6} style={{ padding:"9px 12px", fontWeight:700, fontSize:13, color:"#374151" }}>
                      TOTALS — {displayed.filter(i=>i.type==="Part").length} part{displayed.filter(i=>i.type==="Part").length>1?"s":""}
                    </td>
                    <td style={{ padding:"9px 12px", fontWeight:700 }}>
                      {displayed.filter(i=>i.type==="Part").reduce((s,i)=>s+(i.qty||0),0)} units
                    </td>
                    <td colSpan={3} style={{ padding:"9px 12px" }}/>
                    <td style={{ padding:"9px 12px", fontWeight:800, color:"#7c3aed", fontSize:14 }}>
                      QAR {displayed.filter(i=>i.type==="Part").reduce((s,i)=>s+(i.qty||0)*(i.unitCost||0),0).toFixed(2)}
                    </td>
                    <td/>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      </div>
    );
  };

  // ── ENQUIRIES TAB ─────────────────────────────────────────────
  const renderEnquiries = () => {
    const enqs = (data.enquiries || []).filter(e => e.status !== "Converted");
    const today = new Date().toISOString().split("T")[0];

    const statusMeta = {
      "New":       { bg:"#dbeafe", col:"#1e40af", border:"#93c5fd" },
      "Contacted": { bg:"#fef9c3", col:"#92400e", border:"#fde68a" },
      "Converted": { bg:"#dcfce7", col:"#166534", border:"#86efac" },
      "Closed":    { bg:"#f3f4f6", col:"#6b7280", border:"#d1d5db" },
    };

    const saveEnquiry = (enq) => {
      if (!enq.customerName || !enq.mobile) return showNotif("Customer name & mobile required","error");
      setData(d => ({
        ...d,
        enquiries: enq.id
          ? d.enquiries.map(e => e.id === enq.id ? { ...enq } : e)
          : [...(d.enquiries||[]), { ...enq, id: nextId("ENQ", d.enquiries||[]), date: today, status: enq.status||"New", convertedVehicleId: null }]
      }));
      showNotif(enq.id ? "Enquiry updated" : "Enquiry recorded");
      closeModal();
    };

    const deleteEnquiry = (id) => {
      setData(d => ({ ...d, enquiries: d.enquiries.filter(e => e.id !== id) }));
      showNotif("Enquiry deleted");
    };

    const convertToVehicle = (enq) => {
      const newCust = {
        id: nextId("C", data.customers),
        name: enq.customerName,
        phone: enq.mobile,
        email: "",
        nationality: "",
        referredBy: "Walk-in",
        bniMember: false,
        createdAt: today,
      };
      const newVeh = {
        id: nextId("V", data.vehicles),
        customerId: newCust.id,
        make: enq.vehicleBrand || "",
        model: enq.vehicleModel || "",
        year: enq.manufactureYear || "",
        plateNo: "",
        vin: "",
        color: "",
        mileage: "",
        registrationExpiry: "",
      };
      setData(d => ({
        ...d,
        customers: [...d.customers, newCust],
        vehicles:  [...d.vehicles, newVeh],
        // Remove enquiry from list entirely — it has moved to vehicles
        enquiries: d.enquiries.filter(e => e.id !== enq.id),
      }));
      showNotif(`✅ ${enq.customerName}'s ${enq.vehicleBrand} ${enq.vehicleModel} moved to Vehicles! Update the plate number.`);
      // Navigate to vehicles tab so user can see and complete the new record
      setActiveTab("vehicles");
    };

    const counts = { New: 0, Contacted: 0, Closed: 0 };
    enqs.forEach(e => { if (counts[e.status] !== undefined) counts[e.status]++; });

    return (
      <div>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, color:"#111827", margin:"0 0 4px" }}>📞 Enquiries ({enqs.length})</h2>
            <p style={{ margin:0, fontSize:13, color:"#6b7280" }}>Record incoming customer enquiries and convert them to vehicles when ready</p>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={()=>printDoc("Enquiry Register",`<h1>Enquiry Register</h1><table><tr><th>#</th><th>ID</th><th>Date</th><th>Customer</th><th>Mobile</th><th>Brand</th><th>Model</th><th>Year</th><th>Status</th><th>Complaints</th></tr>${enqs.map((e,i)=>`<tr><td>${i+1}</td><td>${e.id}</td><td>${e.date}</td><td>${e.customerName}</td><td>${e.mobile}</td><td>${e.vehicleBrand||"—"}</td><td>${e.vehicleModel||"—"}</td><td>${e.manufactureYear||"—"}</td><td>${e.status}</td><td>${e.complaints||""}</td></tr>`).join("")}</table>`)}
              style={{ background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>🖨️ Print</button>
            <button onClick={()=>openModal("enquiry",{})}
              style={{ background:"#0f4c81", color:"#fff", border:"none", borderRadius:8, padding:"9px 18px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit" }}>
              ➕ New Enquiry
            </button>
          </div>
        </div>

        {makeDateBar("Filter Enquiries by Date:")}
        {/* Status summary pills */}
        <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap" }}>
          {["New","Contacted","Closed"].map(s => {
            const m = statusMeta[s];
            return (
              <div key={s} style={{ background:m.bg, border:`1px solid ${m.border}`, borderRadius:22, padding:"6px 16px", display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:13, fontWeight:700, color:m.col }}>{s}</span>
                <span style={{ background:m.col, color:"#fff", borderRadius:20, padding:"1px 8px", fontSize:11, fontWeight:700 }}>{counts[s]}</span>
              </div>
            );
          })}
        </div>

        {/* Enquiry cards */}
        {enqs.length === 0 && (
          <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:14, padding:"3rem", textAlign:"center", color:"#9ca3af" }}>
            <p style={{ fontSize:18, margin:"0 0 8px" }}>📞</p>
            <p style={{ margin:0, fontSize:14, fontWeight:500 }}>No enquiries yet.</p>
            <p style={{ margin:"4px 0 0", fontSize:12 }}>Click ➕ New Enquiry to record an incoming call or visit.</p>
          </div>
        )}

        <div style={{ display:"grid", gap:12 }}>
          {enqs.filter(e=>gInRange(e.date)).map((enq, idx) => {
            const m = statusMeta[enq.status] || statusMeta["New"];
            return (
              <div key={enq.id} style={{ background:"#fff", border:`1px solid ${m.border}`, borderLeft:`5px solid ${m.col}`, borderRadius:12, padding:"16px 18px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12, flexWrap:"wrap" }}>

                  {/* Left: Enquiry details */}
                  <div style={{ flex:1, minWidth:280 }}>
                    {/* Top row */}
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10, flexWrap:"wrap" }}>
                      <span style={{ background:"#f3f4f6", color:"#9ca3af", borderRadius:20, padding:"1px 8px", fontSize:11, fontWeight:600 }}>#{idx+1}</span>
                      <span style={{ fontWeight:800, fontSize:14, color:"#0f4c81" }}>{enq.id}</span>
                      <span style={{ background:m.bg, color:m.col, border:`1px solid ${m.border}`, borderRadius:20, padding:"2px 10px", fontSize:12, fontWeight:700 }}>{enq.status}</span>
                      <span style={{ fontSize:11, color:"#9ca3af" }}>📅 {enq.date}</span>
                      {enq.convertedVehicleId && <span style={{ background:"#f0fdf4", color:"#16a34a", border:"1px solid #86efac", borderRadius:20, padding:"2px 9px", fontSize:11, fontWeight:600 }}>🚗 Vehicle: {enq.convertedVehicleId}</span>}
                    </div>

                    {/* Customer + Vehicle info grid */}
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:12 }}>
                      <div style={{ background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:9, padding:"10px 14px" }}>
                        <p style={{ margin:"0 0 4px", fontSize:10, color:"#6b7280", fontWeight:700, letterSpacing:0.5 }}>CUSTOMER</p>
                        <p style={{ margin:"0 0 2px", fontWeight:800, fontSize:15 }}>{enq.customerName}</p>
                        <p style={{ margin:0, fontSize:13, color:"#0f4c81", fontWeight:600 }}>📞 {enq.mobile}</p>
                      </div>
                      <div style={{ background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:9, padding:"10px 14px" }}>
                        <p style={{ margin:"0 0 4px", fontSize:10, color:"#6b7280", fontWeight:700, letterSpacing:0.5 }}>VEHICLE</p>
                        <p style={{ margin:"0 0 2px", fontWeight:700, fontSize:14, color:"#374151" }}>
                          {[enq.vehicleBrand, enq.vehicleModel].filter(Boolean).join(" ") || "—"}
                        </p>
                        <p style={{ margin:0, fontSize:12, color:"#6b7280" }}>Year: {enq.manufactureYear||"—"}</p>
                      </div>
                    </div>

                    {/* Complaints */}
                    {enq.complaints && (
                      <div style={{ background:"#fffbeb", border:"1px solid #fde68a", borderRadius:9, padding:"10px 14px", marginBottom:enq.notes?8:0 }}>
                        <p style={{ margin:"0 0 4px", fontSize:10, color:"#92400e", fontWeight:700, letterSpacing:0.5 }}>🔧 COMPLAINTS / ISSUES</p>
                        <p style={{ margin:0, fontSize:13, color:"#78350f", lineHeight:1.6 }}>{enq.complaints}</p>
                      </div>
                    )}
                    {enq.notes && (
                      <p style={{ margin:"6px 0 0", fontSize:12, color:"#6b7280", fontStyle:"italic" }}>📝 {enq.notes}</p>
                    )}
                  </div>

                  {/* Right: Action buttons */}
                  <div style={{ display:"flex", flexDirection:"column", gap:8, minWidth:170 }}>
                    {/* Convert to Vehicle — main CTA */}
                    {enq.status !== "Converted" && (
                      <button onClick={()=>convertToVehicle(enq)}
                        style={{ background:"linear-gradient(135deg,#16a34a,#15803d)", color:"#fff", border:"none", borderRadius:9, padding:"10px 14px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"inherit", textAlign:"center" }}>
                        🚗 Convert to Vehicle
                      </button>
                    )}
                    {enq.status === "Converted" && (
                      <div style={{ background:"#dcfce7", border:"1px solid #86efac", borderRadius:9, padding:"9px 14px", textAlign:"center" }}>
                        <p style={{ margin:0, fontSize:12, fontWeight:700, color:"#166534" }}>✅ Converted to Vehicle</p>
                        <p style={{ margin:"2px 0 0", fontSize:11, color:"#16a34a" }}>{enq.convertedVehicleId}</p>
                      </div>
                    )}

                    {/* WhatsApp */}
                    <button onClick={()=>openWA(`Hello ${enq.customerName} 👋\n\nThank you for contacting *Al Enjazat Technical Works*.\n\nWe have received your enquiry regarding your *${enq.vehicleBrand||""} ${enq.vehicleModel||""}* (${enq.manufactureYear||""}).\n\nOur team will be in touch shortly to book your appointment.\n\n_Al Enjazat Technical Works · Qatar_`, enq.mobile)}
                      style={{ background:"#25D366", color:"#fff", border:"none", borderRadius:9, padding:"9px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"inherit" }}>
                      📲 WhatsApp Follow-up
                    </button>

                    {/* Status quick-change */}
                    <select value={enq.status} onChange={e=>{
                      setData(d=>({...d,enquiries:d.enquiries.map(x=>x.id===enq.id?{...x,status:e.target.value}:x)}));
                      showNotif(`Status → ${e.target.value}`);
                    }} style={{ padding:"8px 10px", border:"1px solid #d1d5db", borderRadius:9, fontSize:12, fontFamily:"inherit", cursor:"pointer", background:"#fff", outline:"none" }}>
                      {["New","Contacted","Closed"].map(s=><option key={s}>{s}</option>)}
                    </select>

                    {/* Edit & Delete */}
                    <div style={{ display:"flex", gap:6 }}>
                      <button onClick={()=>openModal("enquiry",{...enq})}
                        style={{ flex:1, background:"none", border:"1px solid #d1d5db", borderRadius:8, padding:"7px", cursor:"pointer", fontSize:11, fontFamily:"inherit" }}>✏️ Edit</button>
                      <button onClick={()=>deleteEnquiry(enq.id)}
                        style={{ flex:1, background:"#fff5f5", border:"1px solid #fca5a5", color:"#dc2626", borderRadius:8, padding:"7px", cursor:"pointer", fontSize:11, fontFamily:"inherit" }}>🗑️</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renders = { dashboard: renderDashboard, enquiries: renderEnquiries, vehicles: renderVehicles, calendar: renderCalendar, inspection: renderInspection, jobs: renderJobs, quotations: renderQuotations, invoices: renderInvoices, inventory: renderInventory, purchases: renderPurchases, suppliers: renderSuppliers, expenses: renderExpenses, reports: renderReports, sop: renderSOP, loyalty: renderLoyalty, alerts: renderAlerts, bni: renderBNI, staff: renderStaff, timesheet: renderTimesheet, settings: renderSettings };

  // ── Dark mode colour tokens ──────────────────────────────────
  // ── Translation dictionary ─────────────────────────────────
  const T = {
    // Sidebar
    dashboard:"Dashboard|لوحة التحكم", enquiries:"Enquiries|الاستفسارات",
    vehicles:"Vehicles|المركبات", calendar:"Calendar|التقويم",
    jobCards:"Job Cards|بطاقات العمل", quotations:"Quotations|عروض الأسعار",
    invoices:"Invoices|الفواتير", inventory:"Inventory|المخزون",
    purchases:"Purchases|المشتريات", suppliers:"Suppliers|الموردون",
    expenses:"Expenses|المصروفات", reports:"Reports|التقارير",
    sop:"SOP Manual|دليل الإجراءات", loyalty:"Loyalty|الولاء",
    alerts:"Alerts|التنبيهات", bni:"BNI Network|شبكة BNI",
    staff:"Staff|الموظفون", timesheet:"Timesheet|جدول الحضور",
    inspection:"Inspection|الفحص", settings:"Settings|الإعدادات",
    // Common actions
    save:"Save|حفظ", cancel:"Cancel|إلغاء", edit:"Edit|تعديل",
    delete:"Delete|حذف", print:"Print|طباعة", search:"Search|بحث",
    addNew:"Add New|إضافة جديد", close:"Close|إغلاق",
    noData:"No data|لا توجد بيانات", loading:"Loading|جار التحميل",
    // Invoice
    invoiceTotal:"INVOICE TOTAL|إجمالي الفاتورة",
    amountPaid:"Amount Paid|المبلغ المدفوع",
    balanceDue:"BALANCE DUE|المبلغ المستحق",
    paidInFull:"PAID IN FULL|مدفوع بالكامل",
    subTotal:"Sub-total|المجموع الفرعي",
    discount:"Discount|خصم",
    loyaltyDiscount:"Loyalty Discount|خصم الولاء",
    noVat:"No VAT Applied|لا ضريبة قيمة مضافة",
    // Job card
    jobType:"Job Type|نوع العمل", priority:"Priority|الأولوية",
    assignedTo:"Assigned To|مسند إلى", status:"Status|الحالة",
    estimatedCost:"Est. Cost|التكلفة التقديرية",
    description:"Description|الوصف", checklist:"Checklist|قائمة التحقق",
    // Inspection
    vehicleInspection:"Vehicle Inspection|فحص المركبة",
    inspectionForm:"Inspection Form|نموذج الفحص",
    condition:"Condition|الحالة", good:"Good|جيد",
    fair:"Fair|مقبول", poor:"Poor|سيء", na:"N/A|غير قابل للتطبيق",
    addNote:"Add Note|إضافة ملاحظة", addPhoto:"Add Photo|إضافة صورة",
    sendToCustomer:"Send to Customer|إرسال للعميل",
    // Dashboard
    totalRevenue:"Total Revenue|إجمالي الإيرادات",
    openJobs:"Open Jobs|الأعمال المفتوحة",
    paidInvoices:"Paid Invoices|الفواتير المدفوعة",
    // Customer
    customer:"Customer|العميل", vehicle:"Vehicle|المركبة",
    phone:"Phone|الهاتف", email:"Email|البريد الإلكتروني",
    // General
    date:"Date|التاريخ", total:"Total|المجموع",
    notes:"Notes|الملاحظات", name:"Name|الاسم",
    ref:"Reference|المرجع", category:"Category|الفئة",
  };
  const t = key => {
    const val = T[key];
    if (!val) return key;
    const [en, ar] = val.split("|");
    return AR ? ar : en;
  };

  const dm = darkMode;
  const C = {
    bg:       dm?"#0f172a":"#f8fafc",
    card:     dm?"#1e293b":"#ffffff",
    cardBorder:dm?"#334155":"#e5e7eb",
    sidebar:  dm?"#0a0f1e":"#0c1a2e",
    topbar:   dm?"#1e293b":"#ffffff",
    topBorder:dm?"#334155":"#e5e7eb",
    text1:    dm?"#f1f5f9":"#111827",
    text2:    dm?"#94a3b8":"#374151",
    text3:    dm?"#64748b":"#6b7280",
    text4:    dm?"#475569":"#9ca3af",
    inp:      dm?"#0f172a":"#ffffff",
    inpBorder:dm?"#475569":"#d1d5db",
    inpText:  dm?"#f1f5f9":"#111827",
    rowAlt:   dm?"#1e293b":"#fafafa",
    rowHover: dm?"#334155":"#f0f6ff",
    tblHead:  dm?"#0f4c81":"#0f4c81",
    divider:  dm?"#334155":"#f3f4f6",
    mutedBg:  dm?"#1e293b":"#f9fafb",
  };

  return (
    <div dir={AR?"rtl":"ltr"} style={{ fontFamily: AR?"'Segoe UI','Arial',Tahoma,sans-serif":"'Segoe UI',system-ui,sans-serif", background:C.bg, minHeight:"100vh", display:"flex", transition:"background 0.2s" }}>
      {notification && (
        <div style={{ position: "fixed", top: 20, right: 20, background: notification.type === "error" ? "#fee2e2" : "#dcfce7", color: notification.type === "error" ? "#991b1b" : "#166534", border: `1px solid ${notification.type === "error" ? "#fca5a5" : "#86efac"}`, borderRadius: 10, padding: "12px 20px", zIndex: 2000, fontSize: 14, fontWeight: 500, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          {notification.msg}
        </div>
      )}

      {/* Sidebar */}
      <div style={{ width:210, background:C.sidebar, minHeight:"100vh", padding:"0 0 20px", flexShrink:0, display:"flex", flexDirection:"column", transition:"background 0.2s" }}>
        <div style={{ padding: "16px 14px 14px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:6 }}>
            <svg width="36" height="36" viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="40" fill="#0f4c81"/>
              <path d="M14 52 Q20 30 40 26 Q60 30 66 52" stroke="#f59e0b" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
              <circle cx="40" cy="44" r="10" fill="none" stroke="#f59e0b" strokeWidth="3"/>
              <circle cx="40" cy="44" r="3" fill="#f59e0b"/>
              <rect x="22" y="50" width="8" height="5" rx="2.5" fill="white"/>
              <rect x="50" y="50" width="8" height="5" rx="2.5" fill="white"/>
              <path d="M36 44 L28 36" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 10, color: "#f1f5f9", letterSpacing: 0.5, lineHeight:1.3 }}>AL ENJAZAT</p>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 9, color: "#f59e0b", letterSpacing: 0.3 }}>TECHNICAL WORKS</p>
            </div>
          </div>
          {settings.logoData && <img src={settings.logoData} alt="logo" style={{ height: 32, maxWidth: 140, objectFit: "contain", marginTop: 4, borderRadius: 4 }} />}
          <p style={{ margin: "0", fontSize: 10, color: "#64748b" }}>Vehicle Service · Qatar</p>
        </div>
        <nav style={{ paddingTop: 8, flex:1 }}>
          {tabs.map(t => {
            const todayISO = new Date().toISOString().split("T")[0];
            let alertCount = 0;
            if (t.id === "alerts") {
              data.vehicles.forEach(v => {
                if (v.registrationExpiry) {
                  const d = Math.round((new Date(v.registrationExpiry) - new Date(todayISO)) / 864e5);
                  if (d <= settings.regAlertDays) alertCount++;
                }
              });
              data.vehicles.forEach(v => {
                const lastDone = data.jobs
                  .filter(j => j.vehicleId === v.id && j.status === "Completed" && j.endDate)
                  .sort((a,b) => new Date(b.endDate) - new Date(a.endDate))[0];
                if (lastDone) {
                  const days = Math.round((new Date(todayISO) - new Date(lastDone.endDate)) / 864e5);
                  if (days >= settings.serviceAlertDays) alertCount++;
                }
              });
              // Low stock
              alertCount += data.inventory.filter(i=>i.type==="Part"&&(i.minQty||0)>0&&(i.qty||0)<=(i.minQty||0)).length;
              // Overdue invoices
              alertCount += data.invoices.filter(i=>i.status!=="Paid"&&i.dueDate&&i.dueDate<todayISO).length;
              // Expiring staff docs
              data.staff.forEach(s=>{
                [s.passportExpiry,s.qidExpiry,s.contractEnd].forEach(d=>{
                  if(d&&Math.round((new Date(d)-new Date(todayISO))/864e5)<=30) alertCount++;
                });
              });
            }
            // New enquiries badge
            const enqNew = t.id === "enquiries" ? (data.enquiries||[]).filter(e=>e.status==="New").length : 0;
            return (
              <button key={t.id} onClick={() => { setActiveTab(t.id); setSearchTerm(""); if (t.id !== "reports") { setReportTab(null); setCustTab(null); } if (t.id !== "settings") setSettingsTab(null); }}
                style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "9px 14px", background: activeTab === t.id ? "#0f4c81" : "transparent", border: "none", cursor: "pointer", color: activeTab === t.id ? "#fff" : "#94a3b8", fontSize: 12, textAlign: "left", transition: "all 0.15s" }}>
                <span style={{fontSize:15}}>{t.icon}</span>
                <span style={{ flex: 1 }}>{t.label}</span>
                {alertCount > 0 && (
                  <span style={{ background: "#dc2626", color: "#fff", borderRadius: 20, padding: "1px 7px", fontSize: 10, fontWeight: 700 }}>{alertCount}</span>
                )}
                {enqNew > 0 && (
                  <span style={{ background: "#f59e0b", color: "#fff", borderRadius: 20, padding: "1px 7px", fontSize: 10, fontWeight: 700 }}>{enqNew}</span>
                )}
              </button>
            );
          })}
        </nav>
        <div style={{padding:"10px 14px",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
          <button onClick={()=>setDarkMode(!darkMode)}
            style={{ display:"flex", alignItems:"center", gap:8, width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"7px 10px", cursor:"pointer", color:"#94a3b8", fontSize:11, fontFamily:"inherit", marginBottom:5, justifyContent:"space-between" }}>
            <span>{dm?"☀️ Light Mode":"🌙 Dark Mode"}</span>
            <span style={{ background:dm?"#f59e0b":"#374151", borderRadius:20, padding:"1px 8px", fontSize:10, fontWeight:600, color:"#fff" }}>{dm?"ON":"OFF"}</span>
          </button>
          <button onClick={()=>setLang(lang==="en"?"ar":"en")}
            style={{ display:"flex", alignItems:"center", gap:8, width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"7px 10px", cursor:"pointer", color:"#94a3b8", fontSize:11, fontFamily:"inherit", marginBottom:6, justifyContent:"space-between" }}>
            <span>{lang==="en"?"🇶🇦 العربية":"🇬🇧 English"}</span>
            <span style={{ background:"#0f4c81", borderRadius:20, padding:"1px 8px", fontSize:10, fontWeight:600, color:"#fff" }}>{lang==="en"?"AR":"EN"}</span>
          </button>
          <p style={{margin:0,fontSize:9,color:"#475569",textAlign:"center"}}>© 2025 Al Enjazat · ERP v11</p>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", maxHeight:"100vh", overflow:"hidden" }}>

        {/* ── Global top bar — search + breadcrumb ── */}
        <div style={{ background:C.topbar, borderBottom:`1px solid ${C.topBorder}`, padding:"10px 24px", display:"flex", alignItems:"center", gap:14, flexShrink:0, transition:"background 0.2s" }}>
          {/* Search input */}
          <div style={{ position:"relative", flex:1, maxWidth:420 }}>
            <span style={{ position:"absolute", left:11, top:"50%", transform:"translateY(-50%)", fontSize:15, color:C.text4, pointerEvents:"none" }}>🔍</span>
            <input
              value={searchTerm}
              onChange={e=>setSearchTerm(e.target.value)}
              placeholder={`Search ${tabs.find(t=>t.id===activeTab)?.label||""}…`}
              style={{ width:"100%", padding:"8px 12px 8px 36px", border:`1px solid ${C.inpBorder}`, borderRadius:9, fontSize:13, fontFamily:"inherit", outline:"none", background:C.mutedBg, color:C.inpText, transition:"background 0.2s" }}
              onFocus={e=>e.target.style.borderColor="#0f4c81"}
              onBlur={e=>e.target.style.borderColor=C.inpBorder}
            />
            {searchTerm && (
              <button onClick={()=>setSearchTerm("")}
                style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", color:C.text4, fontSize:16, lineHeight:1, padding:0 }}>✕</button>
            )}
          </div>

          {/* Breadcrumb */}
          <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:C.text3, flex:1 }}>
            <span style={{ fontSize:15 }}>{tabs.find(t=>t.id===activeTab)?.icon}</span>
            <span style={{ fontWeight:700, color:C.text2 }}>{tabs.find(t=>t.id===activeTab)?.label}</span>
            {reportTab && (<>
              <span style={{ color:C.divider }}>›</span>
              <span style={{ color:"#0f4c81", fontWeight:600 }}>
                {["sales","purchase","statement","ageing"].includes(reportTab) ? "Sales & Receivables" :
                 ["pnl","trial","balance"].includes(reportTab) ? "Financial Statements" : "CRM & Customers"}
              </span>
              <span style={{ color:C.divider }}>›</span>
              <span style={{ color:C.text2 }}>
                {reportTab==="sales"?"Sales Report":reportTab==="purchase"?"Purchase Report":reportTab==="statement"?"Statement of Accounts":
                 reportTab==="ageing"?"Ageing Bills":reportTab==="pnl"?"Profit & Loss":reportTab==="trial"?"Trial Balance":
                 reportTab==="balance"?"Balance Sheet":reportTab==="customers"?"Customers":"Vehicle Service History"}
              </span>
            </>)}
            {settingsTab && (<>
              <span style={{ color:C.divider }}>›</span>
              <span style={{ color:"#0f4c81", fontWeight:600 }}>
                {settingsTab==="logo"?"Company Logo":settingsTab==="company"?"Company Information":settingsTab==="alerts"?"Alert Thresholds":
                 settingsTab==="loyalty"?"Loyalty Programme":settingsTab==="info"?"Application Info":"Planned Upgrades"}
              </span>
            </>)}
          </div>

          {/* Pill */}
          <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
            {searchTerm && (
              <span style={{ background:"#eff6ff", color:"#0f4c81", border:"1px solid #bfdbfe", borderRadius:20, padding:"3px 12px", fontSize:11, fontWeight:600 }}>
                🔍 "{searchTerm}"
              </span>
            )}
            <span style={{ background:dm?"#1e293b":"#f0fdf4", color:dm?"#94a3b8":"#16a34a", border:`1px solid ${dm?"#334155":"#86efac"}`, borderRadius:20, padding:"4px 12px", fontSize:11, fontWeight:600 }}>
              {new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}
            </span>
          </div>
        </div>

        {/* ── Scrollable content area ── */}
        <div style={{ flex:1, padding:"20px 24px", overflowY:"auto", background:C.bg, transition:"background 0.2s" }}>
          {renders[activeTab]?.()}
        </div>
      </div>

      {renderModal()}
    </div>
  );
}
