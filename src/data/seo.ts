import { BUSINESS } from "./business";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GroceryStore",
        "@id": `${siteOrigin}/#grocerystore`,
        name: BUSINESS.name,
        alternateName: BUSINESS.shortName,
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        priceRange: "$$",
        telephone: BUSINESS.phoneE164,
        paymentAccepted: "Cash, Credit Card, Debit Card, NFC Mobile Payments, SNAP/EBT",
        currenciesAccepted: "USD",
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.state,
          postalCode: BUSINESS.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.lat,
          longitude: BUSINESS.lng,
        },
        hasMap: BUSINESS.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "08:00",
            closes: "21:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS.rating,
          reviewCount: String(BUSINESS.reviewCount),
        },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible entrance", value: true },
          { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible parking lot", value: true },
          { "@type": "LocationFeatureSpecification", name: "SNAP/EBT accepted", value: true },
          { "@type": "LocationFeatureSpecification", name: "Fresh butcher counter (Carnicería)", value: true },
          { "@type": "LocationFeatureSpecification", name: "Great produce", value: true },
          { "@type": "LocationFeatureSpecification", name: "Latino-owned small business", value: true },
          { "@type": "LocationFeatureSpecification", name: "Onsite money exchange services", value: true },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        about: { "@id": `${siteOrigin}/#grocerystore` },
      },
    ],
  };
}
