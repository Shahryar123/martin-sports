"use client";

import { useState } from "react";
import { MessageCircleQuestionMark } from "lucide-react";
import { PriceOnWhatsApp } from "@/components/shared/price-on-whatsapp";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { QuantityStepper } from "@/components/shared/quantity-stepper";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Product, StockStatus } from "@/types";

const STOCK_COPY: Record<StockStatus, { label: string; variant: "success" | "warning" | "destructive" }> = {
  "in-stock": { label: "In Stock", variant: "success" },
  "low-stock": { label: "Low Stock", variant: "warning" },
  "out-of-stock": { label: "Out of Stock", variant: "destructive" },
};

export function ProductBuyBox({ product }: { product: Product }) {
  const [selectedSizeId, setSelectedSizeId] = useState(
    () => product.sizes?.find((s) => s.inStock)?.id ?? product.sizes?.[0]?.id,
  );
  const [quantity, setQuantity] = useState(1);
  const selectedSize = product.sizes?.find((s) => s.id === selectedSizeId);

  const canOrder = selectedSize ? selectedSize.inStock : product.stockStatus !== "out-of-stock";
  const stock = STOCK_COPY[product.stockStatus];
  const maxQuantity =
    product.stockStatus === "low-stock" && typeof product.quantity === "number"
      ? Math.max(1, product.quantity)
      : 99;

  const lineItem = {
    productId: product.id,
    productSlug: product.slug,
    productName: product.name,
    sku: selectedSize?.sku ?? product.sku,
    variantId: selectedSize?.id,
    variantLabel: selectedSize?.label,
    // Internal only — never rendered on the storefront or sent in the
    // WhatsApp message (see lib/whatsapp.ts).
    unitPrice: (product.salePrice ?? product.price) + (selectedSize?.priceDelta ?? 0),
    maxQuantity,
    image: product.images[0] ?? "",
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <PriceOnWhatsApp size="lg" />
        <Badge variant={stock.variant}>{stock.label}</Badge>
      </div>
      <p className="mt-2.5 flex items-start gap-2 text-sm text-foreground-secondary">
        <MessageCircleQuestionMark className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={2} />
        Message us for today&apos;s best price — we usually reply within minutes.
      </p>

      {product.stockStatus === "low-stock" && typeof product.quantity === "number" && product.quantity > 0 && (
        <p className="mt-1.5 text-sm font-medium text-warning-ink">
          Only {product.quantity} left in stock
        </p>
      )}

      {product.sizes && product.sizes.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 font-display text-sm font-extrabold tracking-wider text-foreground uppercase italic">
            Choose Option
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size.id}
                type="button"
                disabled={!size.inStock}
                onClick={() => setSelectedSizeId(size.id)}
                aria-pressed={size.id === selectedSizeId}
                className={cn(
                  "rounded-md border-2 px-4 py-2 text-sm font-semibold transition-all",
                  size.id === selectedSizeId
                    ? "border-brand bg-foreground text-brand shadow-sm"
                    : "border-border text-foreground-secondary hover:border-brand/60",
                  !size.inStock && "cursor-not-allowed border-border/60 text-muted-foreground line-through opacity-50",
                )}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {canOrder && (
        <div className="mt-5">
          <p className="mb-2 font-display text-sm font-extrabold tracking-wider text-foreground uppercase italic">
            Quantity
          </p>
          <QuantityStepper quantity={quantity} onChange={setQuantity} max={maxQuantity} />
        </div>
      )}

      {/* Inline actions — hidden on small screens in favor of the sticky
          mobile bar below, so the same choice isn't offered twice. */}
      <div className="mt-6 hidden gap-3 sm:flex">
        {canOrder ? (
          <>
            <WhatsAppButton
              label="Get Price on WhatsApp"
              size="lg"
              className="h-12 flex-1 text-base font-bold"
              items={[{ ...lineItem, quantity }]}
            />
            <AddToCartButton item={lineItem} quantity={quantity} size="lg" className="h-12" />
          </>
        ) : (
          <WhatsAppButton label="Ask About Restock" variant="outline" size="lg" />
        )}
      </div>

      <p className="mt-3 hidden text-xs text-muted-foreground sm:block">
        Cash on Delivery · Nationwide delivery across Pakistan. Opening
        WhatsApp only prepares your message — nothing is ordered until you
        send it and we confirm.
      </p>

      {/* Sticky mobile CTA bar — always reachable while scrolling the long
          description/specs sections below, without permanently covering
          content (the page reserves bottom padding for it on small
          screens; see product detail page). */}
      <div data-sticky-cta className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface-0/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur supports-[backdrop-filter]:bg-surface-0/90 sm:hidden">
        {canOrder ? (
          <div className="flex items-center gap-2">
            <AddToCartButton iconOnly label="Add to cart" item={lineItem} quantity={quantity} />
            <WhatsAppButton
              label="Get Price on WhatsApp"
              size="lg"
              className="h-11 flex-1 font-bold"
              items={[{ ...lineItem, quantity }]}
            />
          </div>
        ) : (
          <WhatsAppButton label="Ask About Restock" variant="outline" size="lg" className="w-full" />
        )}
      </div>
    </div>
  );
}
