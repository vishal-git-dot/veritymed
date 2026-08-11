/* ==========================================================================
   VERITYMED — Mock Data
   Frontend-only prototype. No backend. Everything below is sample content
   used to demonstrate the UI and workflows.
   ========================================================================== */

const BRAND = { name: 'VerityMed', tag: 'Verified Supply Network', support: 'support@veritymed-demo.com', phone: '(800) 555-0142' };

const CATEGORIES = [
  { id:'ppe', name:'PPE & Protective Equipment', icon:'shield', count:86, color:'teal', desc:'Masks, gloves, gowns & face protection' },
  { id:'diagnostic', name:'Diagnostic Equipment', icon:'stethoscope', count:54, color:'blue', desc:'Monitors, scopes & exam tools' },
  { id:'surgical', name:'Surgical Instruments', icon:'scalpel', count:112, color:'navy', desc:'Precision instruments & kits' },
  { id:'wound-care', name:'Wound Care & Dressings', icon:'bandage', count:68, color:'red', desc:'Dressings, tapes & closures' },
  { id:'injection', name:'Injection & IV Supplies', icon:'syringe', count:97, color:'teal', desc:'Syringes, needles & IV sets' },
  { id:'pharma', name:'Pharmaceuticals', icon:'pill', count:143, color:'amber', desc:'Rx & OTC medications' },
  { id:'mobility', name:'Mobility & Patient Care', icon:'wheelchair', count:41, color:'blue', desc:'Mobility aids & patient support' },
  { id:'sterilization', name:'Sterilization & Disinfection', icon:'spray', count:39, color:'green', desc:'Autoclaves & disinfectants' },
  { id:'lab', name:'Lab Supplies & Reagents', icon:'flask', count:76, color:'navy', desc:'Test tubes, reagents & lab tools' },
  { id:'furniture', name:'Clinic Furniture', icon:'bed', count:28, color:'amber', desc:'Exam tables & clinic fit-out' },
];

