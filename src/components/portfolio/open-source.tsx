import { ArrowUpRight, Code } from "lucide-react";
import { SectionHeading } from "@/components/portfolio/ui";
import { demos } from "@/data/open-source";

export function OpenSource() {
  return (
    <section id="open-source" aria-labelledby="demos-title" className="scroll-mt-24">
      <div className="container-page pb-20 sm:pb-28">
        <SectionHeading id="demos-title" icon={Code} kicker="Open source" title="Try the tools.">
          <p className="text-ink-soft max-w-[42ch] text-[0.95rem] leading-relaxed sm:text-right">
            I built these independent demos with public datasets and simulated workloads. Each runs in your browser without an account.
          </p>
        </SectionHeading>
        <ul className="divide-rule border-rule mt-10 divide-y border-y">
          {demos.map(({ name, copy, stack, action, demo, source }) => (
            <li key={name} className="grid gap-x-8 gap-y-3 py-7 lg:grid-cols-[1fr_2fr_12rem]">
              <div>
                <h3 className="text-[1.4rem] font-semibold tracking-tight">{name}</h3>
                <p className="text-muted-foreground mt-1.5 font-mono text-xs leading-relaxed">{stack}</p>
              </div>
              <p className="text-ink-soft max-w-[64ch] leading-relaxed">{copy}</p>
              <div className="flex flex-wrap items-center gap-x-6 text-sm font-medium lg:flex-col lg:items-end">
                <a href={demo} className="text-primary inline-flex min-h-11 items-center gap-1 hover:underline">
                  {action}<ArrowUpRight aria-hidden className="size-4" />
                </a>
                <a href={source} className="inline-flex min-h-11 items-center hover:underline">
                  GitHub<span className="sr-only"> source for {name}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
