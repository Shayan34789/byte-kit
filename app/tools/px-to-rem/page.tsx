import type { Metadata } from "next";
import { PxToRem } from "@/components/px-to-rem";
import { ToolShell } from "@/components/tool-shell";
import { getRelatedTools, getTool } from "@/lib/tools.config";
import { toolContent } from "@/lib/tool-content";
import { siteUrl, StructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "PX to REM Converter",
  description:
    "Convert CSS pixels to rem units with a custom root font size. Get exact rem values for responsive, accessible layouts in one click — free, instant, no sign-up.",
  keywords: ["PX to REM", "CSS converter", "REM converter", "CSS units"],
  alternates: {
    canonical: `${siteUrl}/tools/px-to-rem`,
  },
  openGraph: {
    title: "PX to REM Converter · Byte-Kit",
    description:
      "Convert CSS pixels to rem units with a custom root font size. Get exact rem values for responsive, accessible layouts in one click — free, instant, no sign-up.",
    url: `${siteUrl}/tools/px-to-rem`,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "PX to REM Converter",
      },
    ],
  },
};

export default function PxToRemPage() {
  const content = toolContent["px-to-rem"];
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "PX to REM Converter",
          url: `${siteUrl}/tools/px-to-rem`,
          description:
            "Convert CSS pixels to rem units with a custom root font size. Get exact rem values for responsive, accessible layouts in one click — free, instant, no sign-up.",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires a modern web browser",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isPartOf: { "@type": "WebSite", name: "Byte-Kit", url: siteUrl },
        }}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "CSS tools", item: `${siteUrl}/?category=CSS` },
            { "@type": "ListItem", position: 3, name: "PX to REM Converter", item: `${siteUrl}/tools/px-to-rem` },
          ],
        }}
      />
      {content && content.faqs.length > 0 && (
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: content.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }}
        />
      )}
      <ToolShell title="PX to REM Converter" description="Convert pixel values to rem units with a customizable root font size." category="CSS" relatedTools={getRelatedTools("px-to-rem")} usage={getTool("px-to-rem")?.usage} content={content}>
        <PxToRem />
      </ToolShell>
    </>
  );
}