const PRODUCTS = [
  { id:'p001', sku:'VM-11042-A', name:'Nitrile Examination Gloves, Powder-Free', category:'ppe', manufacturer:'ProGuard Medical', price:18.40, unit:'box of 200', rating:4.7, reviews:214, stock:1840, badge:'Best Seller', icon:'glove', desc:'Textured fingertip nitrile gloves offering reliable barrier protection for exams and procedures. Latex-free and powder-free for sensitive skin.', specs:{ Material:'Nitrile', Sizes:'XS – XL', Sterility:'Non-sterile', 'Box Count':'200 gloves' } },
  { id:'p002', sku:'VM-11098-B', name:'3-Ply Surgical Face Masks (ASTM Level 3)', category:'ppe', manufacturer:'ProGuard Medical', price:12.90, unit:'box of 50', rating:4.6, reviews:168, stock:2210, badge:'Best Seller', icon:'mask', desc:'High-filtration surgical masks with fluid resistance, adjustable nose bridge and soft ear loops. Meets ASTM Level 3 standard.', specs:{ Filtration:'≥98% BFE', Layers:'3-ply', Type:'ASTM Level 3' } },
  { id:'p003', sku:'VM-11150-C', name:'Isolation Gowns, AAMI Level 2', category:'ppe', manufacturer:'SafeBarrier Inc.', price:64.00, unit:'case of 25', rating:4.4, reviews:76, stock:340, badge:null, icon:'gown', desc:'Fluid-resistant isolation gowns with knit cuffs, designed for moderate-risk clinical procedures.', specs:{ Rating:'AAMI Level 2', Closure:'Rear tie', 'Case Count':'25 gowns' } },
  { id:'p004', sku:'VM-11203-D', name:'N95 Particulate Respirators', category:'ppe', manufacturer:'AirSeal Health', price:34.50, unit:'box of 20', rating:4.8, reviews:301, stock:96, badge:'Low Stock', icon:'mask', desc:'NIOSH-approved N95 respirators providing ≥95% filtration of airborne particulates. Cup-style design for a secure seal.', specs:{ Filtration:'≥95%', Approval:'NIOSH', Fit:'Cup-style' } },
  { id:'p005', sku:'VM-12044-A', name:'Digital Blood Pressure Monitor', category:'diagnostic', manufacturer:'CardioTech', price:89.00, unit:'each', rating:4.5, reviews:132, stock:210, badge:null, icon:'monitor', desc:'Automatic upper-arm blood pressure monitor with irregular heartbeat detection and clinic-grade accuracy.', specs:{ Accuracy:'±3 mmHg', Cuff:'22–42 cm', Memory:'99 readings' } },
  { id:'p006', sku:'VM-12071-B', name:'Pulse Oximeter, Fingertip', category:'diagnostic', manufacturer:'CardioTech', price:24.75, unit:'each', rating:4.6, reviews:288, stock:640, badge:'Best Seller', icon:'monitor', desc:'Fast, accurate SpO2 and pulse rate readings with a bright OLED display, ideal for exam rooms and home visits.', specs:{ 'SpO2 Range':'70–100%', Display:'OLED', Battery:'2x AAA' } },
  { id:'p007', sku:'VM-12119-C', name:'Stainless Steel Stethoscope, Dual-Head', category:'diagnostic', manufacturer:'AcuScope', price:42.00, unit:'each', rating:4.9, reviews:412, stock:380, badge:'Best Seller', icon:'stethoscope', desc:'Precision-tuned dual-head chestpiece for clear diagnostic auscultation. Latex-free tubing.', specs:{ Head:'Dual (bell/diaphragm)', Tubing:'PVC, latex-free', Length:'28 in' } },
  { id:'p008', sku:'VM-12162-D', name:'Infrared Forehead Thermometer', category:'diagnostic', manufacturer:'CardioTech', price:31.20, unit:'each', rating:4.3, reviews:95, stock:410, badge:null, icon:'thermometer', desc:'Non-contact infrared thermometer for fast, hygienic temperature screening in clinical settings.', specs:{ Range:'32–43°C', 'Read Time':'1 second', Memory:'30 readings' } },
  { id:'p009', sku:'VM-13021-A', name:'Disposable Scalpel Blades #10', category:'surgical', manufacturer:'PrecisionEdge', price:22.00, unit:'box of 100', rating:4.7, reviews:64, stock:520, badge:null, icon:'scalpel', desc:'Individually foil-wrapped, sterile stainless steel scalpel blades for single-use surgical precision.', specs:{ Material:'Carbon steel', Size:'#10', Sterility:'Sterile, single-use' } },
  { id:'p010', sku:'VM-13055-B', name:'Surgical Suture Kit, Absorbable', category:'surgical', manufacturer:'PrecisionEdge', price:58.90, unit:'box of 12', rating:4.5, reviews:47, stock:150, badge:null, icon:'kit', desc:'Braided absorbable sutures with reverse cutting needles for general soft-tissue closure.', specs:{ Material:'Polyglactin', Gauge:'3-0 / 4-0', 'Absorb Time':'56–70 days' } },
  { id:'p011', sku:'VM-13088-C', name:'Hemostat Forceps, Curved 5.5in', category:'surgical', manufacturer:'PrecisionEdge', price:16.40, unit:'each', rating:4.6, reviews:38, stock:260, badge:null, icon:'forceps', desc:'Reusable stainless steel hemostat with serrated jaws and secure ratchet lock.', specs:{ Material:'Surgical steel', Length:'5.5 in', Style:'Curved, ratchet lock' } },
  { id:'p012', sku:'VM-13114-D', name:'Surgical Instrument Tray Set', category:'surgical', manufacturer:'MedForge', price:214.00, unit:'set of 18', rating:4.8, reviews:29, stock:44, badge:'New', icon:'kit', desc:'Autoclavable 18-piece general surgery tray covering common minor-procedure instruments.', specs:{ Pieces:'18', Case:'Autoclavable tray', Warranty:'2 years' } },
  { id:'p013', sku:'VM-14032-A', name:'Sterile Gauze Pads 4×4in', category:'wound-care', manufacturer:'HealWell', price:19.60, unit:'pack of 200', rating:4.6, reviews:143, stock:980, badge:null, icon:'bandage', desc:'Highly absorbent, non-shedding 12-ply gauze pads individually wrapped for sterility.', specs:{ Size:'4×4 in', Ply:'12-ply', Count:'200 pads' } },
  { id:'p014', sku:'VM-14061-B', name:'Self-Adhesive Elastic Bandage', category:'wound-care', manufacturer:'HealWell', price:47.00, unit:'case of 36', rating:4.5, reviews:88, stock:310, badge:null, icon:'bandage', desc:'Cohesive wrap that adheres to itself, not skin — ideal for securing dressings and light compression.', specs:{ Width:'3 in', Length:'5 yd stretched', Case:'36 rolls' } },
  { id:'p015', sku:'VM-14093-C', name:'Transparent Wound Dressing Film', category:'wound-care', manufacturer:'HealWell', price:28.30, unit:'box of 50', rating:4.4, reviews:52, stock:270, badge:null, icon:'bandage', desc:'Breathable, waterproof polyurethane film dressing offering a protective barrier while allowing wound visibility.', specs:{ Material:'Polyurethane', Size:'6×7 cm', Box:'50 units' } },
  { id:'p016', sku:'VM-15012-A', name:'Luer-Lock Syringes 10ml', category:'injection', manufacturer:'FlowMed', price:21.90, unit:'box of 100', rating:4.7, reviews:176, stock:1120, badge:'Best Seller', icon:'syringe', desc:'Precision-graduated single-use syringes with secure luer-lock tips, latex-free.', specs:{ Capacity:'10 ml', Tip:'Luer-lock', Sterility:'Sterile, single-use' } },
  { id:'p017', sku:'VM-15048-B', name:'IV Administration Set, 20 drop', category:'injection', manufacturer:'FlowMed', price:63.20, unit:'box of 50', rating:4.5, reviews:59, stock:190, badge:null, icon:'iv', desc:'Standard gravity IV set with roller clamp and universal spike, DEHP-free tubing.', specs:{ 'Drop Rate':'20 gtt/ml', Length:'83 in', Material:'DEHP-free PVC' } },
  { id:'p018', sku:'VM-15076-C', name:'Butterfly Needle Infusion Set 23G', category:'injection', manufacturer:'FlowMed', price:29.40, unit:'box of 50', rating:4.6, reviews:71, stock:83, badge:'Low Stock', icon:'syringe', desc:'Winged infusion sets for reliable venous access with reduced needle stick anxiety.', specs:{ Gauge:'23G', 'Tubing Length':'12 in', Box:'50 units' } },
  { id:'p019', sku:'VM-16021-A', name:'Amoxicillin 500mg Capsules', category:'pharma', manufacturer:'NovaPharm', price:76.00, unit:'bottle of 500', rating:4.6, reviews:41, stock:120, badge:null, icon:'pill', rx:true, desc:'Broad-spectrum antibiotic capsules for bacterial infections. Requires valid prescribing credentials on file.', specs:{ Strength:'500 mg', Form:'Capsule', Bottle:'500 count' } },
  { id:'p020', sku:'VM-16055-B', name:'Ibuprofen 200mg Tablets', category:'pharma', manufacturer:'NovaPharm', price:34.20, unit:'bottle of 1000', rating:4.5, reviews:67, stock:340, badge:null, icon:'pill', desc:'NSAID pain and inflammation relief tablets for general clinical dispensing.', specs:{ Strength:'200 mg', Form:'Tablet', Bottle:'1000 count' } },
  { id:'p021', sku:'VM-16091-C', name:'Lidocaine Injectable 2%', category:'pharma', manufacturer:'NovaPharm', price:112.00, unit:'box of 25 vials', rating:4.7, reviews:33, stock:58, badge:null, icon:'vial', rx:true, desc:'Local anesthetic solution for infiltration and nerve block procedures. Controlled dispensing — requires DEA verification.', specs:{ Concentration:'2%', 'Vial Size':'20 ml', Box:'25 vials' } },
  { id:'p022', sku:'VM-17015-A', name:'Folding Wheelchair, Standard', category:'mobility', manufacturer:'MoveEasy', price:189.00, unit:'each', rating:4.4, reviews:52, stock:37, badge:null, icon:'wheelchair', desc:'Lightweight steel-frame folding wheelchair with padded armrests and swing-away footrests.', specs:{ 'Seat Width':'18 in', 'Weight Capacity':'250 lb', Frame:'Steel, folding' } },
  { id:'p023', sku:'VM-17042-B', name:'Adjustable Crutches, Aluminum', category:'mobility', manufacturer:'MoveEasy', price:38.50, unit:'pair', rating:4.3, reviews:24, stock:96, badge:null, icon:'wheelchair', desc:'Height-adjustable underarm crutches with contoured hand grips, sold in pairs.', specs:{ Material:'Aluminum', Height:'Adjustable', Capacity:'300 lb' } },
  { id:'p024', sku:'VM-18010-A', name:'Examination Table, Electric Height', category:'furniture', manufacturer:'ClinicLine', price:1240.00, unit:'each', rating:4.8, reviews:19, stock:8, badge:'New', icon:'bed', desc:'Electric-adjustable exam table with memory presets and upholstered top for patient comfort.', specs:{ 'Height Range':'18–36 in', Capacity:'500 lb', Upholstery:'Medical-grade vinyl' } },
  { id:'p025', sku:'VM-19022-A', name:'Autoclave Sterilizer, 18L', category:'sterilization', manufacturer:'SteriTech', price:890.00, unit:'each', rating:4.7, reviews:22, stock:14, badge:null, icon:'sterilizer', desc:'Class B tabletop autoclave with programmable cycles for full instrument sterilization.', specs:{ Capacity:'18 L', Class:'Class B', Cycles:'6 programmable' } },
  { id:'p026', sku:'VM-19051-B', name:'70% Isopropyl Alcohol Solution', category:'sterilization', manufacturer:'SteriTech', price:96.00, unit:'case of 12 gal', rating:4.5, reviews:38, stock:210, badge:null, icon:'spray', desc:'Multi-surface disinfecting alcohol solution for instruments and surfaces.', specs:{ Concentration:'70%', 'Unit Size':'1 gallon', Case:'12 units' } },
  { id:'p027', sku:'VM-19078-C', name:'Surface Disinfectant Wipes', category:'sterilization', manufacturer:'SteriTech', price:54.00, unit:'case of 12', rating:4.6, reviews:91, stock:330, badge:'Best Seller', icon:'spray', desc:'EPA-registered wide-spectrum disinfecting wipes for exam rooms and equipment.', specs:{ Canister:'160 wipes', Case:'12 canisters', Kill:'99.9% pathogens' } },
  { id:'p028', sku:'VM-20014-A', name:'Vacutainer Blood Collection Tubes', category:'lab', manufacturer:'LabCore', price:27.80, unit:'box of 100', rating:4.6, reviews:58, stock:640, badge:null, icon:'vial', desc:'Color-coded vacuum blood collection tubes for a range of laboratory tests.', specs:{ Draw:'4 ml', Additive:'K2 EDTA', Box:'100 tubes' } },
  { id:'p029', sku:'VM-20041-B', name:'Microscope Slides, Frosted End', category:'lab', manufacturer:'LabCore', price:16.90, unit:'box of 144', rating:4.4, reviews:27, stock:410, badge:null, icon:'flask', desc:'Precision-ground glass microscope slides with a frosted writing surface.', specs:{ Size:'75×25 mm', Thickness:'1.0 mm', Box:'144 slides' } },
  { id:'p030', sku:'VM-20077-C', name:'Centrifuge, Benchtop 8-Place', category:'lab', manufacturer:'LabCore', price:610.00, unit:'each', rating:4.7, reviews:16, stock:11, badge:null, icon:'sterilizer', desc:'Compact benchtop centrifuge with digital speed and timer control for routine lab separation.', specs:{ Capacity:'8×15 ml', 'Max Speed':'4,000 rpm', Display:'Digital' } },
];

