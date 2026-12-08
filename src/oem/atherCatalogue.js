/* Ather catalogue — Ather Energy electric scooters on sale in late 2026, for the ?oem=ather demo.

   SOURCES (searched Dec 2026; manufacturer / news pages could not be opened from the build sandbox, so
   figures come from search-result extracts of these pages — confirm against an Ather price sheet before
   using them outside the demo):
     - Ather official model page (atherenergy.com/electric-scooter-all-models): Rizta from ₹1,04,499,
       450X from ₹1,46,999, 450 Apex ₹1,89,999 (the Rizta "from" price is a BaaS / offer figure).
     - Autocar India price list + Rizta Bengaluru page (updated Jul 2026): Rizta S 2.9 ₹1,21,499 … Z 3.7
       ≈ ₹1.57 L; Rizta S 3.7 ₹1,44,500 (Maharashtra page); 450S 2.9 ₹1.22–1.30 L ("450X, 450S updated;
       prices start at Rs 1.30 lakh"); 450X 2.9 ₹1.50 L; 450X 3.7 ₹1.60 L; 450 Apex ₹1.85–1.95 L.
     - Autocar India "Ather Rizta: price and variants explained" (Jul 2025): Rizta colours by variant.
     - Autocar India "450X Overtone series launched" (2026): 450X colours (Cosmic Black, True Red, matte
       Hyper Sand / Stealth Blue, Overtone dual-tones in Still White / Space Grey / Lunar Grey).
     - Konarc (NEW, launched 29 Aug 2026 at Ather Community Day; first scooter on the EL platform):
       Business Today / DriveSpark / ZigWheels / BikeDekho / Autobics launch reports — S 100 km ₹99,999,
       S 125 km ₹1,21,999, S 161 km ₹1,49,999 (ex-showroom Bengaluru); S 100 uses a 2.1 kWh pack;
       colours Quartz White + Blue, Majestic Grey + Black (S 100), plus Celestial Gold + Blue and Lumen
       Copper + Black on S 125 / S 161. The Konarc Z line (125 / 161 / 200 km) is announced for Q2–Q3
       2027 with prices TBA, so it is NOT listed here.

   PRICES are ex-showroom Bengaluru, base configuration (without AtherStack Pro), and — like River's —
   already net of the PM E-DRIVE subsidy (₹2,500/kWh capped at ₹5,000, FY26–FY28) where the model
   qualifies; `listPrice` is before the subsidy. The 450 Apex is treated as NOT eligible (its ex-factory
   price is above the scheme's ₹1.5 L ceiling), so its listPrice = exShowroom.
   APPROXIMATE (marked `approx: true` on the variant): Rizta Z 2.9 (interpolated from the 2025 S→Z gap of
   ≈₹15,000), 450S 2.9 (₹1.30 L "from" figure), Konarc S 125 / S 161 battery sizes (only the S 100's
   2.1 kWh pack is published), and every hex value (swatches are eyeballed, not Ather's paint codes).

   Model / variant / colour `weight` = DEMO sales-mix assumptions used to seed stock and leads (Rizta is
   most of Ather's volume; Konarc ramping since Sep 2026 deliveries; 450 series smaller).
   Shape is the same as hyundaiCatalogue.js. Model names are chosen so `${model} ${variant}` reads the
   way customers say it: "Rizta Z 3.7 kWh", "450X 2.9 kWh", "450 Apex 3.7 kWh", "Konarc S 125 km".    */

const RIZTA_MONO = ["Siachen White", "Pangong Blue", "Deccan Grey"];
const RIZTA_ALL = [...RIZTA_MONO, "Pangong Blue Super Matte", "Alphonso Yellow Duo", "Cardamom Green Duo", "Pangong Blue Duo", "Deccan Grey Duo", "Terracotta Red Duo"];
const X450_ALL = ["Cosmic Black", "Still White", "Space Grey", "Lunar Grey", "True Red", "Stealth Blue", "Hyper Sand"];
const S450 = ["Still White", "Space Grey", "Cosmic Black", "Lunar Grey"];            // approx: 450S palette
const KONARC_BASE = ["Quartz White with Blue", "Majestic Grey with Black"];
const KONARC_ALL = [...KONARC_BASE, "Celestial Gold with Blue", "Lumen Copper with Black"];

const col = (name, hex, type, weight) => ({ name, hex, type, dualTone: type === "Dual-tone", matte: type === "Matte", knight: false, weight });
const ev = (name, detailed, engine, exShowroom, listPrice, colours, weight, extra = {}) =>
  ({ name, detailed, fuel: "Electric", engine, transmission: "Automatic", exShowroom, listPrice, colours, weight, ...extra });

