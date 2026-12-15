import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/products/product-image";
import { PriceOnWhatsApp } from "@/components/shared/price-on-whatsapp";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { getCategoryName } from "@/lib/constants/categories";
import { cn } from "@/lib/utils";
import type { CartLineItem, Product } from "@/types";

/** Slanted, scoreboard-style tag used for the card's corner flags. */
function SportTag({ children, tone }: { children: React.ReactNode; tone: "gold" | "dark" | "warn" | "out" }) {
  return (
    <span
      className={cn(
        "inline-flex -skew-x-12 rounded-sm px-2 py-0.5 shadow-sm",
        tone === "gold" && "bg-brand text-brand-foreground",
        tone === "dark" && "bg-foreground text-brand",
        tone === "warn" && "bg-warning text-warning-foreground",
        tone === "out" && "bg-destructive text-white",
      )}
    >
      <span className="skew-x-12 font-display text-[11px] font-extrabold tracking-wider uppercase italic">
        {children}
      </span>
    </span>
  );
}

/**
 * The card's own link and the quick actions are siblings (not nested) — an
 * <a> inside another <a> is invalid HTML and would break the WhatsApp
 * button's own href, so the card wraps only the image/title, not the whole
 * tile.
 */
type ProductCardProps = {
  product: Product;
  /** Set on above-the-fold cards (first row of a grid) so their image is
   * preloaded (likely LCP) instead of lazy-loaded — see `ProductImage`. */
  preload?: boolean;
};

export function ProductCard({ product, preload = false }: ProductCardProps) {
  const href = `/shop/${product.slug}`;
  const outOfStock = product.stockStatus === "out-of-stock";
  // Products with sizes/handedness can't be ordered from the card: the
  // option has to be picked on the product page, otherwise the WhatsApp
  // message and cart line go out without it (and a later add from the
  // product page creates a duplicate line).
  const needsOption = (product.sizes?.length ?? 0) > 0;

  const lineItem: Omit<CartLineItem, "quantity"> = {
    productId: product.id,
    productSlug: product.slug,
    productName: product.name,
    sku: product.sku,
    unitPrice: product.salePrice ?? product.price,
    image: product.images[0] ?? "",
  };

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-product transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-product-hover">
      <Link
        href={href}
        className="relative block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <ProductImage
          images={product.images}
          name={product.name}
          category={product.category}
          className="aspect-[3/4] w-full transition-transform duration-500 group-hover:scale-[1.06]"
          preload={preload}
        />

        {/* Bottom scrim so the category label reads over any photo. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        <span className="absolute bottom-3 left-3 font-display text-xs font-extrabold tracking-widest text-white uppercase italic drop-shadow">
          {getCategoryName(product.category)}
        </span>

        <div className="absolute inset-x-3 top-3 flex flex-wrap items-start gap-1.5">
          {product.isNew && <SportTag tone="gold">New</SportTag>}
          {product.bestSeller && <SportTag tone="dark">Best Seller</SportTag>}
          {product.stockStatus === "low-stock" && <SportTag tone="warn">Low Stock</SportTag>}
          {outOfStock && <SportTag tone="out">Sold Out</SportTag>}
        </div>

        {/* Gold "speed bar" that sweeps in on hover. */}
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link
          href={href}
          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <h3 className="line-clamp-2 font-heading text-sm leading-snug font-bold text-foreground transition-colors group-hover:text-foreground sm:text-base">
            {product.name}
          </h3>
        </Link>
        {product.colorway && (
          <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{product.colorway}</p>
        )}

        <PriceOnWhatsApp className="mt-3 self-start" />

        <div className="mt-auto flex items-center gap-2 pt-4">
          {outOfStock ? (
            <WhatsAppButton variant="outline" label="Ask About Restock" className="h-11 w-full" />
          ) : needsOption ? (
            <Button asChild className="h-11 w-full font-semibold">
              <Link href={href}>
                Choose Option
                <ChevronRight data-icon="inline-end" />
              </Link>
            </Button>
          ) : (
            <>
              <WhatsAppButton
                label="Get Price"
                className="h-11 min-w-0 flex-1 font-semibold"
                items={[{ ...lineItem, quantity: 1 }]}
              />
              <AddToCartButton iconOnly label="Add to cart" item={lineItem} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
