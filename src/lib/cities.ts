export interface CityInfo {
  name: string;
  slug: string;
  county: string;
  population: string;
  description: string;
  landmarks: string[];
  keywords: string[];
  neighborhoods: { name: string; roads: string; towing_note: string }[];
}

export const cities: CityInfo[] = [
  {
    name: "Hemet",
    slug: "hemet",
    county: "Riverside",
    population: "93,000",
    description:
      "Hemet is the heart of the San Jacinto Valley: a growing city where Florida Avenue, Domenigoni Parkway, and the 79 corridor see constant traffic. With 22.8% seniors and extreme summer heat, breakdowns here are a way of life, not a rare event.",
    landmarks: ["Diamond Valley Lake", "Western Science Center", "Hemet Valley Mall"],
    keywords: ["Hemet towing", "towing Hemet CA", "Hemet roadside assistance", "24 hour towing Hemet"],
    neighborhoods: [
      { name: "East Hemet", roads: "Florida Ave, Stetson Ave, Warren Rd", towing_note: "High heat zone: batteries and cooling systems fail here more than anywhere else in Hemet." },
      { name: "West Hemet / Valle Vista", roads: "Florida Ave, Stanford St, California Ave", towing_note: "Dense residential with narrow streets. Seniors living alone = frequent lockout and jump-start calls." },
      { name: "Diamond Valley Lake area", roads: "Domenigoni Pkwy, Newport Rd", towing_note: "Steep grades and recreational traffic. Boats, RVs, and overheating engines are common." },
      { name: "Downtown Hemet", roads: "Florida Ave, Harvard St, Latham Ave", towing_note: "Stop-and-go traffic + old infrastructure = frequent fender benders and breakdowns." },
      { name: "Seven Hills", roads: "Seven Hills Dr, Stetson Ave, Warren Rd", towing_note: "Hilly east-side residential with steep driveways. Heat-related battery and cooling failures run high in summer." },
      { name: "Simpson Park area", roads: "Stetson Ave, Simpson Park Rd", towing_note: "Park access road with narrow shoulders. Weekend recreation traffic and overheating cars on hot days." },
      { name: "State Street corridor", roads: "State St, Florida Ave, Girard St", towing_note: "North-south spine with heavy cross traffic. Rear-end crashes at busy intersections are the most common call." },
    ],
  },
  {
    name: "San Jacinto",
    slug: "san-jacinto",
    county: "Riverside",
    population: "50,000",
    description:
      "Just north of Hemet across the 79, San Jacinto shares the same valley and the same need for reliable towing. With its own downtown, growing residential areas, and the Soboba Casino drawing visitors, San Jacinto sees its share of breakdowns.",
    landmarks: ["Soboba Casino", "Diamond Valley Lake", "Mt. San Jacinto College"],
    keywords: ["San Jacinto towing", "towing San Jacinto CA", "San Jacinto roadside assistance"],
    neighborhoods: [
      { name: "Soboba Springs / Soboba Casino area", roads: "Soboba Rd, State St", towing_note: "Casino brings visitors from across the IE. Late-night breakdowns on the drive home are common." },
      { name: "Downtown San Jacinto", roads: "6th St, San Jacinto Ave, Main St", towing_note: "Old downtown streets with limited shoulders. Breakdowns here block traffic fast." },
      { name: "Ramona Expressway corridor", roads: "Ramona Expy, Sanderson Ave", towing_note: "High-speed connector between San Jacinto and Hemet. Accidents at intersections are frequent." },
      { name: "Mt. San Jacinto College area", roads: "State St, Esplanade Ave", towing_note: "Student traffic + narrow residential streets. Dead batteries and lockouts are the norm." },
      { name: "Lake Perris approach", roads: "Ramona Expy, Lake Perris Dr", towing_note: "Main route to Lake Perris. Boat and RV traffic peaks on summer weekends, with overheating on the climb." },
      { name: "Pico neighborhood", roads: "Pico Ave, 7th St, Lincoln Ave", towing_note: "Older residential west of downtown. Narrow streets, classic cars, and frequent jump-start calls." },
      { name: "Esplanade / State Street corridor", roads: "Esplanade Ave, State St, 7th St", towing_note: "Newer commercial strip with school-hour stop-and-go. Lockouts and fender benders at strip mall lots." },
    ],
  },
  {
    name: "Winchester",
    slug: "winchester",
    county: "Riverside",
    population: "3,500",
    description:
      "Winchester sits between Hemet and Temecula along the 79 corridor: a rural stretch where breakdowns mean long waits. Its unincorporated character means fewer local towing options, making our service even more valuable for residents and people passing through.",
    landmarks: ["Diamond Valley Lake", "Winchester Creek", "Menifee border"],
    keywords: ["Winchester towing", "towing Winchester CA", "Winchester roadside service"],
    neighborhoods: [
      { name: "Winchester Creek area", roads: "Winchester Rd, Simpson Rd", towing_note: "Rural roads with long stretches between services. A breakdown here can mean a mile walk to the nearest gas station." },
      { name: "79 Corridor (Winchester stretch)", roads: "CA-79, Winchester Rd", towing_note: "High-speed rural highway. Overheating and tire blowouts are the #1 call. Limited cell service in spots." },
      { name: "Sage / Diamond Valley Lake approach", roads: "Sage Rd, Newport Rd", towing_note: "Steep, winding approach to the lake. Brake and cooling failures spike during summer hiking and fishing season." },
      { name: "Holland Road / Delilah rural area", roads: "Holland Rd, Delilah Rd, Keller Rd", towing_note: "Farmland roads with slow-moving equipment. Dust limits visibility and trailer tires fail on field debris." },
    ],
  },
  {
    name: "Menifee",
    slug: "menifee",
    county: "Riverside",
    population: "117,000",
    description:
      "One of the fastest-growing cities in the Inland Empire, Menifee's expanding road network means more traffic and more breakdowns. With a large retirement community in Sun City and thousands of new homes going up, the demand for towing is only growing.",
    landmarks: ["Sun City", "Menifee Countryside Marketplace", "Menifee Lakes"],
    keywords: ["Menifee towing", "towing Menifee CA", "Menifee roadside assistance", "Sun City towing"],
    neighborhoods: [
      { name: "Sun City (55+ community)", roads: "Sun City Blvd, McCall Blvd, Newport Rd", towing_note: "Retirement community = high call volume for jump starts, lockouts, and flat tires. Seniors need priority response." },
      { name: "Menifee Lakes area", roads: "Menifee Lakes Dr, Bradley Rd", towing_note: "Lakeside residential with winding roads. Electric golf carts and neighborhood vehicles break down too." },
      { name: "Newport Road / Highway 74 corridor", roads: "Newport Rd, Antelope Rd, Garbani Rd", towing_note: "Major commuter route. Fender benders and breakdowns at peak hours. Our most frequent Menifee call zone." },
      { name: "Menifee Countryside / East Menifee", roads: "Scott Rd, Ethanac Rd, Evans Rd", towing_note: "New development areas with unfinished roads. Construction debris causes tire damage and undercarriage issues." },
      { name: "Santa Rosa Hills", roads: "Santa Rosa Hills Dr, Bradley Rd, Murrieta Rd", towing_note: "Rolling hills with steep driveways and horse properties. Winding roads and wildlife crossings at dusk." },
      { name: "Romoland border", roads: "Newport Rd, Menifee Rd, Ellis Ave", towing_note: "Transition zone where Menifee sprawl meets Romoland's rural lots. Mixed speeds and sudden slowdowns." },
    ],
  },
  {
    name: "Homeland",
    slug: "homeland",
    county: "Riverside",
    population: "6,000",
    description:
      "A small unincorporated community between Hemet and Romoland, Homeland relies on the 74 and 79 for access to the rest of the valley. Rural roads and limited services make us a vital resource for residents needing a tow or roadside help.",
    landmarks: ["Homeland Elementary", "Diamond Valley Lake"],
    keywords: ["Homeland towing", "towing Homeland CA", "Homeland roadside service"],
    neighborhoods: [
      { name: "Homeland Village", roads: "Warren Rd, Leon Rd, Homeland Rd", towing_note: "Tight rural roads with deep drainage ditches. One wrong move and you're in the ditch." },
      { name: "74 Corridor (Homeland stretch)", roads: "CA-74, Warren Rd", towing_note: "Mountain pass approach. Overheated brakes and engines from the grade. Limited shoulders for safe pull-offs." },
      { name: "Warren / Leon rural area", roads: "Leon Rd, Fredericks St, Warren Rd", towing_note: "Unlit roads at night. Cows and wildlife crossings add to the risk. Flat tires from rural debris are common." },
      { name: "Domenigoni Parkway approach", roads: "Domenigoni Pkwy, Warren Rd", towing_note: "Fast divided highway with rural cross traffic. Deer crossings and debris flats keep tow trucks busy." },
    ],
  },
  {
    name: "East Hemet",
    slug: "east-hemet",
    county: "Riverside",
    population: "N/A",
    description:
      "East Hemet covers the warmer side of town, stretching from Florida Avenue and Stetson Avenue out toward Warren Road. This area has the highest concentration of heat-related breakdowns in the San Jacinto Valley, and we know every block of it.",
    landmarks: ["Hemet Valley Mall", "Stetson Avenue corridor", "Warren Road"],
    keywords: ["East Hemet towing", "towing East Hemet", "East Hemet roadside"],
    neighborhoods: [
      { name: "Florida Ave / Stetson Ave area", roads: "Florida Ave, Stetson Ave", towing_note: "Busiest commercial intersection in East Hemet. Heat-related battery and cooling failures peak here in summer." },
      { name: "Warren Road corridor", roads: "Warren Rd, Chambers Ave", towing_note: "Long rural stretch with limited services. A breakdown here means waiting: we aim to change that." },
      { name: "Eastside residential", roads: "Lillian St, Johnston Ave, Menlo Ave", towing_note: "Quiet residential streets. Seniors living alone account for most lockout and jump-start calls." },
      { name: "Gibbel Road corridor", roads: "Gibbel Rd, State St, Girard St", towing_note: "Long straight stretches with fast traffic. Rural cross streets create surprise intersections." },
    ],
  },
  {
    name: "Valle Vista",
    slug: "valle-vista",
    county: "Riverside",
    population: "N/A",
    description:
      "Valle Vista sits on the western edge of Hemet, a quieter residential pocket along Florida Avenue with citrus groves, older homes, and a large senior population. Breakdowns here are more about daily life than highway emergencies.",
    landmarks: ["Valle Vista Shopping Center", "Stanford Street", "Diamond Valley Lake approach"],
    keywords: ["Valle Vista towing", "towing Valle Vista", "Valle Vista roadside"],
    neighborhoods: [
      { name: "Stanford Street area", roads: "Stanford St, California Ave", towing_note: "Dense residential with narrow streets. Seniors lock themselves out or need jump starts more than any other group." },
      { name: "Florida Avenue (Valle Vista stretch)", roads: "Florida Ave", towing_note: "Long commercial strip with stop-and-go traffic. Frequent fender benders and overheating cars." },
      { name: "West Hemet gateway", roads: "Warren Rd, Sageland Dr", towing_note: "Transition zone between Hemet's suburban grid and the rural roads toward the lake." },
      { name: "Sageland Drive / citrus groves", roads: "Sageland Dr, Columbia St, Palm Ave", towing_note: "Quiet streets lined with citrus groves. Low light at night and slick irrigation runoff on the roads." },
    ],
  },
  {
    name: "Sage",
    slug: "sage",
    county: "Riverside",
    population: "N/A",
    description:
      "Sage is the rural gateway to Diamond Valley Lake, sitting along Sage Road and Newport Road between Hemet and Winchester. It's a quiet area most of the year, but during fishing and hiking season the traffic spikes: and so do breakdowns.",
    landmarks: ["Diamond Valley Lake", "Sage Road", "Newport Road"],
    keywords: ["Sage towing", "towing Sage CA", "Sage roadside assistance"],
    neighborhoods: [
      { name: "Diamond Valley Lake approach", roads: "Sage Rd, Newport Rd", towing_note: "Steep, winding road to the lake. Brake overheating and cooling failures spike during summer recreation season." },
      { name: "Sage rural corridor", roads: "Sage Rd, Simpson Rd", towing_note: "Unlit rural roads with long stretches between services. Wildlife crossings add risk at dawn and dusk." },
      { name: "Newport Road connector", roads: "Newport Rd, Domenigoni Pkwy", towing_note: "Major connector between Hemet and Winchester. Construction traffic from new developments causes debris-related tire damage." },
      { name: "Simpson Road / Borel Road area", roads: "Simpson Rd, Borel Rd", towing_note: "Remote interior roads near the lake's east shore. Dust, dips, and wildlife, with spotty cell service." },
    ],
  },
  {
    name: "Idyllwild",
    slug: "idyllwild",
    county: "Riverside",
    population: "N/A",
    description:
      "Idyllwild is a mountain community at 5,400 feet in the San Jacinto Mountains. Our coverage here is limited: we can respond to most breakdowns but the mountain roads mean longer response times. For serious accidents, we coordinate with mountain-based tow operators.",
    landmarks: ["Idyllwild Village", "Mount San Jacinto State Park", "Humber Park"],
    keywords: ["Idyllwild towing", "towing Idyllwild", "Idyllwild roadside"],
    neighborhoods: [
      { name: "Idyllwild Village", roads: "CA-243, N Circle Dr, Village Center Dr", towing_note: "Tight village streets with limited parking. A breakdown in town blocks traffic for blocks." },
      { name: "CA-243 corridor", roads: "CA-243", towing_note: "Mountain highway with steep grades and tight curves. Brake failures and overheated engines are common." },
      { name: "Strawberry Valley / Fern Valley", roads: "CA-243, Fern Valley Rd", towing_note: "Residential areas off the main highway. Remote: our response times are longer here due to winding roads." },
      { name: "Tahquitz View / Pine Crest", roads: "Tahquitz View Dr, Pine Crest Ave, Tahquitz Rock Dr", towing_note: "Steep residential streets in the pines. Brake wear is brutal on these grades and snow season brings spin-outs." },
    ],
  },
  {
    name: "Aguanga",
    slug: "aguanga",
    county: "Riverside",
    population: "N/A",
    description:
      "Aguanga is a remote rural community along the 79 corridor between Temecula and Anza. Our coverage here is limited: we can reach Aguanga for most breakdowns but response times are longer due to the distance and winding mountain roads.",
    landmarks: ["Aguanga General Store", "CA-79", "Vail Lake"],
    keywords: ["Aguanga towing", "towing Aguanga", "Aguanga roadside"],
    neighborhoods: [
      { name: "79 Corridor (Aguanga stretch)", roads: "CA-79, Aguanga Rd", towing_note: "Remote rural highway with long gaps between services. Cell coverage drops in spots. Flat tires and overheating dominate." },
      { name: "Vail Lake area", roads: "Vail Lake Rd, CA-79", towing_note: "Recreation area access road. Boats and trailers breakdown here more than passenger cars." },
      { name: "Wilson Valley / Rangeland", roads: "Wilson Valley Rd, Cahuilla Rd", towing_note: "Deep rural. Unpaved roads, cattle crossings, and extreme isolation. Recovery here requires precise location coordination." },
      { name: "Terwilliger / Cahuilla Road", roads: "Cahuilla Rd, Terwilliger Rd, CA-79", towing_note: "Deep backcountry with unpaved stretches. Winch work on soft shoulders is common and exact coordinates are critical." },
    ],
  },
  {
    name: "Romoland",
    slug: "romoland",
    county: "Riverside",
    population: "2,300",
    description:
      "Romoland sits on the Menifee and Perris border where the 74 (Newport Road) meets the 215 corridor. It's a mix of new subdivisions and rural lots, with the historic village core still anchored around the rail line. Breakdowns here range from commuter fender benders to farm traffic on the back roads.",
    landmarks: ["Romoland Elementary", "Newport Road corridor (CA-74)", "Betty Close Park"],
    keywords: ["Romoland towing", "towing Romoland CA", "Romoland roadside assistance"],
    neighborhoods: [
      { name: "Romoland Village", roads: "Newport Rd (CA-74), Menifee Rd, Ellis Ave", towing_note: "Historic core around the rail line. Slow crossings at the tracks back up traffic and cause fender benders." },
      { name: "Betty Close Park area", roads: "Palomar Rd, Betty Ct, Escondido Ave", towing_note: "Family-heavy residential streets. Dead batteries and lockouts from school and park drop-offs." },
      { name: "Newport Road corridor (74)", roads: "Newport Rd, Antelope Rd, Morgan Rd", towing_note: "The 74 cuts straight through town. Commuter and truck traffic makes this the top breakdown zone." },
      { name: "Rural lots / new subdivisions", roads: "Maple St, San Jacinto Ave, Morgan Rd", towing_note: "Horse properties next to new builds. Construction debris causes tire damage on unpaved shoulders." },
    ],
  },
  {
    name: "Nuevo & Lakeview",
    slug: "nuevo-lakeview",
    county: "Riverside",
    population: "8,000",
    description:
      "Nuevo and Lakeview are unincorporated communities east of Lake Perris along the Ramona Expressway. This is farm country with a lake-town flavor: tractors share the road with boats and RVs heading to the state recreation area. Rural roads and long distances between services make reliable towing essential.",
    landmarks: ["Lake Perris State Recreation Area", "Ramona Expressway", "Lake Perris Fairgrounds"],
    keywords: ["Nuevo towing", "towing Nuevo CA", "Lakeview CA towing", "Ramona Expressway roadside"],
    neighborhoods: [
      { name: "Nuevo town center", roads: "Nuevo Rd, First St, Fourth St", towing_note: "Small-town grid with unlit streets. Farm trucks and aging cars make up most of the calls." },
      { name: "Lakeview residential", roads: "Lakeview Ave, San Jacinto Ave, Davis Rd", towing_note: "Agricultural community where equipment shares the road with cars. Flat tires from field debris are constant." },
      { name: "Ramona Expressway corridor", roads: "Ramona Expy, Nuevo Rd", towing_note: "Lake traffic corridor. Boats and RVs overheat on summer weekends, and shoulders are thin." },
      { name: "Lake Perris recreation approach", roads: "Davis Rd, Ramona Expy", towing_note: "Entry routes to the state recreation area. Boat trailer failures at the launch area are the peak-season call." },
    ],
  },
  {
    name: "French Valley",
    slug: "french-valley",
    county: "Riverside",
    population: "44,000",
    description:
      "French Valley is the fast-growing area between Murrieta, Temecula, and Winchester, anchored by French Valley Parkway and Keller Road. New subdivisions go up alongside horse properties and vineyards, and commuter traffic on Winchester Road keeps tow trucks busy at rush hour.",
    landmarks: ["French Valley Airport (KBNG)", "Temecula Valley wine country", "Keller Road corridor"],
    keywords: ["French Valley towing", "towing French Valley CA", "French Valley roadside assistance"],
    neighborhoods: [
      { name: "French Valley Parkway", roads: "French Valley Pkwy, Thompson Rd, Winchester Rd", towing_note: "Divided highway with fast commuter traffic to Temecula and Murrieta. Rush-hour rear-end crashes dominate." },
      { name: "Keller Road corridor", roads: "Keller Rd, Benton Rd, Auld Rd", towing_note: "Rural road lined with farms. Slow tractors, blind curves, and dust cut visibility for commuters." },
      { name: "Airport area (KBNG)", roads: "Enterprise Way, Aviation Dr, Keller Rd", towing_note: "Hangar-home community around the airport. Small planes on the roads mean slow-moving, cautious traffic." },
      { name: "Wine country edge / new subdivisions", roads: "Mesa Rd, Calle del Sol, Leon Rd", towing_note: "Vineyard-lined roads meet active construction. Debris flats and equipment crossings are common." },
    ],
  },
  {
    name: "Wildomar",
    slug: "wildomar",
    county: "Riverside",
    population: "38,000",
    description:
      "Wildomar is a hilly commuter town along the I-15 corridor, where Clinton Keith Road and Grand Avenue carry the daily rush. Steep grades, winding roads, and freeway traffic mean breakdowns happen in the worst spots. We know every hill and ramp.",
    landmarks: ["Bear Creek", "Clinton Keith Road", "Wildomar Trail"],
    keywords: ["Wildomar towing", "towing Wildomar CA", "Wildomar roadside assistance"],
    neighborhoods: [
      { name: "Clinton Keith Road corridor", roads: "Clinton Keith Rd, I-15", towing_note: "East-west connector feeding the I-15 ramps. Commuter congestion and ramp fender benders are the top calls." },
      { name: "Grand Avenue / Old Town", roads: "Grand Ave, Palomar St", towing_note: "Older commercial strip with stop-and-go traffic. Aging cars overheat and stall at the lights." },
      { name: "Bundy Canyon / Bear Creek", roads: "Bundy Canyon Rd, Bear Creek Trail", towing_note: "Hilly, winding roads through oak groves. Steep driveways and wildlife crossings at dawn and dusk." },
      { name: "I-15 / Wildomar Trail", roads: "I-15, Wildomar Trail, Baxter Rd", towing_note: "Freeway corridor with high-speed crashes. Truck traffic on the grade needs heavy-duty responses." },
    ],
  },
  {
    name: "Moreno Valley",
    slug: "moreno-valley",
    county: "Riverside",
    population: "210,000",
    description:
      "Moreno Valley is the largest market we cover, with roughly 210,000 people at the 60 and 215 junction. Between the World Logistics Center's big-rig traffic, March Air Reserve Base, and the Moreno Valley Mall, this city has heavy-duty towing demand like no other city in our area.",
    landmarks: ["World Logistics Center", "Moreno Valley Mall", "March Air Reserve Base"],
    keywords: ["Moreno Valley towing", "towing Moreno Valley CA", "heavy duty towing Moreno Valley", "Moreno Valley roadside assistance"],
    neighborhoods: [
      { name: "60 / 215 interchange area", roads: "CA-60, I-215, Perris Blvd", towing_note: "Busy interchange with tight ramps. Rear-end crashes at merge points are the most common call." },
      { name: "World Logistics Center / warehouse district", roads: "Meridian Pkwy, Harley Knox Blvd, Nason St", towing_note: "Massive semi-truck traffic around the clock. Big-rig breakdowns and trailer failures are the #1 call: our primary heavy-duty zone." },
      { name: "March Air Reserve Base area", roads: "Alessandro Blvd, Heacock St, Eucalyptus Ave", towing_note: "Base traffic mixed with surrounding commercial. Military and civilian vehicles alike need fast roadside help." },
      { name: "Moreno Valley Mall / Town Center", roads: "Sunnymead Blvd, Frederick St, Day St", towing_note: "Retail core with heavy parking lot traffic. Collisions, dead batteries, and lockouts cluster around the mall." },
      { name: "Sunnymead / east side", roads: "Sunnymead Blvd, Ironwood Ave, Graham St", towing_note: "Dense residential with older cars. Heat-related battery and cooling failures peak in summer." },
    ],
  },
];

