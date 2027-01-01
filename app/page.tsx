
import Site from "@/components/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://rovaforge.com/#organization",
      name: "RovaForge",
      legalName: "ROVAFORGE (PRIVATE) LIMITED",
      url: "https://rovaforge.com",
      logo: "https://rovaforge.com/images/arf-light.png",
      email: "rovaforge@gmail.com",
      telephone: "+94726934516",
    },
    {
      "@type": "WebSite",
      "@id": "https://rovaforge.com/#website",
      name: "RovaForge",
      alternateName: [
        "RovaForge (Private) Limited",
        "rovaforge.com",
      ],
      url: "https://rovaforge.com/",
      publisher: {
        "@id": "https://rovaforge.com/#organization",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Site />
    </>
  );
}
