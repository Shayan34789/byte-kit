import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { ToolFaq } from "./tool-faq";
import type { ToolDefinition } from "@/lib/tools.config";
import type { ToolContent } from "@/lib/tool-content";

export function ToolShell({
  title,
  description,
  category,
  relatedTools,
  usage,
  content,
  children,
}: {
  title: string;
  description: string;
  category: string;
  relatedTools?: ToolDefinition[];
  usage?: string[];
  content?: ToolContent;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-[100dvh] bg-[#090a0b] font-sans text-[#f4f4f5]">
      <header className="sticky top-0 z-40 border-b border-zinc-800/70 bg-[#090a0b]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="text-[15px] font-semibold tracking-tight text-zinc-100">
              Byte-Kit
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-800/60 hover:text-zinc-100"
            >
              <ArrowLeft size={15} />
              <span>All tools</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[13px] text-zinc-500">
          <Link href="/" className="transition-colors hover:text-zinc-200">Tools</Link>
          <span className="text-zinc-700">/</span>
          <span className="text-zinc-300">{category}</span>
        </nav>

        <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
          {description}
        </p>

        <div className="mt-8 rounded-xl border border-zinc-800/80 bg-[#101012] p-4 sm:p-6">
          {children}
        </div>

        {content && content.details.length > 0 && (
          <section className="mt-12" aria-labelledby="about-tool-heading">
            <h2 id="about-tool-heading" className="text-lg font-semibold tracking-tight text-zinc-100">
              About this tool
            </h2>
            <div className="mt-4 max-w-2xl space-y-4">
              {content.details.map((paragraph, index) => (
                <p key={index} className="text-[15px] leading-relaxed text-zinc-400">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        )}

        {content && content.example && (
          <section className="mt-12" aria-labelledby="example-heading">
            <h2 id="example-heading" className="text-lg font-semibold tracking-tight text-zinc-100">
              Example
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
              {content.example.intro}
            </p>
            <div className="mt-5 space-y-5">
              <div>
                <p className="text-[13px] font-medium text-zinc-500">{content.example.inputLabel}</p>
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-zinc-800/80 bg-[#101012] p-4 font-mono text-[13px] leading-relaxed text-zinc-300">
                  {content.example.input}
                </pre>
              </div>
              <div>
                <p className="text-[13px] font-medium text-zinc-500">{content.example.outputLabel}</p>
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-zinc-800/80 bg-[#101012] p-4 font-mono text-[13px] leading-relaxed text-zinc-300">
                  {content.example.output}
                </pre>
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
              {content.example.note}
            </p>
          </section>
        )}

        {usage && usage.length > 0 && (
          <section className="mt-12" aria-labelledby="how-to-use-heading">
            <h2 id="how-to-use-heading" className="text-lg font-semibold tracking-tight text-zinc-100">
              How to use
            </h2>
            <ol className="mt-4 space-y-3">
              {usage.map((step, index) => (
                <li key={index} className="flex gap-3.5 text-[15px] text-zinc-400">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-xs font-medium text-zinc-400">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {content && content.faqs.length > 0 && <ToolFaq faqs={content.faqs} />}

        {relatedTools && relatedTools.length > 0 && (
          <section className="mt-12" aria-labelledby="related-tools-heading">
            <div className="mb-4 flex items-end justify-between">
              <h2 id="related-tools-heading" className="text-lg font-semibold tracking-tight text-zinc-100">
                Related tools
              </h2>
              <Link href="/" className="text-sm text-zinc-500 transition-colors hover:text-zinc-200">
                View all
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {relatedTools.map((relatedTool) => (
                <Link
                  key={relatedTool.slug}
                  href={`/tools/${relatedTool.slug}`}
                  className="group rounded-xl border border-zinc-800/80 bg-[#101012] p-4 transition-colors hover:border-zinc-600"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-zinc-200">{relatedTool.title}</span>
                    <ArrowUpRight size={15} className="shrink-0 text-zinc-700 transition-all group-hover:translate-x-0.5 group-hover:text-zinc-400" />
                  </div>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-zinc-500">
                    {relatedTool.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <footer className="mt-14 flex flex-col gap-3 border-t border-zinc-800/70 pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Runs entirely in your browser.</span>
          <div className="flex items-center gap-5">
            <Link href="/about" className="transition-colors hover:text-zinc-200">
              About
            </Link>
            <Link href="/contact" className="transition-colors hover:text-zinc-200">
              Contact
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-zinc-200">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-zinc-200">
              Terms
            </Link>
            <Link href="/cookie-policy" className="transition-colors hover:text-zinc-200">
              Cookies
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