const ORDERS = [
  { id:'ORD-58231', date:'2026-08-01', status:'Delivered', items:[{p:'p001',qty:4},{p:'p002',qty:2}], total:98.40, tracking:'1Z-VM-58231-US', clinic:'Alcott of Harbor Family Clinic' },
  { id:'ORD-58198', date:'2026-07-27', status:'Shipped', items:[{p:'p007',qty:1},{p:'p006',qty:3}], total:116.25, tracking:'1Z-VM-58198-US', clinic:'Alcott of Harbor Family Clinic' },
  { id:'ORD-58144', date:'2026-07-19', status:'Out for Delivery', items:[{p:'p016',qty:5},{p:'p013',qty:2}], total:148.70, tracking:'1Z-VM-58144-US', clinic:'Alcott of Harbor Family Clinic' },
  { id:'ORD-58090', date:'2026-07-10', status:'Processing', items:[{p:'p025',qty:1}], total:890.00, tracking:'1Z-VM-58090-US', clinic:'Alcott of Harbor Family Clinic' },
  { id:'ORD-58022', date:'2026-06-29', status:'Delivered', items:[{p:'p003',qty:2},{p:'p004',qty:3}], total:231.50, tracking:'1Z-VM-58022-US', clinic:'Alcott of Harbor Family Clinic' },
  { id:'ORD-57951', date:'2026-06-14', status:'Cancelled', items:[{p:'p022',qty:1}], total:189.00, tracking:'—', clinic:'Alcott of Harbor Family Clinic' },
  { id:'ORD-57880', date:'2026-06-02', status:'Delivered', items:[{p:'p009',qty:1},{p:'p011',qty:2},{p:'p010',qty:1}], total:113.70, tracking:'1Z-VM-57880-US', clinic:'Alcott of Harbor Family Clinic' },
  { id:'ORD-57812', date:'2026-05-21', status:'Delivered', items:[{p:'p019',qty:1},{p:'p020',qty:1}], total:110.20, tracking:'1Z-VM-57812-US', clinic:'Alcott of Harbor Family Clinic' },
];

