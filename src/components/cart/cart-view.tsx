"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingCart, Banknote, Truck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { CartLineItemRow } from "@/components/cart/cart-line-item";
import { useCartStore } from "@/store/cart-store";
import { useMounted } from "@/hooks/use-mounted";
import { generateOrderReference } from "@/lib/whatsapp";
import { checkCartLines } from "@/lib/actions/cart";
import type { CartLineItem } from "@/types";

export function CartView() {
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const mounted = useMounted();
  const [orderReference] = useState(() => generateOrderReference());

  // Once per visit, re-check the saved cart against the live catalog so
  // removed, unpublished or sold-out items aren't sent in the WhatsApp
  // enquiry, and renamed products show their current name/image.
  useEffect(() => {
    if (!mounted) return;
    const lines = useCartStore
      .getState()
      .items.map(({ productId, variantId }) => ({ productId, variantId }));
    if (lines.length === 0) return;

    let cancelled = false;
    checkCartLines(lines)
      .then((statuses) => {
        if (cancelled || statuses.length === 0) return;
        const removed = useCartStore.getState().syncWithCatalog(statuses);
        if (removed.length > 0) {
          toast("Some items are no longer available", {
            description: `Removed from your cart: ${removed.join(", ")}`,
          });
        }
      })
      .catch(() => {
        // Offline/server error: keep the cart as-is rather than wiping it.
      });
    return () => {
      cancelled = true;
    };
  }, [mounted]);

  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  function handleClear() {
    const previousItems: CartLineItem[] = items;
    clear();
    toast("Cart cleared", {
      action: {
        label: "Undo",
        onClick: () => {
          previousItems.forEach((item) => useCartStore.getState().addItem(item));
        },
      },
    });
  }

  if (!mounted) {
    return <div className="h-64" aria-hidden />;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingCart}
        title="Your cart is empty"
        description="Browse the shop and add products you'd like to order via WhatsApp."
        action={
          <Button asChild size="lg">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <p className="text-sm text-muted-foreground">
            {itemCount} item{itemCount === 1 ? "" : "s"} in cart
          </p>
          <Button variant="ghost" size="sm" onClick={handleClear}>
            Clear Cart
          </Button>
        </div>
        <div>
          {items.map((item) => (
            <CartLineItemRow key={`${item.productId}-${item.variantId ?? "base"}`} item={item} />
          ))}
        </div>
      </div>

      <div className="h-fit rounded-lg border border-border bg-card p-5 lg:sticky lg:top-24">
        <h2 className="font-display text-2xl font-extrabold text-foreground uppercase italic">
          Get Your Quote
        </h2>

        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Items</span>
          <span className="font-semibold text-foreground">{itemCount}</span>
        </div>
        <p className="mt-2 text-sm text-foreground-secondary">
          Send your list on WhatsApp and we&apos;ll reply with prices, availability and delivery
          details.
        </p>

        <div className="mt-4 space-y-2 border-t border-border pt-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Banknote className="size-4 shrink-0 text-brand" strokeWidth={1.75} />
            Cash on Delivery Available Across Pakistan
          </p>
          <p className="flex items-center gap-2 text-sm text-foreground-secondary">
            <Truck className="size-4 shrink-0 text-brand" strokeWidth={1.75} />
            Nationwide delivery
          </p>
        </div>

        <div className="mt-5">
          <WhatsAppButton
            label="Get Prices on WhatsApp"
            size="lg"
            className="h-12 w-full font-bold"
            items={items}
            orderReference={orderReference}
          />
          <p className="mt-2 text-xs text-muted-foreground">
            Reference <span className="font-medium text-foreground">{orderReference}</span> is
            included in your message. Opening WhatsApp only prepares your message — nothing is
            ordered until you send it and we confirm.
          </p>
        </div>

        <Button asChild variant="ghost" size="sm" className="mt-3 w-full">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
}
