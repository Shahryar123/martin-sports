import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { EmptyState } from "@/components/shared/empty-state";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { ShopFilters } from "@/components/shop/shop-filters";
import { ShopToolbar } from "@/components/shop/shop-toolbar";
import { ProductGrid } from "@/components/shop/product-grid";
import { productRepository } from "@/lib/repositories/product-repository";
import { getCategoryName } from "@/lib/constants/categories";
import {
  buildListParams,
  getGroupLabel,
  getSelectedCategories,
  normalizeSearchParams,
  SHOP_PARAM,
  type RawShopSearchParams,
} from "@/lib/shop/params";
import { buildMetadata } from "@/lib/seo";

const PAGE_SIZE = 12;

type Props = {
  searchParams: Promise<RawShopSearchParams>;
};

/**
 * Shop is one route serving many facets (category, search, price, stock,
 * sort, page) via query params. To avoid duplicate-content across the
 * combinatorial filter permutations while still giving genuinely distinct
 * content (a single category) its own indexable, canonical URL:
 * - a search query is `noindex` (thin/volatile results page, standard
 *   practice — not something worth ranking on its own),
 * - exactly one selected category gets a category-specific title/
 *   description and canonicals to its own clean `/shop?category=<slug>`,
 * - everything else (no filters, or a multi-filter/sort/price combination)
 *   canonicalizes back to the plain `/shop` listing.
 */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const rawParams = normalizeSearchParams(await searchParams);
  const selectedCategories = getSelectedCategories(rawParams);
  const singleCategory = selectedCategories.length === 1 ? selectedCategories[0] : null;

  if (rawParams.search) {
    return buildMetadata({
      title: `Search Results for "${rawParams.search}"`,
      description: `Products matching "${rawParams.search}" at Martin Sports.`,
      path: "/shop",
      noIndex: true,
    });
  }

  if (singleCategory) {
    const categoryName = getGroupLabel(rawParams) ?? getCategoryName(singleCategory);
    return buildMetadata({
      title: categoryName,
      description: `Shop ${categoryName} at Martin Sports — nationwide delivery across Pakistan with Cash on Delivery.`,
      path: `/shop?category=${singleCategory}`,
    });
  }

  return buildMetadata({
    title: "Shop All Gear",
    description:
      "Browse the full Martin Sports catalog — cricket bats, balls, protective gear, footwear and accessories, with nationwide Cash on Delivery.",
    path: "/shop",
  });
}

export default async function ShopPage({ searchParams }: Props) {
  const rawParams = normalizeSearchParams(await searchParams);
  const filters = buildListParams(rawParams);

  const [{ items, total }, catalog] = await Promise.all([
    productRepository.list({ ...filters, page: 1, pageSize: PAGE_SIZE }),
    // The whole published catalog (small) — only used for per-category
    // counts in the filter sidebar.
    productRepository.list({ pageSize: 1000 }),
  ]);

  const categoryCounts = catalog.items.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
  }, {});

  const selectedCategories = getSelectedCategories(rawParams);
  const heading =
    getGroupLabel(rawParams) ??
    (selectedCategories.length === 1 ? getCategoryName(selectedCategories[0]) : "Shop All Gear");

  // A pure category browse (no search/other filters) that comes back empty
  // means "we don't stock this yet", not "your filters are too narrow".
  const browseOnlyKeys = new Set<string>([
    SHOP_PARAM.category,
    SHOP_PARAM.categories,
    SHOP_PARAM.label,
    SHOP_PARAM.sort,
  ]);
  // Only real shop filters count: tracking params (utm_*, fbclid, gclid…)
  // on a shared category link mustn't turn "Coming Soon" into "No products".
  const filterKeys = new Set<string>(Object.values(SHOP_PARAM));
  const otherFilterKeys = Object.keys(rawParams).filter(
    (k) => rawParams[k] && filterKeys.has(k) && !browseOnlyKeys.has(k),
  );
  const isComingSoon = items.length === 0 && selectedCategories.length > 0 && otherFilterKeys.length === 0;

  const filterKey = new URLSearchParams(
    Object.entries(rawParams).filter((entry): entry is [string, string] => !!entry[1]),
  ).toString();

  return (
    <>
      {/* Sporty header band */}
      <section className="theme-forest relative overflow-hidden bg-background text-foreground">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "repeating-linear-gradient(-55deg, currentColor 0 2px, transparent 2px 28px)",
          }}
        />
        <div aria-hidden className="absolute -right-16 bottom-0 h-full w-1/3 -skew-x-12 bg-brand/10" />
        <Container className="relative py-12 sm:py-16">
          <p className="font-display text-sm font-extrabold tracking-[0.25em] text-brand uppercase italic">
            Martin Sports Gear
          </p>
          <h1 className="mt-2 font-display text-5xl leading-[0.9] font-extrabold uppercase italic sm:text-6xl">
            {heading}
          </h1>
          <p className="mt-4 flex max-w-xl items-center gap-2 text-sm text-foreground-secondary sm:text-base">
            <WhatsappIcon className="size-4 shrink-0 text-brand" />
            Prices are shared on WhatsApp — message us for today&apos;s best price.
          </p>
        </Container>
        <div aria-hidden className="h-1 bg-brand" />
      </section>

      <Container className="py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <ShopFilters categoryCounts={categoryCounts} />
          </aside>

          <div>
            <ShopToolbar total={total} categoryCounts={categoryCounts} />

            {isComingSoon ? (
              <EmptyState
                title="Coming Soon"
                description={`We're adding ${heading.toLowerCase()} to the online store soon. Message us on WhatsApp — we may already have it in stock.`}
                action={
                  <div className="flex flex-wrap justify-center gap-3">
                    <WhatsAppButton label="Ask on WhatsApp" />
                    <Button asChild variant="outline">
                      <Link href="/shop">Browse All Gear</Link>
                    </Button>
                  </div>
                }
              />
            ) : items.length === 0 ? (
              <EmptyState
                title="No products found"
                description="Try a different search term, or clear your filters to see everything we carry."
                action={
                  <Button asChild variant="outline">
                    <Link href="/shop">Clear Filters</Link>
                  </Button>
                }
              />
            ) : (
              <ProductGrid
                key={filterKey}
                initialItems={items}
                initialTotal={total}
                pageSize={PAGE_SIZE}
                filters={filters}
              />
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