const TRACKING_STEPS = {
  'Processing': 0, 'Confirmed':1, 'Shipped':2, 'Out for Delivery':3, 'Delivered':4
};

const ADMIN_USERS = [
  { id:'USR-1042', name:'Dr. Elena Marsh', clinic:'Harbor Family Clinic', email:'e.marsh@harborclinic-demo.com', phone:'(415) 555-0118', license:'CA-MD-88213', specialty:'Family Medicine', status:'verified', joined:'2025-11-02', orders:14, spent:2140.30 },
  { id:'USR-1043', name:'Dr. Owen Petrakis', clinic:'Bright Smile Dental Group', email:'o.petrakis@brightsmile-demo.com', phone:'(206) 555-0172', license:'WA-DDS-44092', specialty:'Dentistry', status:'pending', joined:'2026-07-29', orders:0, spent:0 },
  { id:'USR-1044', name:'Dr. Priya Nadkarni', clinic:'Sunridge Pediatrics', email:'p.nadkarni@sunridgepeds-demo.com', phone:'(512) 555-0143', license:'TX-MD-30187', specialty:'Pediatrics', status:'verified', joined:'2025-09-14', orders:31, spent:5820.10 },
  { id:'USR-1045', name:'Dr. Marcus Feld', clinic:'Feld Orthopedic Associates', email:'m.feld@feldortho-demo.com', phone:'(312) 555-0199', license:'IL-MD-77410', specialty:'Orthopedics', status:'rejected', joined:'2026-07-25', orders:0, spent:0 },
  { id:'USR-1046', name:'Dr. Adaeze Okonkwo', clinic:'Riverside Urgent Care', email:'a.okonkwo@riversideuc-demo.com', phone:'(773) 555-0166', license:'IL-MD-65590', specialty:'Emergency Medicine', status:'pending', joined:'2026-07-30', orders:0, spent:0 },
  { id:'USR-1047', name:'Dr. Sana Farooqi', clinic:'Willow Creek Women\'s Health', email:'s.farooqi@willowcreek-demo.com', phone:'(303) 555-0124', license:'CO-MD-51023', specialty:'OB/GYN', status:'verified', joined:'2025-12-19', orders:22, spent:3960.75 },
  { id:'USR-1048', name:'Dr. Tobias Lindqvist', clinic:'Lindqvist Dermatology', email:'t.lindqvist@lindqvistderm-demo.com', phone:'(617) 555-0187', license:'MA-MD-40218', specialty:'Dermatology', status:'suspended', joined:'2025-08-08', orders:9, spent:1410.00 },
  { id:'USR-1049', name:'Dr. Renee Castellanos', clinic:'Castellanos Family Practice', email:'r.castellanos@castellanosfp-demo.com', phone:'(602) 555-0155', license:'AZ-MD-29944', specialty:'Family Medicine', status:'pending', joined:'2026-08-02', orders:0, spent:0 },
  { id:'USR-1050', name:'Dr. Hyun-woo Baek', clinic:'Baek Physical Therapy Clinic', email:'h.baek@baekpt-demo.com', phone:'(714) 555-0138', license:'CA-PT-19082', specialty:'Physical Therapy', status:'verified', joined:'2025-10-27', orders:17, spent:2298.40 },
  { id:'USR-1051', name:'Dr. Imani Brooks', clinic:'Brooks Behavioral Health', email:'i.brooks@brooksbh-demo.com', phone:'(919) 555-0161', license:'NC-MD-83377', specialty:'Psychiatry', status:'verified', joined:'2025-07-15', orders:6, spent:842.60 },
  { id:'USR-1052', name:'Dr. Felix Andersson', clinic:'Andersson Sports Medicine', email:'f.andersson@anderssonsm-demo.com', phone:'(214) 555-0129', license:'TX-MD-91045', specialty:'Sports Medicine', status:'pending', joined:'2026-07-31', orders:0, spent:0 },
  { id:'USR-1053', name:'Dr. Grace Olumide', clinic:'Olumide Wellness Center', email:'g.olumide@olumidewc-demo.com', phone:'(404) 555-0192', license:'GA-MD-56671', specialty:'Internal Medicine', status:'verified', joined:'2025-06-03', orders:44, spent:7810.90 },
];

