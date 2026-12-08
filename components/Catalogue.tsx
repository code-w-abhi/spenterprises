import Link from "next/link";
import { listPublishedCategoriesWithStartingPrice } from "@/lib/queries/categories";
import { formatINR } from "@/lib/utils";
import { ArrowRightIcon } from "./Icons";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";

export default async function Catalogue() {
  let categories: Awaited<
    ReturnType<typeof listPublishedCategoriesWithStartingPrice>
  > = [];

  try {
    categories = await listPublishedCategoriesWithStartingPrice();
  } catch (error) {
    console.error("Failed to load categories", error);
  }

  return (
    <section
      id="catalogue"
      className="relative scroll-mt-8 px-4 pb-16 pt-4 sm:px-8 sm:pb-20 sm:pt-6 lg:px-12 lg:pb-28 lg:pt-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-center gap-3 text-center sm:mb-10">
          <Reveal>
            <p className="mb-2 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-brown-muted sm:text-xs">
              Product Range
            </p>
            <h2 className="font-serif text-2xl font-medium tracking-tight text-brown sm:text-4xl md:text-5xl">
              Product Categories
            </h2>
          </Reveal>
        </div>

        {categories.length === 0 ? (
          <p className="py-12 text-center font-sans text-sm text-brown-muted">
            Categories will appear here once published in the admin CRM.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6">
            {categories.map((category, index) => {
              const starting = formatINR(category.starting_price);

              return (
                <Reveal
                  key={category.id}
                  as="article"
                  delay={Math.min(index * 80, 280)}
                  className="group flex min-w-0 flex-col overflow-hidden"
                >
                  <Link
                    href={`/catalogue?category=${category.slug}`}
                    className="relative aspect-[4/3] overflow-hidden bg-brown/5"
                  >
                    <SafeImage
                      src={category.image_url}
                      alt={category.image_alt || category.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col bg-[#ead7d1] px-4 py-4 sm:px-5 sm:py-5">
                    <h3 className="mb-2 font-serif text-xl font-medium text-brown sm:text-2xl">
                      {category.title}
                    </h3>
                    <p className="mb-3 font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-gold sm:text-[13px]">
                      {starting ? `From ${starting}` : "Inquire for pricing"}
                    </p>
                    <p className="mb-4 flex-1 font-sans text-[12px] leading-relaxed text-brown-muted sm:text-[13px]">
                      {category.features}
                    </p>
                    <Link
                      href={`/catalogue?category=${category.slug}`}
                      className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-opacity hover:opacity-70 sm:text-xs"
                    >
                      Explore
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
