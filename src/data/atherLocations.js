/* Autoprism Electric (Autoprism Motors) — the FICTIONAL Ather retail partner used when the demo runs
   with ?oem=ather. Not a real Ather dealer; localities are real neighbourhoods / roads, but there are
   no street addresses or phone numbers on purpose.

   38 "Ather Space" outlets in the south, where Ather sells best: Karnataka (Bengaluru heavy), Tamil Nadu
   (Chennai, Coimbatore …), Telangana (Hyderabad) and Kerala (Kochi, Thiruvananthapuram …). Ather's
   retail network grew from 2019, so opening months run 2019 → 2026; a handful opened in the last
   12 months so "New outlet" still has rows.

   Same row shape as epicRiverLocations.js / hyundaiLocations.js. `format` keeps the shared keys:
     Flagship  ≈3,000 sq ft flagship Ather Space with a service centre
     Store     ≈1,500 sq ft Ather Space (experience centre + service)
     Express   ≈600 sq ft compact Space (sales; service at the nearest Space)
   `workshop` says whether the outlet services scooters.

   L014 (Indiranagar) and L015 (Koramangala) are the two Spaces the Telecaller, Sales Executive and
   Manager logins work — the same ids the other OEMs use for their demo stores.                    */

export const GROUP = {
  name: "Autoprism Electric",
  parent: "Autoprism Motors",
  hq: "Bengaluru",
  oem: "Ather Energy",
  product: "Ather electric scooters",
  targetOutlets: 38,
};

export const ZONES = [
  { key: "KA", label: "Karnataka", states: ["Karnataka"] },
  { key: "TN", label: "Tamil Nadu", states: ["Tamil Nadu"] },
  { key: "TG", label: "Telangana", states: ["Telangana"] },
  { key: "KL", label: "Kerala", states: ["Kerala"] },
];

const A = (locality, city, state, cluster, format, opened) =>
  ({ locality, city, state, cluster, format, opened, real: false, workshop: format !== "Express" });

export const ROWS = [
  // Karnataka — Bengaluru
  A("Jayanagar", "Bengaluru", "Karnataka", "Bengaluru South", "Flagship", "2019-03"),
  A("Whitefield", "Bengaluru", "Karnataka", "Bengaluru East", "Flagship", "2019-09"),
  A("Hebbal", "Bengaluru", "Karnataka", "Bengaluru North", "Flagship", "2020-11"),
  A("HSR Layout", "Bengaluru", "Karnataka", "Bengaluru South", "Store", "2020-02"),
  A("Malleshwaram", "Bengaluru", "Karnataka", "Bengaluru North", "Store", "2021-01"),
  A("Electronic City", "Bengaluru", "Karnataka", "Bengaluru South", "Store", "2021-06"),
  A("Marathahalli", "Bengaluru", "Karnataka", "Bengaluru East", "Store", "2021-10"),
  A("Rajajinagar", "Bengaluru", "Karnataka", "Bengaluru North", "Store", "2022-03"),
  A("Banashankari", "Bengaluru", "Karnataka", "Bengaluru South", "Store", "2022-07"),
  A("Yelahanka", "Bengaluru", "Karnataka", "Bengaluru North", "Store", "2023-02"),
  A("Sarjapur Road", "Bengaluru", "Karnataka", "Bengaluru East", "Express", "2024-05"),
  A("KR Puram", "Bengaluru", "Karnataka", "Bengaluru East", "Express", "2026-06"),
  A("Kanakapura Road", "Bengaluru", "Karnataka", "Bengaluru South", "Express", "2026-09"),
  A("Indiranagar", "Bengaluru", "Karnataka", "Bengaluru East", "Store", "2019-06"),        // L014 — demo store
  A("Koramangala", "Bengaluru", "Karnataka", "Bengaluru South", "Store", "2019-11"),      // L015 — demo store
  // Karnataka — districts
  A("Vijayanagar", "Mysuru", "Karnataka", "Karnataka Districts", "Store", "2021-08"),
  A("Vidyanagar", "Hubballi", "Karnataka", "Karnataka Districts", "Store", "2022-10"),
  A("Kankanady", "Mangaluru", "Karnataka", "Karnataka Districts", "Store", "2023-04"),
  A("Tilakwadi", "Belagavi", "Karnataka", "Karnataka Districts", "Express", "2025-12"),
  // Tamil Nadu
  A("Anna Nagar", "Chennai", "Tamil Nadu", "Chennai Metro", "Flagship", "2019-08"),
  A("OMR Thoraipakkam", "Chennai", "Tamil Nadu", "Chennai Metro", "Store", "2020-09"),
  A("Velachery", "Chennai", "Tamil Nadu", "Chennai Metro", "Store", "2021-04"),
  A("T Nagar", "Chennai", "Tamil Nadu", "Chennai Metro", "Store", "2022-01"),
  A("Porur", "Chennai", "Tamil Nadu", "Chennai Metro", "Express", "2023-09"),
  A("Avinashi Road", "Coimbatore", "Tamil Nadu", "Kongu & South TN", "Store", "2021-03"),
  A("Saravanampatti", "Coimbatore", "Tamil Nadu", "Kongu & South TN", "Express", "2026-03"),
  A("KK Nagar", "Madurai", "Tamil Nadu", "Kongu & South TN", "Store", "2022-12"),
  A("Fairlands", "Salem", "Tamil Nadu", "Kongu & South TN", "Express", "2024-08"),
  // Telangana
  A("Madhapur", "Hyderabad", "Telangana", "Hyderabad", "Flagship", "2020-01"),
  A("Kukatpally", "Hyderabad", "Telangana", "Hyderabad", "Store", "2021-02"),
  A("Banjara Hills", "Hyderabad", "Telangana", "Hyderabad", "Store", "2021-11"),
  A("LB Nagar", "Hyderabad", "Telangana", "Hyderabad", "Store", "2022-08"),
  A("Kompally", "Hyderabad", "Telangana", "Hyderabad", "Express", "2026-01"),
  // Kerala
  A("Edappally", "Kochi", "Kerala", "Kerala", "Store", "2020-10"),
  A("Vyttila", "Kochi", "Kerala", "Kerala", "Store", "2022-05"),
  A("Pattom", "Thiruvananthapuram", "Kerala", "Kerala", "Store", "2021-07"),
  A("Mavoor Road", "Kozhikode", "Kerala", "Kerala", "Store", "2023-06"),
  A("Punkunnam", "Thrissur", "Kerala", "Kerala", "Express", "2026-08"),
];