// Closest 3-4 cities by real geography (only slugs present in cities[] above).
export const nearbyCities: Record<string, string[]> = {
  hemet: ["east-hemet", "valle-vista", "san-jacinto", "homeland"],
  "san-jacinto": ["hemet", "valle-vista", "east-hemet", "idyllwild"],
  winchester: ["french-valley", "wildomar", "sage", "homeland"],
  menifee: ["romoland", "homeland", "french-valley", "wildomar"],
  homeland: ["hemet", "romoland", "menifee", "valle-vista"],
  "east-hemet": ["hemet", "sage", "valle-vista", "san-jacinto"],
  "valle-vista": ["hemet", "sage", "homeland", "san-jacinto"],
  sage: ["hemet", "winchester", "valle-vista", "east-hemet"],
  idyllwild: ["san-jacinto", "hemet", "valle-vista", "aguanga"],
  aguanga: ["french-valley", "wildomar", "winchester"],
  romoland: ["menifee", "homeland", "nuevo-lakeview", "moreno-valley"],
  "nuevo-lakeview": ["moreno-valley", "romoland", "menifee", "homeland"],
  "french-valley": ["winchester", "wildomar", "menifee", "aguanga"],
  wildomar: ["french-valley", "winchester", "menifee", "aguanga"],
  "moreno-valley": ["nuevo-lakeview", "romoland", "menifee"],
};