const DOCUMENT_TYPES = ['Medical License', 'DEA Registration', 'Business / Clinic Registration', 'Government-Issued ID', 'Malpractice Insurance Certificate'];

const VERIFICATION_QUEUE = [
  { id:'DOC-9021', user:'Dr. Owen Petrakis', clinic:'Bright Smile Dental Group', submitted:'2026-07-29', email:'o.petrakis@brightsmile-demo.com', phone:'(206) 555-0172', license:'WA-DDS-44092', specialty:'Dentistry', docs:[
      {type:'Medical License', file:'petrakis_dental_license.pdf', status:'pending'},
      {type:'Business / Clinic Registration', file:'brightsmile_business_cert.pdf', status:'pending'},
      {type:'Government-Issued ID', file:'petrakis_state_id.jpg', status:'pending'} ] },
  { id:'DOC-9022', user:'Dr. Adaeze Okonkwo', clinic:'Riverside Urgent Care', submitted:'2026-07-30', email:'a.okonkwo@riversideuc-demo.com', phone:'(773) 555-0166', license:'IL-MD-65590', specialty:'Emergency Medicine', docs:[
      {type:'Medical License', file:'okonkwo_md_license.pdf', status:'pending'},
      {type:'DEA Registration', file:'okonkwo_dea_cert.pdf', status:'pending'},
      {type:'Government-Issued ID', file:'okonkwo_passport.jpg', status:'pending'},
      {type:'Malpractice Insurance Certificate', file:'riverside_malpractice.pdf', status:'pending'} ] },
  { id:'DOC-9023', user:'Dr. Renee Castellanos', clinic:'Castellanos Family Practice', submitted:'2026-08-02', email:'r.castellanos@castellanosfp-demo.com', phone:'(602) 555-0155', license:'AZ-MD-29944', specialty:'Family Medicine', docs:[
      {type:'Medical License', file:'castellanos_license.pdf', status:'pending'},
      {type:'Business / Clinic Registration', file:'castellanos_biz_cert.pdf', status:'pending'},
      {type:'Government-Issued ID', file:'castellanos_dl.jpg', status:'pending'} ] },
  { id:'DOC-9024', user:'Dr. Felix Andersson', clinic:'Andersson Sports Medicine', submitted:'2026-07-31', email:'f.andersson@anderssonsm-demo.com', phone:'(214) 555-0129', license:'TX-MD-91045', specialty:'Sports Medicine', docs:[
      {type:'Medical License', file:'andersson_license.pdf', status:'pending'},
      {type:'DEA Registration', file:'andersson_dea.pdf', status:'pending'},
      {type:'Government-Issued ID', file:'andersson_id.jpg', status:'pending'} ] },
];

