import type { Metadata } from "next";
import { JsonFormatter } from "@/components/json-formatter";
import { ToolShell } from "@/components/tool-shell";
import { getRelatedTools, getTool } from "@/lib/tools.config";
import { toolContent } from "@/lib/tool-content";
import { siteUrl, StructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "JSON Formatter & Validator",
  description:
    "Format, validate, beautify and minify JSON online. Get readable output and precise error locations for broken JSON — free, private, and entirely in your browser.",
  keywords: ["JSON formatter", "JSON validator", "JSON beautifier", "JSON minifier"],
  alternates: {
    canonical: `${siteUrl}/tools/json-formatter`,
  },
  openGraph: {
    title: "JSON Formatter & Validator · Byte-Kit",
    description:
      "Format, validate, beautify and minify JSON online. Get readable output and precise error locations for broken JSON — free, private, and entirely in your browser.",
    url: `${siteUrl}/tools/json-formatter`,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "JSON Formatter & Validator",
      },
    ],
  },
};

export default function JsonFormatterPage() {
  const content = toolContent["json-formatter"];
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "JSON Formatter & Validator",
          url: `${siteUrl}/tools/json-formatter`,
          description:
            "Format, validate, beautify and minify JSON online. Get readable output and precise error locations for broken JSON — free, private, and entirely in your browser.",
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
            { "@type": "ListItem", position: 2, name: "Formatter tools", item: `${siteUrl}/?category=Formatter` },
            { "@type": "ListItem", position: 3, name: "JSON Formatter & Validator", item: `${siteUrl}/tools/json-formatter` },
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
      <ToolShell title="JSON Formatter & Validator" description="Clean up, validate, beautify, or minify JSON without uploading it anywhere." category="Formatter" relatedTools={getRelatedTools("json-formatter")} usage={getTool("json-formatter")?.usage} content={content}>
        <JsonFormatter />
      </ToolShell>
    </>
  );
}