// Honest tiered average response window, by city.
export const responseZone: Record<string, string> = {
  hemet: "15-30 min average",
  winchester: "20-35 min average",
  menifee: "20-35 min average",
  "san-jacinto": "20-35 min average",
  homeland: "20-35 min average",
  "east-hemet": "20-35 min average",
  "valle-vista": "20-35 min average",
  sage: "20-35 min average",
  "french-valley": "30-40 min average",
  wildomar: "30-40 min average",
  romoland: "30-40 min average",
  "nuevo-lakeview": "30-40 min average",
  "moreno-valley": "35-45 min average",
  idyllwild: "45-60 min average",
  aguanga: "45-60 min average",
};

export const services = [
  { slug: "emergency-towing", name: "Emergency Towing", short: "Emergency Towing" },
  { slug: "roadside-assistance", name: "Roadside Assistance", short: "Roadside Assistance" },
  { slug: "long-distance-towing", name: "Long Distance Towing", short: "Long Distance Towing" },
  { slug: "motorcycle-towing", name: "Motorcycle Towing", short: "Motorcycle Towing" },
  { slug: "heavy-duty-towing", name: "Heavy Duty Towing", short: "Heavy Duty Towing" },
];

export function findCity(slug: string): CityInfo | undefined {
  return cities.find((c) => c.slug === slug);
}

export function cityLabel(slug: string): string {
  const c = findCity(slug);
  return c ? c.name : slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
}