const NOTIFICATIONS = [
  { id:1, type:'order', title:'Order shipped', message:'ORD-58198 has left the distribution center and is on its way.', time:'2 hours ago', read:false },
  { id:2, type:'verification', title:'Verification approved', message:'Your account is fully verified — start ordering right away.', time:'1 day ago', read:false },
  { id:3, type:'order', title:'Order delivered', message:'ORD-58231 was delivered and signed for at your clinic.', time:'2 days ago', read:true },
  { id:4, type:'system', title:'New catalog items', message:'42 new SKUs were added to Diagnostic Equipment this week.', time:'3 days ago', read:true },
  { id:5, type:'promo', title:'Bulk pricing unlocked', message:'You now qualify for Tier 2 volume pricing on PPE essentials.', time:'5 days ago', read:true },
  { id:6, type:'order', title:'Payment receipt available', message:'Invoice INV-58090 is ready to download from Order History.', time:'1 week ago', read:true },
  { id:7, type:'system', title:'Scheduled maintenance', message:'Brief platform maintenance is planned for Aug 9, 2–3 AM ET.', time:'1 week ago', read:true },
];

const ADMIN_NOTIFICATIONS = [
  { id:1, type:'verification', title:'3 new verification requests', message:'Documents submitted in the last 24 hours need review.', time:'35 min ago', read:false },
  { id:2, type:'order', title:'Large order placed', message:'Olumide Wellness Center placed a $1,240.00 order.', time:'2 hours ago', read:false },
  { id:3, type:'system', title:'Low stock alert', message:'N95 Particulate Respirators fell below the 100-unit threshold.', time:'4 hours ago', read:false },
  { id:4, type:'verification', title:'Verification rejected', message:'Dr. Marcus Feld\'s application was auto-flagged for expired license.', time:'1 day ago', read:true },
  { id:5, type:'system', title:'Weekly report ready', message:'Your Jul 28 – Aug 3 performance report has been generated.', time:'1 day ago', read:true },
];

