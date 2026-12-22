import { detailServices, siteConfig } from "@/data/site";
import { ogImage, siteUrl } from "@/lib/metadata";

export function StructuredData() {
  const businessId = `${siteUrl}/#organization`;

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: siteConfig.name,
    description: siteConfig.description,
    url: `${siteUrl}/`,
    image: ogImage,
    logo: `${siteUrl}/icon.svg`,
    telephone: `+91${siteConfig.phones[0]}`,
    hasMap: siteConfig.mapUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mundka",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    areaServed: { "@type": "Country", name: "India" },
    contactPoint: siteConfig.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: `+91${phone}`,
      contactType: "customer service",
      areaServed: "IN",
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Transportation and logistics services",
      itemListElement: detailServices.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          areaServed: { "@type": "Country", name: "India" },
          provider: { "@id": businessId },
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default StructuredData;
