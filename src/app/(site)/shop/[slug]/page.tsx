import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  BadgeCheck,
  Banknote,
  CircleCheck,
  Droplets,
  Feather,
  Grip,
  Layers,
  PackageCheck,
  Shield,
  Target,
  Truck,
  Users,
  Wind,
  Zap,
} from "lucide-react";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductBuyBox } from "@/components/products/product-buy-box";
import { ProductCard } from "@/components/products/product-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { productRepository } from "@/lib/repositories/product-repository";
import { getCategoryName } from "@/lib/constants/categories";
import { SITE_CONFIG } from "@/lib/constants/site";
import { buildMetadata } from "@/lib/seo";
import { toJsonLd } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import type { ProductHighlight } from "@/types";

type Props = {
  params: Promise<{ slug: string }>;
};

const HIGHLIGHT_ICONS: Record<ProductHighlight["icon"], LucideIcon> = {
  shield: Shield,
  zap: Zap,
  wind: Wind,
  target: Target,
  feather: Feather,
  award: Award,
  grip: Grip,
  layers: Layers,
};

const TRUST_POINTS = [
  { icon: Banknote, title: "Cash on Delivery", text: "Pay when it arrives" },
  { icon: Truck, title: "Nationwide Delivery", text: "Across all of Pakistan" },
  { icon: BadgeCheck, title: "Genuine Martin Gear", text: "Direct from the maker" },
] as const;

/**
 * Known slugs are prerendered at build time; any other slug (e.g. a product
 * an admin created after the build) is rendered on demand and cached, so it
 * doesn't 404 until the next deploy. Admin product actions revalidate this
 * route (`revalidatePath("/(site)/shop/[slug]", "page")`) so new, edited,
 * unpublished and deleted products are reflected on the next request.
 *
 * An unknown slug still gets a real HTTP 404 (not a 200 with not-found UI)
 * because no `loading.tsx` wraps this segment: the shop listing's skeleton
 * lives in the `shop/(list)` route group, so nothing streams before
 * `notFound()` is thrown. Don't add a `loading.tsx` above this page without
 * revisiting that.
 */
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await productRepository.getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await productRepository.getBySlug(slug);
  if (!product) return buildMetadata({ title: "Product Not Found", noIndex: true });

  return buildMetadata({
    title: product.seo?.title ?? product.name,
    description: product.seo?.description ?? product.shortDescription,
    path: `/shop/${product.slug}`,
    image: product.images[0],
    imageAlt: product.name,
  });
}

/** Sporty section label: a short gold slash + condensed italic caps. */
function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "flex items-center gap-3 font-display text-2xl font-extrabold tracking-wide text-foreground uppercase italic sm:text-3xl",
        className,
      )}
    >
      <span aria-hidden className="h-6 w-1.5 -skew-x-12 rounded-sm bg-brand" />
      {children}
    </h2>
  );
}

