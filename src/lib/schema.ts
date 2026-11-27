import { phone, serviceArea } from "./constants";

export function localBusinessSchema(): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "TowingService",
    name: "Hemet Towing",
    description: "24/7 emergency towing and roadside assistance serving Hemet, CA and the entire San Jacinto Valley.",
    url: "https://hemettowing.com",
    telephone: phone,
    email: "dispatch@hemettowing.com",
    image: "https://hemettowing.com/images/hemet-towing-branded-hero.webp",
    logo: "https://hemettowing.com/logo.png",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hemet",
      addressRegion: "CA",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 33.7475,
      longitude: -116.9719,
    },
    knowsAbout: [
      "Emergency towing",
      "Roadside assistance",
      "Long distance towing",
      "Motorcycle towing",
      "Heavy duty towing",
      "Flatbed towing",
      "Accident recovery",
    ],
    areaServed: [
      { "@type": "City", name: "Hemet" },
      { "@type": "City", name: "San Jacinto" },
      { "@type": "City", name: "Winchester" },
      { "@type": "City", name: "Menifee" },
      { "@type": "City", name: "Homeland" },
      { "@type": "City", name: "East Hemet" },
      { "@type": "City", name: "Valle Vista" },
      { "@type": "City", name: "Sage" },
      { "@type": "City", name: "Idyllwild" },
      { "@type": "City", name: "Aguanga" },
      { "@type": "City", name: "Romoland" },
      { "@type": "City", name: "Nuevo & Lakeview" },
      { "@type": "City", name: "French Valley" },
      { "@type": "City", name: "Wildomar" },
      { "@type": "City", name: "Moreno Valley" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    priceRange: "$$",
  });
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  areaServedCity?: string;
}): string {
  const areas = opts.areaServedCity
    ? [{ "@type": "City", name: opts.areaServedCity }]
    : serviceArea.map((c) => ({ "@type": "City", name: c }));

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    provider: {
      "@type": "TowingService",
      name: "Hemet Towing",
      telephone: phone,
      url: "https://hemettowing.com",
    },
    areaServed: areas,
    telephone: phone,
  });
}

export function breadcrumbSchema(items: { name: string; href: string }[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `https://hemettowing.com${item.href}`,
    })),
  });
}

export function faqSchema(faqs: { q: string; a: string }[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
}
