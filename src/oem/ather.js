/* Ather — OEM config for the Autoprism Electric demo: Ather Energy electric scooters sold through
   "Ather Space" experience centres.

   Same shape as ./river.js and ./hyundai.js (see ./README.md). "Autoprism Electric" / "Autoprism Motors"
   is a FICTIONAL retail partner — not a real Ather dealer. The catalogue (models, variants, prices,
   colours) is in ./atherCatalogue.js with its sources. Everything marked "demo assumption" is
   illustrative sample data, not Ather's or any dealer's real numbers; "approx" marks a researched
   figure we could not pin down exactly (sources disagree, or the price is unpublished).

   Add-ons (owner's ask: "software packs and anything else Ather sells as add-ons"):
     softwarePacks   AtherStack Pro (the Pro Pack, renamed Jul 2025) — price per model + variant
     protectionPlans warranty products (Standard / Eight70 / extended vehicle warranty) — same shape as
                     River's / Hyundai's, so leads and quotes can carry one as `plan`
     accessories     [{ key, label, amount }] like River's — helmets, storage, guards, covers, chargers
     addOns          ONE flat, grouped list of everything above + charging and insurance add-ons, for
                     quotes, add-on incentives, attach rates and the CEO Add-ons view:
                     { key, group, label, amount, desc, approx?, included?, recurring? }
   Sources for the add-ons (search extracts, Dec 2026):
     - AtherStack Pro: Autocar India / BikeAdvice / DriveSpark "Pro Pack rebranded as AtherStack Pro,
       price unchanged" (Jul 2025); Autocar + BikeWale Rizta explainer: S 2.9 ₹14,000, S 3.7 ₹15,000,
       Z 2.9 ₹17,000, Z 3.7 ₹20,000; Ather Rizta configurator "+ ₹16,000" (some configs); Ather FAQ:
       buyable within 60 days of purchase at the prevailing price; battery warranty 5 yr / 60,000 km with
       the pack vs 3 yr / 30,000 km without; Ather Connect complimentary for 3 years with Pro.
     - Eight70: Autocar India / AutocarPro / 91Wheels / FoneArena — ₹4,999 incl. GST, 8 yr / 80,000 km,
       ≥70% battery health, buyable up to 90 days after invoice.
     - Halo smart helmet: Autocar / BikeWale / 91Wheels — launched ₹12,999 intro / ₹14,999, cut by
       ₹3,000 (Oct 2024) to ≈₹10,000; Halo Bit: shop.atherenergy.com ₹4,498 (MRP ₹6,498).
     - Ather Grid: Ather blog + MeraEV 2026 guide — billed per minute, ≈₹1.20/min + 18% GST via the
       Ather wallet (rates vary by city).
     - PM E-DRIVE: AutocarPro / Inc42 / Electrive (Aug 2026) — ₹2,500/kWh, max ₹5,000 per e-2W, ex-factory
       price ≤ ₹1.5 L, extended to 31 Mar 2028.
     - Finance partners: Ather's finance page lists HDFC, ICICI Bank, Axis Bank, Bajaj Finserv, IDFC,
       Bank of Baroda among its lenders.
   Locations, stock and leads live in src/data/ (atherLocations.js and the OEM-aware generators). */

import { ATHER_MODELS } from "./atherCatalogue.js";

/* Per-model extras: booking token (Ather takes ₹2,500 online / at the Space — demo assumption for every
   model) and the scooters a lost lead most often goes to. */
const MODEL_EXTRAS = {
  "Rizta": { bookingAmount: 2500, competitors: ["TVS iQube", "Bajaj Chetak", "Ola S1 Pro", "Hero Vida V2 Pro", "River Indie"] },
  "Konarc": { bookingAmount: 2500, competitors: ["Ola S1 X", "TVS iQube", "Bajaj Chetak", "Hero Vida VX2"] },
  "450X": { bookingAmount: 2500, competitors: ["Ola S1 Pro", "TVS iQube ST", "Bajaj Chetak", "Hero Vida V2 Pro"] },
  "450S": { bookingAmount: 2500, competitors: ["Ola S1 Air", "TVS iQube", "Bajaj Chetak", "Hero Vida V2 Plus"] },
  "450 Apex": { bookingAmount: 2500, competitors: ["Ola S1 Pro+", "TVS X", "Simple One"] },
};

/* AtherStack Pro price by `${model} ${variant}` (₹, at purchase).
   Rizta figures are Autocar India's per-variant table; 450 / Konarc figures are APPROX (Ather prices
   the pack per configuration and we found no current published table); the 450 Apex ships with it. */
