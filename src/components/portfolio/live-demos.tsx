import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { ExternalLink, SectionHeading, buttonSecondary } from "@/components/portfolio/ui";
import { demoGallery, demoGroups, demos } from "@/data/demos";

export function LiveDemos() {
  return (
    <section id="demos" aria-labelledby="demos-title" className="container-page scroll-mt-4 pb-20 sm:pb-28">
      <SectionHeading id="demos-title" kicker="Personal projects" icon={Play} title={`${demos.length} live demos`}>
        <ExternalLink href={demoGallery} className={buttonSecondary}>Open demo gallery</ExternalLink>
      </SectionHeading>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {demoGroups.map(({ title, items }) => (
          <div key={title} className="border-rule bg-card rounded-[18px] border p-4 sm:p-5 lg:row-span-6 lg:grid lg:grid-rows-subgrid lg:gap-y-0">
            <h3 className="mb-4 text-xl font-semibold tracking-tight">{title}</h3>
            <ul className="divide-rule divide-y sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-6 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-y-0 [&>li:first-child>a]:pt-0 [&>li:last-child>a]:pb-0">
              {items.map((item, index) => (
                <li key={item.slug} id={item.slug} className="target:bg-accent scroll-mt-4 sm:max-lg:first:row-span-4 sm:max-lg:first:border-b-0">
                  <ExternalLink href={item.url} icon={false} className="group block rounded-lg py-3.5">
                    {index === 0 ? (
                      <Image
                        src={`/demos/${item.slug}.webp`}
                        alt=""
                        width={1440}
                        height={960}
                        sizes="(min-width: 1280px) 344px, (min-width: 1024px) 29vw, (min-width: 640px) 44vw, 92vw"
                        className="border-rule mb-4 aspect-3/2 w-full rounded-xl border"
                      />
                    ) : null}
                    <span className="flex items-center justify-between gap-3 font-semibold">
                      <span className="decoration-primary underline-offset-4 group-hover:underline">{item.name}</span>
                      <ArrowUpRight aria-hidden className="text-primary size-4 shrink-0" />
                    </span>
                    <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">{item.description}</span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
