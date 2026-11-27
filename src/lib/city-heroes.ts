export interface CityHero {
  filename: string;
  alt: string;
}

export const cityHeroes: CityHero[] = [
  { filename: "hemet.webp", alt: "Branded red Hemet Towing flatbed truck driving on a palm-lined Hemet road at golden hour." },
  { filename: "san-jacinto.webp", alt: "Branded red Hemet Towing flatbed truck on a San Jacinto boulevard with the San Jacinto Mountains behind it." },
  { filename: "winchester.webp", alt: "Branded red Hemet Towing flatbed truck travelling on a rural Winchester road beside open fields and low hills." },
  { filename: "menifee.webp", alt: "Branded red Hemet Towing flatbed truck driving along a landscaped Menifee commercial boulevard." },
  { filename: "homeland.webp", alt: "Branded red Hemet Towing flatbed truck on a quiet Homeland country road with dry grass and foothills." },
  { filename: "east-hemet.webp", alt: "Branded red Hemet Towing flatbed truck driving through East Hemet with palms and mountain foothills in the background." },
  { filename: "valle-vista.webp", alt: "Branded red Hemet Towing flatbed truck on a Valle Vista road with citrus groves and San Jacinto Valley mountains." },
  { filename: "sage.webp", alt: "Branded red Hemet Towing flatbed truck travelling on an open Sage road at golden hour with chaparral and mountain views." },
];

// Per-service photos used on city mesh pages. Values are filenames in
// src/assets; resolve with asset() from lib/assets.ts.
export const servicePhotos: Record<string, string> = {
  "emergency-towing": "emergency-night-response.webp",
  "roadside-assistance": "roadside-jumpstart.webp",
  "long-distance-towing": "flatbed-securement-detail.webp",
  "motorcycle-towing": "motorcycle-securement.webp",
  "heavy-duty-towing": "heavy-duty-recovery.webp",
};
