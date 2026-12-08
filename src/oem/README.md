# OEM switch (`src/oem`)

The demo runs as one OEM at a time: **Hyundai** (cars, Autoprism Hyundai, a fictional dealer group),
**Ather** (electric scooters, Autoprism Electric, a fictional Ather Space retail partner) or **River**
(electric scooters, Epic River / Raam Group). River is the default, so the live demo is unchanged without a
parameter. Picker order: Hyundai, Ather, River.

> **Ather is phase 1 (data + shell only).** The config, locations, stock and leads are done; the four apps
> in `src/apps/*.jsx` are NOT converted yet — see [Phase 2: converting the apps to Ather](#phase-2-converting-the-apps-to-ather).

```
src/oem/index.js             active OEM + helpers (import from here)
src/oem/river.js             River config
src/oem/hyundai.js           Hyundai config
src/oem/hyundaiCatalogue.js  Hyundai models / variants / colours, derived from the Hyundai India sheet
src/data/hyundaiLocations.js Autoprism Hyundai's 36 outlets (River's stay in epicRiverLocations.js)
src/oem/ather.js             Ather config (+ add-ons: AtherStack Pro, Eight70, chargers, Halo, accessories)
src/oem/atherCatalogue.js    Ather models / variants / colours / prices, with sources and approximations
src/data/atherLocations.js   Autoprism Electric's 38 Ather Space outlets
```

## How the OEM is chosen

`currentOemKey()` reads `?oem=` from the page URL, then `localStorage["ap.oem"]`, then falls back to
`"river"`. The shell (`index.html`) keeps the choice in its URL (`/?oem=hyundai#sales`) and in localStorage,
and loads every app as `sales.html?oem=hyundai`. Switching OEM in the shell **remounts the app iframes**, so
inside an app the OEM never changes while the page is open. `OEM` is therefore a plain constant: read it at
module level, no context or state needed.

## Config shape (`OEM`, same keys in every file)

| key | River | Hyundai | Ather |
|---|---|---|---|
| `key` | `"river"` | `"hyundai"` | `"ather"` |
| `brand` / `oemName` | River / River Mobility | Hyundai / Hyundai Motor India | Ather / Ather Energy |
| `category` | Electric scooters | Cars | Electric scooters |
| `vehicleNoun` / `vehicleNounPlural` | scooter / scooters | car / cars | scooter / scooters |
| `testNoun` / `testNounPlural` / `testVerb` | test ride / test rides / ride | test drive / test drives / drive | test ride / test rides / ride |
| `ev` | `true` | `false` (per-variant `fuel` says "Electric" for Creta Electric / Ioniq 5) | `true` |
| `dealerGroup` | Epic River (Raam Group) | Autoprism Hyundai (Autoprism Motors) | Autoprism Electric (Autoprism Motors) |
| `dealerShort` (store prefix) | Epic River | Autoprism Hyundai | Autoprism Electric (`storeFormatName`: "Ather Space") |
| `dealerParent`, `hq` | Raam Group, Hyderabad | Autoprism Motors, Hyderabad | Autoprism Motors, Bengaluru |
| `pickerDealer`, `outletCount`, `statesLine`, `shellNote` | shell copy | shell copy | shell copy (38 outlets, KA / TN / TG / KL) |
| `models` | 1 (Indie) | 15 models, 119 variants | 5 models, 11 variants: Rizta (4), Konarc (3, new Aug 2026), 450X (2), 450S (1), 450 Apex (1) |
| `priceSheet` | fixed `insurance`, `rto`, `accessoryFitment` | `roadTaxSlabs`, `evRoadTax`, `insurancePct`, `registration`, `tcsAbove`/`tcsPct` | River's shape (`insurance` 9,800, `rto` 1,100) |
| `subsidy` | `{ name: "PM E-DRIVE", amount: 5000 }` | `null` | same + `perKwh`, `exFactoryCap`, `until`; already in `exShowroom`, 450 Apex not eligible |
| `bookingAmount` | 2,500 | 21,000 default (per model `bookingAmount`: 11k / 21k / 25k / 1 L) | 2,500 |
| `discount` | `{ typical: [1000, 5000], cap: 2500 }` | `{ typical: [10000, 60000], cap: 25000 }` | `{ typical: [1000, 6000], cap: 3000 }` |
| `dealerMarginPct` | 4.5 | 4.0 (FADA: Indian PV dealer margins ≈ 3–5%) | 5.0 (between FADA's 2W norm and Ola's reported 6%) |
| `loanRange` | ₹1.20–1.48 L | ₹8–20 L | ₹0.80–1.70 L |
| `protectionPlans` | Standard / Plus Two / Plus Five | Standard warranty / EW 4 yr / EW 5 yr / Shield of Trust / RSA | Standard / Eight70 / Extended warranty (see Add-ons) |
| `accessories` | `[{ key, label, amount }]` × 18 | × 16 | × 14 (Halo, Halo Bit, frunk, guards, covers, chargers…) |
| `insurers`, `lenders` | `[{ name, share, f, anchor? }]` (sample shares) | same shape, Hyundai-dealer mix | same shape, e-2W dealer mix (ICICI Lombard… / HDFC Bank…) |
| `insurancePremiumRange` | ₹10,350–11,450 | ₹26,000–42,000 | ₹8,800–11,200 |
| `competitors`, `competitorBrands` | Ather Rizta, Ola S1 Pro… | Kia Seltos, Maruti Suzuki Brezza… (also per model) | TVS iQube, Bajaj Chetak, Ola S1 Pro… (also per model; River Indie is a competitor) |
| `leadSources` | … BikeDekho, BikeWale … | … Hyundai Click to Buy, CarDekho, CarWale … | … Ather website, Ather app, BikeDekho, BikeWale … |
| `lostReasons` | … Charging / range concern, Long delivery wait … | … Long waiting period … | River's list |
| `exchangeVehicles`, `exchangeNoun`, `exchangeValueRange` | old petrol scooters | old cars, ₹1.5–6.5 L | old petrol scooters, ₹12–48k |
| `network` | `formats`, `retailBase`, `seRange`, `monthlyTarget` (5,900), `stockBase`, `demoUnits`, `leadsPerRetail` | same keys (2,800 / month) | same keys (4,400 / month; formats Flagship Space / Ather Space / Compact Space) |
| `dot` | `#F5B800` | `#002C5F` (picker dot only, never a logo) | `#00B386` |

Ather-only keys: `softwarePacks`, `addOns`, `storeFormatName` (see Add-ons below); per model `isNew` /
`launched` (Konarc) and `notAt` (formats that don't stock it: 450 Apex not at Express); per variant `range`
(IDC km), `listPrice` (before subsidy), `approx` (price or battery not confirmed).

`network.formats[format].label` is how to *show* an outlet format. The format **keys** stay
`Flagship` / `Store` / `Express` in both OEMs (Hyundai labels: Flagship / Showroom / City showroom).

Ather model names are picked so `` `${model} ${variant}` `` reads naturally: "Rizta Z 3.7 kWh", "450X 2.9 kWh",
"450 Apex 3.7 kWh", "Konarc S 125 km".

A model: `{ name, bodyType, weight, bookingAmount, competitors, variants, colours }`
- variant: `{ name, detailed, fuel, engine, transmission, exShowroom, colours: [names], weight }` (+ Hyundai `notes`, River `listPrice` before subsidy)
- colour: `{ name, hex, type: "Monotone" | "Dual-tone" | "Matte", dualTone, matte, knight, weight }`

Hyundai variant names repeat across models ("HX10" is a Venue, Verna and Exter variant): always carry the
model with the variant. The display label is `` `${model} ${variant}` `` ("Creta SX MT Petrol").

## Helpers (`import { … } from "../oem/index.js"`)

```js
OEM                       // active config            OEM.brand → "Hyundai"
OEM_KEY, IS_HYUNDAI, IS_RIVER, IS_ATHER               // "hyundai", true, false, false
IS_MULTI_MODEL            // !IS_RIVER — stock / lead lines carry `model` + `key` (Hyundai, Ather)
OEMS, OEM_KEYS            // { hyundai, ather, river }, ["hyundai", "ather", "river"]
currentOemKey()           // "?oem=" → localStorage → "river"
storeOemKey("hyundai")    // remember the choice (shell)
withOem("/sales.html#x", "hyundai") // "/sales.html?oem=hyundai#x"

VEHICLE, VEHICLES         // "car", "cars"           (River: "scooter", "scooters")
Vehicle, Vehicles         // "Car", "Cars"
testNoun, testNounPlural  // "test drive", "test drives"
TestNoun, TestNounPlural  // "Test drive", "Test drives"
TEST_TITLE                // "Test Drive"            (River: "Test Ride")
BRAND, DEALER, DEALER_GROUP // "Hyundai", "Autoprism Hyundai", "Autoprism Hyundai (Autoprism Motors)"
cap("test drive")         // "Test drive"            title("test drive") → "Test Drive"
fmtVehicle(1) / fmtVehicle(1240) // "1 car" / "1,240 cars"
vehicleWord(3)            // "cars"
fmtLakh(1504400)          // "₹15.04 L"              fmtINR(25000) → "₹25,000"

MODELS, MODEL_NAMES       // OEM.models, ["Creta", "Venue", …]
findModel("Creta")        // model object or null
findVariant("Creta", "SX MT Petrol") // variant object (also accepts "Creta SX MT Petrol")
findColour("Creta", "Atlas White") // colour object
priceOf("Venue", "HX4")   // 879900 (ex-showroom ₹)
priceRange("Creta")       // { min: 1090700, max: 2046000 }
coloursOf("Exter", "HX2") // colour objects offered on that variant
colourHex("Titan Grey")   // "#5E6266"
bookingAmountOf("Creta")  // 25000
competitorsOf("Venue")    // ["Maruti Suzuki Brezza", "Tata Nexon", …]
onRoadPrice("Creta", "SX MT Petrol") // { exShowroom, roadTax, insurance, registration, tcs, total }

// Deterministic picks: seed = string/number (hashed) or an rng function () => [0,1)
pickModel("se-demo-1")             // model object, weighted by sales mix
pickVariant("Creta", "se-demo-1")  // variant, weighted toward mid trims
pickColour("Creta", variant, "x")  // colour object offered on that variant
pickVehicle("quote-7")             // { model, variant, colour }
pickWeighted(items, seed)          // any [{ weight }] list

// Add-ons
softwarePackPrice("Rizta", "Z 3.7 kWh") // 20000 (AtherStack Pro; 0 = included, null = no pack / other OEMs)
addOnsOf(oem) / ADD_ONS             // one grouped list for quotes / incentives / attach rates / CEO Add-ons:
                                    // Ather → OEM.addOns; River / Hyundai → derived from protectionPlans + accessories
```

## Ather add-ons (`src/oem/ather.js`)

| field | what | shape |
|---|---|---|
| `softwarePacks` | **AtherStack Pro** (the "Pro Pack", renamed Jul 2025). Rizta ₹14,000 (S 2.9) / 15,000 (S 3.7) / 17,000 (Z 2.9) / 20,000 (Z 3.7); 450 / Konarc prices approx; included on the 450 Apex. Can be added within 60 days of purchase at the "prevailing price" (unpublished → `laterPrice: null`). Contents: 5 yr / 60,000 km battery warranty, Ather Connect for 3 yr, theft / tow / crash alerts, AutoHold, etc. | `{ key, name, formerly, priceByVariant: { "Rizta Z 3.7 kWh": 20000, … }, approxVariants, includedOn, laterWindowDays, laterPrice, desc, contents[] }` |
| `protectionPlans` | Standard (3 yr / 30,000 km) · **Eight70** ₹4,999 (8 yr / 80,000 km battery, ≥70% health) · Extended vehicle warranty ₹3,999 (approx) | River / Hyundai shape + `id`. **Phase-1 shim:** the two paid tiers carry River's slot keys `key: "plus2"` / `"plus5"` (the unconverted CEO login looks tiers up by those keys and crashed without them); the real product key is `id` (`eight70` / `ewv`). Phase 2: use `id`, then drop the slot keys. |
| `accessories` | Halo smart helmet ₹9,999, Halo Bit ₹4,498 (researched); frunk, boot organiser, floorboard bag, back rest, side step, body guard, seat / scooter cover, phone holder, extra Dot charger, spare portable charger (approx, `approx: true`) | `[{ key, label, amount, approx? }]` |
| `addOns` | everything above in one list, plus charging (home charger included, extra Ather Dot, Ather Grid pay-per-minute ≈ ₹1.20/min + GST), Ather Connect renewal (price unpublished) and insurer add-ons (zero-dep, RSA — demo prices) | `[{ key, group: "Software" \| "Warranty" \| "Charging" \| "Helmet" \| "Accessory" \| "Insurance", label, amount, desc, approx?, included?, recurring?, perVariant? }]` — `included` = comes with the scooter, `recurring` = paid after delivery (keep both out of invoice totals); `perVariant` = use `softwarePackPrice()` for the real amount |

## Data modules (`src/data`, file names and export names unchanged)

All three read the active OEM. **River and Hyundai output are byte-for-byte what they were** (checked by
dumping every export before / after adding Ather).

`epicRiverLocations.js` — `GROUP`, `ZONES`, `LOCATIONS`, `monthsOpen(loc)`.
Hyundai: 36 outlets (`L001…L036`), zones `TG` / `AP` / `KA`, rows also carry `workshop` (bool).
Store names are `` `${GROUP.name} — ${locality}` `` ("Autoprism Hyundai — Kondapur").
Ather: 38 outlets (`L001…L038`), zones `KA` / `TN` / `TG` / `KL` (Kerala is new — CEO's `STATE_ABBR` has no
"Kerala" yet), `workshop` (bool); "Autoprism Electric — Indiranagar". 5 Flagship / 24 Store / 9 Express.

`epicRiverInventory.js` — `stockFor(locId)`, `unitsOf(locId, variant, colour, model?)`, `PUNE_STORES`
(alias `DEMO_STORES`), `INVENTORY_AS_OF`, `AGE_BUCKETS`, `MODELS`, **`STOCK_VARIANTS`, `STOCK_COLOURS`**.
- Hyundai stock lines: `{ model, variant, key: "Creta SX MT Petrol", colour, exShowroom, units, buckets[4] }`,
  only lines with units > 0. River lines have no `model` / `key` (one model: `line.model ?? "Indie"`).
- `unitsOf` for Hyundai: pass the model (`unitsOf(id, "SX MT Petrol", "Atlas White", "Creta")`) or the full key
  (`unitsOf(id, "Creta SX MT Petrol", "Atlas White")`).
- `VARIANTS` / `COLOURS` are **deprecated and River-only in every OEM** — kept so apps not yet converted still
  load. Converted code must use `STOCK_VARIANTS` / `STOCK_COLOURS` (Hyundai: `{ key, model, variant, exShowroom }`).
- Ather stock uses the same multi-model generator as Hyundai (own seeds `ainv:`), lines
  `{ model, variant, key: "Rizta Z 3.7 kWh", colour, exShowroom, units, buckets[4] }`; `unitsOf` works the same.
  Group ≈ 3,070 scooters (≈ three weeks of sales); the 450 Apex is not stocked at Express outlets.
- Demo stores keep the ids **L014 / L015** in every OEM: River = Aundh / Shivaji Nagar (Pune), Hyundai =
  Kondapur / Banjara Hills (Hyderabad), Ather = Indiranagar / Koramangala (Bengaluru). `PUNE_STORES` is
  `{ Kondapur: "L014", "Banjara Hills": "L015" }` under Hyundai, `{ Indiranagar, Koramangala }` under Ather
  (the name is legacy).

`epicRiverLeads.js` — `LEADS` (360), `leadsFor(role)`, `TELECALLER`, `SALES_TEAM`, `STAGES`, and the
OEM-aware lists `LEAD_SOURCES`, `VARIANTS` (labels: "750W + Plus Two" / "Creta SX MT Petrol"), `MODELS`,
`COLOURS`, `EXCHANGE_BIKES` (= `EXCHANGE_VEHICLES`), `LENDERS`, `LOST_REASONS`, `COMPETITORS`,
`STORE_NAMES` (`{ L014, L015 }` → showroom name).
- Staff names (Priya Nambiar, Rahul Kumar, …) are the same in both OEMs.
- Stage keys are generic: `"test_ride"` and `testRideAt` mean the test drive under Hyundai — show them with
  `OEM.testNoun` / `TEST_TITLE`.
- Hyundai lead: `model` ("Creta"), `variant` ("SX MT Petrol", no plan suffix), `colour`, `fuel`, `transmission`,
  `exShowroom`, `plan` (protection-plan name or null), `bookingAmount` (per model), `exchange` =
  `{ bike, vehicle, year, value }` (`bike` is the legacy key; same value), `finance` = `{ lender, amount }`
  with amounts ₹8–20 L, ids `AH-31001…`. River leads are unchanged (`model: "Indie"`, ids `ER-24001…`).
- Ather lead: Hyundai's shape (`model` "Rizta", `variant` "Z 3.7 kWh", `fuel` "Electric", `plan` = "Eight70" /
  "Extended warranty" / null) plus `stackPro` (bool, AtherStack Pro) and `addOns` (keys from `OEM.addOns`,
  booked / retailed / delivered leads only); loans ₹0.8–1.7 L; ids `AE-41001…`. Comments cover Rizta / 450 /
  Konarc interest, test rides, exchange of old petrol scooters, AtherStack Pro (Pro Pack), home charger,
  Ather Grid, Eight70 and Halo. "River Indie" appears only as a competitor (lost-to / comparisons).

## Wording rules (from the brief)

With `?oem=hyundai` no page text may match `river|indie|epic|raam|scooter|test ride|750W|480W|monsoon|evfin|e-drive`;
with `?oem=river` none may match `hyundai|creta|venue|test drive`. Note "driver" contains "river" — avoid it in
Hyundai copy.

With `?oem=ather` no page text may match `river|indie|epic|raam|hyundai|creta|venue|test drive|evfin` or car
wording ("cars retailed"), except `River` as a competitor name in lost-lead lists / battle cards. With
`?oem=river` / `?oem=hyundai`, no Ather product names (Rizta, 450X, Apex, Konarc, Ather Space, Eight70) —
River's existing "Ather Rizta" competitor entry is the one allowed mention.

## Phase 2: converting the apps to Ather

Phase 1 left `src/apps/*.jsx` untouched. They load with `?oem=ather` with 0 page errors, but every
`IS_HYUNDAI ? hyundaiThing : riverThing` falls into the **River** branch, so River-specific copy and sample
content (Indie, River Care, 750W / 480W, evfin, Aundh / Shivaji Nagar, Pune…) still shows under Ather. Each
converter must give every such branch Ather handling — usually by turning the River branch into 2W-EV
content driven by `OEM` (model / variant / colour names, plans, prices, dealer, cities), or by adding an
`IS_ATHER` branch. Ather is a multi-model catalogue like Hyundai (`IS_MULTI_MODEL`), so the Hyundai
*data paths* (model × variant × colour, `line.key`, `STOCK_VARIANTS`) are usually the right base, while the
*wording* is River's (scooter, test ride, EV, subsidy).

Branch counts today (`grep -c IS_HYUNDAI`): **CEO 36, Manager 13, Sales Executive 61, Telecaller 23**.

- **All four apps**
  - Replace River-only sample content (Indie, River Care Plus Two / Plus Five, 750W / 480W chargers,
    Monsoon Blue…, evfin, Pune localities and store names) with `OEM` / data-module values.
  - Stop importing the deprecated River-only `VARIANTS` / `COLOURS` from `epicRiverInventory.js`; use
    `STOCK_VARIANTS` / `STOCK_COLOURS` and `line.key`.
  - Show plans from `OEM.protectionPlans` by `id` (Eight70, extended warranty) and the software pack from
    `OEM.softwarePacks` / `softwarePackPrice()`; show the add-on list from `ADD_ONS` (skip `included` /
    `recurring` items in invoice totals). Then remove the `plus2` / `plus5` slot keys from `ather.js`.
  - Use `OEM.network.formats[f].label` (Flagship Space / Ather Space / Compact Space) and
    `OEM.storeFormatName` ("Ather Space") for outlet wording.
- **Telecaller** — call scripts, battle cards and quote builder: Ather models / variants / colours,
  AtherStack Pro upsell, Eight70, home charger and Ather Grid talking points; pre-owned / exchange = old petrol
  scooters; demo stores Indiranagar / Koramangala (`STORE_NAMES`).
- **Sales Executive** — quotes and on-road breakup (`onRoadPrice`, subsidy already in ex-showroom, AtherStack
  Pro line, Eight70, accessories from `OEM.accessories`), block / allot a scooter by `line.key`, test-ride
  booking, earnings / incentives per add-on, leaderboard copy.
- **Manager** — new-scooter inventory by model × variant × colour (Hyundai path), model performance, pricing
  and approval rules (`OEM.discount`), commissions per add-on, learning content (Ather products), lead rules
  with Ather lead sources.
- **CEO** — the River branch hard-codes two variants (`V0` / `V1` = 750W / 480W) and River Care tiers: switch
  Ather to the multi-model product-mix / stock views (today gated on `IS_HYUNDAI`), add "Kerala" to
  `STATE_ABBR`, use `OEM.insurers` / `OEM.lenders` notes, F&I parameters for e-scooters (`FI_P`), the
  Add-ons view from `ADD_ONS` (AtherStack Pro attach rate is the headline), and `OEM.dealerMarginPct` (5.0).
  Two River-branch leaks seen in phase 1: the hard-coded lost-to-competitor list starts with **"Ather"** (use
  `OEM.competitorBrands`, as Hyundai does), and the funnel runs at ≈17× leads per retail (46,102 leads vs
  2,697 retail MTD) — give Ather an `FN_PI` like Hyundai's 1.2 to land inside `OEM.network.leadsPerRetail`
  (10–15×). Group numbers today under Ather: target 4,402, retail MTD 2,697, bookings 3,191, ₹33.97 Cr.