const TESTIMONIALS = [
  { name:'Dr. Elena Marsh', role:'Family Medicine', clinic:'Harbor Family Clinic', quote:'Verification took less than two days and the ordering experience feels built for how a real clinic actually buys supplies — bulk units, clear lead times, no guesswork.', rating:5, initials:'EM' },
  { name:'Dr. Priya Nadkarni', role:'Pediatrics', clinic:'Sunridge Pediatrics', quote:'Reordering our monthly PPE and diagnostic consumables used to eat up an afternoon. Now it is a saved list and three clicks.', rating:5, initials:'PN' },
  { name:'Dr. Sana Farooqi', role:'OB/GYN', clinic:'Willow Creek Women\'s Health', quote:'Knowing every seller on the platform is license-verified changes how confidently our office manager can place orders without me checking each one.', rating:4.5, initials:'SF' },
  { name:'Dr. Hyun-woo Baek', role:'Physical Therapy', clinic:'Baek Physical Therapy Clinic', quote:'Order tracking is genuinely useful — we know exactly when mobility equipment will clear the dock, which matters for scheduling patients.', rating:5, initials:'HB' },
  { name:'Dr. Grace Olumide', role:'Internal Medicine', clinic:'Olumide Wellness Center', quote:'Volume pricing kicked in automatically once our order history hit the threshold. No calls, no negotiating — it just updated.', rating:4.5, initials:'GO' },
  { name:'Dr. Imani Brooks', role:'Psychiatry', clinic:'Brooks Behavioral Health', quote:'The document upload process during registration was refreshingly clear about exactly what was needed, which saved us a back-and-forth.', rating:5, initials:'IB' },
];