const STACK_PRO = {
  "Rizta S 2.9 kWh": 14000, "Rizta Z 2.9 kWh": 17000, "Rizta S 3.7 kWh": 15000, "Rizta Z 3.7 kWh": 20000,
  "450S 2.9 kWh": 14000, "450X 2.9 kWh": 16000, "450X 3.7 kWh": 18000,
  "Konarc S 100 km": 10000, "Konarc S 125 km": 12000, "Konarc S 161 km": 14000,
  "450 Apex 3.7 kWh": 0,
};
const STACK_PRO_CONFIRMED = new Set(["Rizta S 2.9 kWh", "Rizta Z 2.9 kWh", "Rizta S 3.7 kWh", "Rizta Z 3.7 kWh", "450 Apex 3.7 kWh"]);

const ather = {
  key: "ather",
  brand: "Ather",
  oemName: "Ather Energy",
  category: "Electric scooters",
  vehicleNoun: "scooter",
  vehicleNounPlural: "scooters",
  testNoun: "test ride",
  testNounPlural: "test rides",
  testVerb: "ride",
  ev: true,

  dealerGroup: "Autoprism Electric (Autoprism Motors)",
  dealerShort: "Autoprism Electric",     // the name each Ather Space carries ("Autoprism Electric — Indiranagar")
  dealerParent: "Autoprism Motors",
  hq: "Bengaluru",
  storeFormatName: "Ather Space",        // Ather's own name for a showroom / experience centre
  pickerDealer: "Autoprism Electric",
  outletCount: 38,
  statesLine: "Karnataka, Tamil Nadu, Telangana & Kerala",
  shellNote: "Demo dealer: Autoprism Electric (Autoprism Motors, fictional) — Ather electric scooters, 38 Ather Space outlets across Karnataka, Tamil Nadu, Telangana & Kerala.",

  /* ---- Catalogue (5 models, 11 variants) ---- */
  models: ATHER_MODELS.map(m => ({ ...m, ...MODEL_EXTRAS[m.name] })),

  /* On-road price pieces (River's shape) — demo assumptions for a Karnataka registration: EVs pay no
     road tax in Karnataka; registration + HSRP + handling ≈ ₹1,100; first-year comprehensive + 5-yr
     third-party insurance ≈ ₹9,800 (Ather-class e-scooter quotes run ≈ ₹8,500–11,500). */
  priceSheet: { insurance: 9800, rto: 1100, tcsAbove: null, handling: 0, accessoryFitment: 0 },
  subsidy: { name: "PM E-DRIVE", amount: 5000, perKwh: 2500, exFactoryCap: 150000, until: "2028-03-31",
    note: "Already deducted in exShowroom; the 450 Apex is above the ex-factory cap." },
  bookingAmount: 2500,
  discount: { typical: [1000, 6000], cap: 3000 },          // demo assumption; manager approves above cap
  /* Dealer margin: no Ather figure is published and FADA does not break out e-2W margins. River uses
     4.5% (FADA's 2W range); Ola Electric was reported (AutocarPro / CarToq, 2026) to offer a 6% standard
     margin (+3 pts for new dealers) to rebuild its network. Ather, the premium brand with steadier demand,
     is put at 5.0% — between the 2W norm and Ola's above-market offer. Demo assumption. */
  dealerMarginPct: 5.0,
  loanRange: [80000, 170000],                               // scooter loan amount, ₹

  /* Warranty products (same shape as River / Hyundai). Standard: 3 yr / 30,000 km vehicle + battery
     (5 yr / 60,000 km battery with AtherStack Pro). Eight70 price: ₹4,999 incl. GST (sources above).
     Extended vehicle warranty: Ather sells one at the Space, but no current price was found — APPROX.
     PHASE-1 COMPATIBILITY: `key` on the two paid tiers is the River slot key ("plus2" / "plus5") because
     the not-yet-converted apps look River's two paid tiers up by those keys (the CEO login crashed
     without them). `id` is the real product key — phase-2 code should use `id`, then drop the slot keys. */
  protectionPlans: [
    { key: "standard", id: "standard", name: "Standard warranty", price: 0, desc: "3 yr / 30,000 km vehicle + battery" },
    { key: "plus2", id: "eight70", name: "Eight70", label: "Eight70 battery warranty", price: 4999, desc: "8 yr / 80,000 km, ≥70% battery health" },
    { key: "plus5", id: "ewv", name: "Extended warranty", label: "Extended vehicle warranty (+2 yr)", price: 3999, desc: "Vehicle warranty to 5 yr / 50,000 km", approx: true },
  ],

  /* AtherStack Pro — the software + features pack (formerly "Pro Pack"). One entry so other OEMs can
     add theirs later; price per `${model} ${variant}`. */
  softwarePacks: [
    {
      key: "stack_pro", name: "AtherStack Pro", formerly: "Pro Pack",
      priceByVariant: STACK_PRO,
      approxVariants: Object.keys(STACK_PRO).filter(k => !STACK_PRO_CONFIRMED.has(k)),
      includedOn: ["450 Apex 3.7 kWh"],
      laterWindowDays: 60,               // can be added within 60 days of purchase…
      laterPrice: null,                  // …at the "prevailing price" — Ather does not publish it
      desc: "Ride and safety features, Ather Connect for 3 years and a longer battery warranty",
      contents: [
        "Battery warranty 5 yr / 60,000 km (vs 3 yr / 30,000 km)",
        "Ather Connect for 3 years: Google Maps navigation, live location, ride stats, OTA updates",
        "Theft and tow alerts, Find my scooter, crash and fall alerts",
        "AutoHold, Reverse / Park assist, Magic Twist regen (450), Traction control modes",
        "Ping my scooter, music and call control, emergency contacts",
      ],
    },
  ],

  /* Accessories with prices (₹). Helmets: researched (sources above). Everything else: Ather sells
     these at the Space and on shop.atherenergy.com, but we could not open the shop — APPROX prices. */
  accessories: [
    { key: "halo", label: "Ather Halo smart helmet", amount: 9999 },
    { key: "halo_bit", label: "Ather Halo Bit (smart module)", amount: 4498 },
    { key: "helmet_open", label: "Ather open-face helmet", amount: 1999, approx: true },
    { key: "frunk", label: "Rizta front storage (frunk, 22 L)", amount: 2999, approx: true },
    { key: "boot_organiser", label: "Rizta boot organiser / carry bag", amount: 1499, approx: true },
    { key: "floorboard_storage", label: "Rizta floorboard storage bag", amount: 1299, approx: true },
    { key: "back_rest", label: "Pillion back rest", amount: 1999, approx: true },
    { key: "side_step", label: "Side step", amount: 1299, approx: true },
    { key: "body_guard", label: "Body / crash guard", amount: 2499, approx: true },
    { key: "seat_cover", label: "Seat cover", amount: 899, approx: true },
    { key: "scooter_cover", label: "Scooter cover", amount: 999, approx: true },
    { key: "mobile_holder", label: "Phone holder", amount: 1299, approx: true },
    { key: "dot_charger", label: "Ather Dot home charger (extra)", amount: 6500, approx: true },
    { key: "portable_charger", label: "Portable charger (spare)", amount: 4500, approx: true },
  ],

  /* Everything a customer can add, in one grouped list (see header). `included: true` = comes with
     the scooter; `recurring` = paid after delivery (not on the invoice). */
  addOns: [
    { key: "stack_pro", group: "Software", label: "AtherStack Pro", amount: 15000, perVariant: true,
      desc: "₹14,000–20,000 by variant (Rizta); included on the 450 Apex; addable within 60 days" },
    { key: "connect_renewal", group: "Software", label: "Ather Connect renewal (after 3 yr)", amount: 0, recurring: true, approx: true,
      desc: "Connectivity renewal after the complimentary period — price not published" },
    { key: "eight70", group: "Warranty", label: "Eight70 battery warranty", amount: 4999, desc: "8 yr / 80,000 km, ≥70% battery health" },
    { key: "ewv", group: "Warranty", label: "Extended vehicle warranty (+2 yr)", amount: 3999, approx: true, desc: "Vehicle warranty to 5 yr / 50,000 km" },
    { key: "charger_included", group: "Charging", label: "Home charger (Ather Dot / Duo / portable)", amount: 0, included: true,
      desc: "Included with the scooter: portable on Rizta S / 450S / Konarc, Ather Duo on Rizta Z, Ather Dot on 450X / Apex" },
    { key: "dot_charger", group: "Charging", label: "Ather Dot home charger (extra)", amount: 6500, approx: true, desc: "Second charging point at home or office" },
    { key: "grid", group: "Charging", label: "Ather Grid fast charging", amount: 0, recurring: true,
      desc: "Pay per minute (≈₹1.20/min + GST) through the Ather app wallet" },
    { key: "halo", group: "Helmet", label: "Ather Halo smart helmet", amount: 9999, desc: "Full-face smart helmet: calls, music, rider-to-rider chat" },
    { key: "halo_bit", group: "Helmet", label: "Ather Halo Bit", amount: 4498, desc: "Clip-on smart module for any helmet" },
    { key: "frunk", group: "Accessory", label: "Rizta front storage (frunk, 22 L)", amount: 2999, approx: true, desc: "Takes Rizta storage to 56 L" },
    { key: "boot_organiser", group: "Accessory", label: "Rizta boot organiser / carry bag", amount: 1499, approx: true, desc: "" },
    { key: "body_guard", group: "Accessory", label: "Body / crash guard", amount: 2499, approx: true, desc: "" },
    { key: "back_rest", group: "Accessory", label: "Pillion back rest", amount: 1999, approx: true, desc: "" },
    { key: "seat_cover", group: "Accessory", label: "Seat cover", amount: 899, approx: true, desc: "" },
    { key: "scooter_cover", group: "Accessory", label: "Scooter cover", amount: 999, approx: true, desc: "" },
    { key: "zero_dep", group: "Insurance", label: "Zero depreciation cover", amount: 1450, approx: true, desc: "Insurer add-on sold with the policy (demo price)" },
    { key: "rsa", group: "Insurance", label: "Roadside assistance (1 yr)", amount: 499, approx: true, desc: "Insurer add-on: towing, flat tyre, battery support (demo price)" },
  ],

  /* Insurer / lender split — DEMO ASSUMPTIONS for an Ather retail partner, not real volumes.
     Lenders: names from Ather's finance page plus the 2W NBFCs common at e-scooter dealers.
     share = group share %, f = avg premium / loan factor, anchor = [min,max] share at every outlet. */
  insurers: [
    { name: "ICICI Lombard", share: 30, f: 1.02, anchor: [0.24, 0.36] },
    { name: "Go Digit", share: 20, f: 0.96 }, { name: "Bajaj Allianz", share: 17, f: 0.99 },
    { name: "HDFC ERGO", share: 13, f: 1.03 }, { name: "TATA AIG", share: 11, f: 1.0 },
    { name: "Royal Sundaram", share: 9, f: 0.98 },
  ],
  insurancePremiumRange: [8800, 11200],
  lenders: [
    { name: "HDFC Bank", share: 24, f: 1.03, anchor: [0.18, 0.3] },
    { name: "IDFC FIRST Bank", share: 18, f: 1.0 }, { name: "Bajaj Finance", share: 16, f: 0.98 },
    { name: "ICICI Bank", share: 13, f: 1.02 }, { name: "Axis Bank", share: 10, f: 1.01 },
    { name: "L&T Finance", share: 10, f: 0.97 }, { name: "Hero FinCorp", share: 9, f: 0.96 },
  ],

  competitors: ["TVS iQube", "Bajaj Chetak", "Ola S1 Pro", "Ola S1 X", "Hero Vida V2 Pro", "River Indie"],
  competitorBrands: ["TVS", "Bajaj", "Ola Electric", "Hero Vida", "River"],
  leadSources: ["Walk-in", "Ather website", "Ather app", "Referral", "BikeDekho", "BikeWale", "Google Ad", "Instagram Ad", "Facebook Ad", "Justdial", "Corporate/Fleet"],
  lostReasons: ["Not reachable", "Price / budget", "Bought competitor", "Postponed purchase", "Finance rejected", "Charging / range concern", "Long delivery wait", "Low exchange value", "Other"],
  exchangeVehicles: ["Honda Activa 5G", "Honda Activa 6G", "TVS Jupiter", "Suzuki Access 125", "Honda Dio", "TVS Ntorq 125", "Yamaha Fascino 125", "Hero Pleasure Plus", "Hero Maestro Edge"],
  exchangeNoun: "petrol scooter",
  exchangeValueRange: [12000, 48000],

  /* Network sizing (CEO login + inventory generator) — demo assumptions. An Ather Space retails
     ~60–250 scooters a month; leads run ~10–15× retail. */
  network: {
    formats: {
      Flagship: { label: "Flagship Space", desc: "≈3,000 sq ft Ather Space + service centre" },
      Store: { label: "Ather Space", desc: "≈1,500 sq ft experience centre + service" },
      Express: { label: "Compact Space", desc: "≈600 sq ft; service at the nearest Space" },
    },
    retailBase: { Flagship: 230, Store: 125, Express: 65 },
    seRange: { Flagship: [12, 15], Store: [7, 9], Express: [3, 5] },
    monthlyTarget: 4400,
    stockBase: { Flagship: 150, Store: 80, Express: 40 },    // ≈ three weeks of sales
    demoUnits: { Flagship: 5, Store: 3, Express: 2 },
    leadsPerRetail: [10, 15],
  },

  dot: "#00B386",   // picker dot only — never a logo
};

export default ather;