export const ATHER_MODELS = [
  { name: "Rizta", bodyType: "Family electric scooter", weight: 52,
    variants: [
      ev("S 2.9 kWh", "Rizta S · 2.9 kWh · 123 km IDC · portable charger", "2.9 kWh", 121499, 126499, RIZTA_MONO, 1.3, { range: 123 }),
      ev("Z 2.9 kWh", "Rizta Z · 2.9 kWh · 123 km IDC · 7\" touchscreen", "2.9 kWh", 136499, 141499, RIZTA_ALL, 1.0, { range: 123, approx: true }),
      ev("S 3.7 kWh", "Rizta S · 3.7 kWh · 159 km IDC · portable charger", "3.7 kWh", 144499, 149499, RIZTA_MONO, 0.7, { range: 159 }),
      ev("Z 3.7 kWh", "Rizta Z · 3.7 kWh · 159 km IDC · 7\" touchscreen", "3.7 kWh", 156999, 161999, RIZTA_ALL, 1.0, { range: 159 }),
    ],
    colours: [
      col("Siachen White", "#EDEEEA", "Monotone", 0.22), col("Pangong Blue", "#2F6EA5", "Monotone", 0.2),
      col("Deccan Grey", "#6C7176", "Monotone", 0.16), col("Pangong Blue Super Matte", "#3D6A8E", "Matte", 0.08),
      col("Alphonso Yellow Duo", "#E6B12E", "Dual-tone", 0.08), col("Cardamom Green Duo", "#7C9A6B", "Dual-tone", 0.08),
      col("Pangong Blue Duo", "#3577B0", "Dual-tone", 0.07), col("Deccan Grey Duo", "#7A7F84", "Dual-tone", 0.05),
      col("Terracotta Red Duo", "#B4553D", "Dual-tone", 0.06),
    ],
  },
  { name: "Konarc", bodyType: "Electric scooter (EL platform)", weight: 20, isNew: true, launched: "2026-08-29",
    variants: [
      ev("S 100 km", "Konarc S · 2.1 kWh · 100 km IDC", "2.1 kWh", 99999, 104999, KONARC_BASE, 1.2, { range: 100 }),
      ev("S 125 km", "Konarc S · 125 km IDC", "≈2.6 kWh", 121999, 126999, KONARC_ALL, 1.0, { range: 125, approx: true }),
      ev("S 161 km", "Konarc S · 161 km IDC", "≈3.4 kWh", 149999, 154999, KONARC_ALL, 0.6, { range: 161, approx: true }),
    ],
    colours: [
      col("Quartz White with Blue", "#E9ECEF", "Dual-tone", 0.32), col("Majestic Grey with Black", "#5F6368", "Dual-tone", 0.3),
      col("Celestial Gold with Blue", "#C9A45C", "Dual-tone", 0.2), col("Lumen Copper with Black", "#B0693E", "Dual-tone", 0.18),
    ],
  },
  { name: "450X", bodyType: "Performance electric scooter", weight: 18,
    variants: [
      ev("2.9 kWh", "450X · 2.9 kWh · 126 km IDC · 7\" touchscreen", "2.9 kWh", 149999, 154999, X450_ALL, 0.9, { range: 126 }),
      ev("3.7 kWh", "450X · 3.7 kWh · 161 km IDC · 7\" touchscreen", "3.7 kWh", 159999, 164999, X450_ALL, 1.1, { range: 161 }),
    ],
    colours: [
      col("Cosmic Black", "#1D1E22", "Monotone", 0.2), col("Still White", "#F1F1ED", "Monotone", 0.17),
      col("Space Grey", "#585C61", "Monotone", 0.17), col("Lunar Grey", "#9DA1A5", "Monotone", 0.14),
      col("True Red", "#B3262C", "Monotone", 0.1), col("Stealth Blue", "#2C3D56", "Matte", 0.12),
      col("Hyper Sand", "#BFA27C", "Matte", 0.1),
    ],
  },
  { name: "450S", bodyType: "Performance electric scooter", weight: 6,
    variants: [
      ev("2.9 kWh", "450S · 2.9 kWh · 122 km IDC · deep-view display", "2.9 kWh", 129999, 134999, S450, 1, { range: 122, approx: true }),
    ],
    colours: [
      col("Still White", "#F1F1ED", "Monotone", 0.3), col("Space Grey", "#585C61", "Monotone", 0.26),
      col("Cosmic Black", "#1D1E22", "Monotone", 0.26), col("Lunar Grey", "#9DA1A5", "Monotone", 0.18),
    ],
  },
  { name: "450 Apex", bodyType: "Flagship performance electric scooter", weight: 4, notAt: ["Express"],
    variants: [
      ev("3.7 kWh", "450 Apex · 3.7 kWh · 157 km IDC · Warp+ mode · AtherStack Pro included", "3.7 kWh", 189999, 189999, ["Indium Blue"], 1, { range: 157, subsidy: 0 }),
    ],
    colours: [col("Indium Blue", "#3348C8", "Monotone", 1)],
  },
];