const FAQS = [
  { q:'Who can register for a VerityMed account?', a:'VerityMed is built for licensed physicians, dentists, nurse practitioners, physical therapists and other credentialed healthcare providers, as well as their clinics and administrative staff. Every account is tied to a verified professional license.' },
  { q:'What documents do I need to complete verification?', a:'You\'ll be asked to upload a current medical or professional license, a government-issued photo ID, and your clinic\'s business registration. DEA registration and malpractice insurance may be requested depending on the products you intend to order.' },
  { q:'How long does verification take?', a:'Most applications are reviewed within 1–2 business days. You can track your status in real time from the Pending Verification page and your dashboard once you\'re signed in.' },
  { q:'Can I place orders while verification is pending?', a:'You can browse the full catalog and build a cart while pending, but checkout is enabled only after your documents are approved. This keeps controlled and prescription items restricted to verified providers.' },
  { q:'Do you offer volume or clinic-wide pricing?', a:'Yes. Pricing tiers unlock automatically based on order history and monthly volume, and multi-location clinics can request a consolidated account for centralized purchasing and reporting.' },
  { q:'What happens if my verification is rejected?', a:'You\'ll receive a specific reason for the rejection and can re-submit corrected documents at any time from your account. Our verification team is also reachable by email for questions.' },
  { q:'How are orders shipped and tracked?', a:'Orders ship from regional distribution centers with full tracking available from the Orders page, including estimated delivery windows and carrier handoff updates.' },
  { q:'Is my clinic and license information kept secure?', a:'All verification documents and account data are encrypted in transit and at rest, and are only accessible to our credentialing team for the purpose of confirming your license status.' },
];

const ADMIN_METRICS = {
  totalUsers: 3184, verifiedUsers: 2607, pendingVerification: 41, rejectedUsers: 96,
  totalOrders: 18432, revenue: 2148930, avgOrderValue: 116.60,
  inventoryItems: 744, lowStockItems: 12, newSignupsThisMonth: 187, revenueGrowth: 8.4, orderGrowth: 5.9, userGrowth: 6.2
};

const REVENUE_BY_MONTH = [
  { m:'Sep', v:142000 },{ m:'Oct', v:158000 },{ m:'Nov', v:151000 },{ m:'Dec', v:171000 },
  { m:'Jan', v:163000 },{ m:'Feb', v:179000 },{ m:'Mar', v:188000 },{ m:'Apr', v:196000 },
  { m:'May', v:203000 },{ m:'Jun', v:211000 },{ m:'Jul', v:224000 },{ m:'Aug', v:118000 },
];

const SALES_TREND = [
  { d:'Mon', v:61 },{ d:'Tue', v:74 },{ d:'Wed', v:68 },{ d:'Thu', v:81 },{ d:'Fri', v:92 },{ d:'Sat', v:44 },{ d:'Sun', v:38 },
];

const TOP_PRODUCTS = [
  { name:'Nitrile Examination Gloves', units:8420, revenue:154900 },
  { name:'3-Ply Surgical Face Masks', units:7110, revenue:91700 },
  { name:'Luer-Lock Syringes 10ml', units:5230, revenue:114500 },
  { name:'Pulse Oximeter, Fingertip', units:3980, revenue:98500 },
  { name:'Surface Disinfectant Wipes', units:3640, revenue:78400 },
];

const CATEGORY_DIST = [
  { name:'PPE', value:32, color:'#0E7C7B' },
  { name:'Pharmaceuticals', value:21, color:'#E8A33D' },
  { name:'Injection & IV', value:16, color:'#3A6FE0' },
  { name:'Diagnostic', value:13, color:'#1F9D55' },
  { name:'Surgical', value:10, color:'#0F2D42' },
  { name:'Other', value:8, color:'#B7C4CC' },
];

const SPECIALTIES = ['Family Medicine','Internal Medicine','Pediatrics','OB/GYN','Dermatology','Orthopedics','Emergency Medicine','Dentistry','Psychiatry','Physical Therapy','Sports Medicine','Cardiology','General Surgery','Other'];

const US_STATES = ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia','Illinois','Massachusetts','New York','North Carolina','Texas','Washington'];

/* ---------- helpers ---------- */
function getProduct(id){ return PRODUCTS.find(p => p.id === id); }
function getCategory(id){ return CATEGORIES.find(c => c.id === id); }
function fmtMoney(n){ return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits:2, maximumFractionDigits:2 }); }
function fmtMoneyShort(n){ return '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits:0 }); }
function fmtDate(d){ const dt = new Date(d + 'T00:00:00'); return dt.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }); }
function orderItemsTotal(order){ return order.items.reduce((s,it)=> s + (getProduct(it.p)?.price||0) * it.qty, 0); }