function BulletList({ items, icon: Icon = CircleCheck }: { items: string[]; icon?: LucideIcon }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground-secondary">
          <Icon className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={2.25} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await productRepository.getBySlug(slug);

  if (!product) notFound();

  const related = await productRepository.getRelated(product, 4);
  const categoryName = getCategoryName(product.category);
  const canonicalUrl = `${SITE_CONFIG.url}/shop/${product.slug}`;
  const paragraphs = product.description.split(/\n{2,}/).filter(Boolean);

  // No `offers` block: prices are intentionally not published ("Price on
  // WhatsApp"), and an Offer without a real price is invalid structured data.
  const productStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    sku: product.sku,
    image: product.images.map((src) => (src.startsWith("/") ? `${SITE_CONFIG.url}${src}` : src)),
    category: categoryName,
    brand: { "@type": "Brand", name: product.brand },
    ...(product.colorway ? { color: product.colorway } : {}),
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Shop", item: `${SITE_CONFIG.url}/shop` },
      {
        "@type": "ListItem",
        position: 2,
        name: categoryName,
        item: `${SITE_CONFIG.url}/shop?category=${product.category}`,
      },
      { "@type": "ListItem", position: 3, name: product.name, item: canonicalUrl },
    ],
  };

  const hasSideDetails =
    product.specifications.length > 0 ||
    !!product.idealFor?.length ||
    !!product.inTheBox?.length ||
    !!product.careTips?.length;

  return (
    <div className="pb-28 sm:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(productStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbStructuredData) }}
      />

      {/* ── Hero: gallery + buy box ── */}
      <Container className="pt-8 sm:pt-12">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            { label: categoryName, href: `/shop?category=${product.category}` },
            { label: product.name },
          ]}
        />

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-14 xl:grid-cols-[minmax(0,520px)_1fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <ProductGallery images={product.images} name={product.name} category={product.category} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex -skew-x-12 rounded-sm bg-foreground px-2.5 py-1">
                <span className="skew-x-12 font-display text-xs font-extrabold tracking-widest text-brand uppercase italic">
                  {categoryName}
                </span>
              </span>
              {product.isNew && (
                <span className="inline-flex -skew-x-12 rounded-sm bg-brand px-2.5 py-1">
                  <span className="skew-x-12 font-display text-xs font-extrabold tracking-widest text-brand-foreground uppercase italic">
                    New Arrival
                  </span>
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-4xl leading-[0.95] font-extrabold text-foreground uppercase italic sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              {product.colorway && (
                <>
                  <span className="font-medium text-foreground-secondary">{product.colorway}</span>
                  <span className="mx-2">·</span>
                </>
              )}
              SKU: {product.sku}
            </p>

            <p className="mt-5 text-lg leading-relaxed text-foreground-secondary">
              {product.shortDescription}
            </p>

            <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-product sm:p-6">
              <ProductBuyBox product={product} />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {TRUST_POINTS.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex flex-col items-center rounded-lg border border-border bg-card px-2 py-3 text-center"
                >
                  <Icon className="size-5 text-brand" strokeWidth={2} />
                  <p className="mt-1.5 text-xs leading-tight font-bold text-foreground sm:text-sm">{title}</p>
                  <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">{text}</p>
                </div>
              ))}
            </div>

            {product.features.length > 0 && (
              <div className="mt-8">
                <SectionLabel className="text-xl sm:text-2xl">Key Features</SectionLabel>
                <div className="mt-4">
                  <BulletList items={product.features} />
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* ── Highlights band ── */}
      {product.highlights && product.highlights.length > 0 && (
        <section className="theme-forest relative mt-16 overflow-hidden bg-background py-14 text-foreground sm:mt-20 sm:py-16">
          {/* Diagonal stadium-stripe texture */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-55deg, currentColor 0 2px, transparent 2px 28px)",
            }}
          />
          <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-brand" />
          <Container className="relative">
            <p className="font-display text-sm font-extrabold tracking-[0.25em] text-brand uppercase italic">
              Built for the middle
            </p>
            <h2 className="mt-2 font-display text-3xl leading-none font-extrabold uppercase italic sm:text-4xl">
              Why players pick it
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
              {product.highlights.map((h) => {
                const Icon = HIGHLIGHT_ICONS[h.icon] ?? Shield;
                return (
                  <div
                    key={h.title}
                    className="group relative overflow-hidden rounded-xl border border-border bg-surface-1 p-6 transition-colors hover:border-brand/60"
                  >
                    <span className="flex size-12 -skew-x-12 items-center justify-center rounded-md bg-brand text-brand-foreground">
                      <Icon className="size-6 skew-x-12" strokeWidth={2.25} />
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-extrabold uppercase italic">{h.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">{h.description}</p>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* ── Details ── */}
      <Container className="mt-16 sm:mt-20">
        <div className={cn("grid grid-cols-1 gap-12", hasSideDetails && "lg:grid-cols-[1.15fr_1fr] lg:gap-16")}>
          <div className="space-y-12">
            <div>
              <SectionLabel>The Details</SectionLabel>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-foreground-secondary sm:text-base">
                {paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>

            {product.idealFor && product.idealFor.length > 0 && (
              <div>
                <SectionLabel>Ideal For</SectionLabel>
                <div className="mt-5">
                  <BulletList items={product.idealFor} icon={Users} />
                </div>
              </div>
            )}

            {product.careTips && product.careTips.length > 0 && (
              <div>
                <SectionLabel>Care Tips</SectionLabel>
                <div className="mt-5">
                  <BulletList items={product.careTips} icon={Droplets} />
                </div>
              </div>
            )}
          </div>

          {hasSideDetails && (
            <div className="space-y-8 lg:sticky lg:top-24 lg:self-start">
              {product.specifications.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-border bg-card shadow-product">
                  <div className="theme-forest flex items-center justify-between bg-background px-5 py-4 text-foreground">
                    <h2 className="font-display text-xl font-extrabold tracking-wide uppercase italic">
                      Specifications
                    </h2>
                    <span aria-hidden className="h-1 w-10 -skew-x-12 bg-brand" />
                  </div>
                  <dl>
                    {product.specifications.map((spec, i) => (
                      <div
                        key={spec.label}
                        className={cn(
                          "grid grid-cols-[40%_1fr] gap-4 px-5 py-3 text-sm",
                          i % 2 === 1 && "bg-surface-2/50",
                        )}
                      >
                        <dt className="font-semibold text-foreground">{spec.label}</dt>
                        <dd className="text-foreground-secondary">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {product.inTheBox && product.inTheBox.length > 0 && (
                <div className="rounded-xl border border-border bg-card p-5">
                  <h2 className="flex items-center gap-2 font-display text-xl font-extrabold tracking-wide text-foreground uppercase italic">
                    <PackageCheck className="size-5 text-brand" strokeWidth={2.25} />
                    In the Box
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {product.inTheBox.map((item) => (
                      <li key={item} className="text-sm text-foreground-secondary">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </Container>

      {/* ── Related ── */}
      {related.length > 0 && (
        <Container className="mt-16 border-t border-border pt-12 pb-16 sm:mt-20 sm:pt-16 sm:pb-20">
          <SectionLabel className="mb-8 text-3xl sm:text-4xl">Complete Your Kit</SectionLabel>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </Container>
      )}
    </div>
  );
}
