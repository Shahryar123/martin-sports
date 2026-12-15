"use client";

import { motion } from "framer-motion";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { buildWhatsAppOrderLink } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/lib/constants/site";
import { cn } from "@/lib/utils";
import type { CartLineItem } from "@/types";

type WhatsAppButtonProps = {
  /** "fab" = fixed floating round button (site-wide contact). "icon" = a
   * compact, non-fixed icon-only button (product cards). Any other variant
   * renders an inline shadcn Button styled as a WhatsApp CTA. */
  variant?: "fab" | "icon" | "default" | "outline" | "secondary";
  size?: "default" | "sm" | "lg";
  label?: string;
  /** Order context — when given, the message lists these item(s) instead
   * of the generic contact greeting. */
  items?: CartLineItem[];
  orderReference?: string;
  className?: string;
};

const GENERIC_MESSAGE =
  "Hello Martin Sports, I have a question about your products.";

function buildHref(items?: CartLineItem[], orderReference?: string) {
  if (items?.length) {
    return buildWhatsAppOrderLink({ items, orderReference });
  }
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(GENERIC_MESSAGE)}`;
}

/**
 * Single reusable WhatsApp CTA used everywhere the site links out to
 * WhatsApp: the floating contact button, the header CTA, per-product
 * ordering, and the contact page. Keeping one component means the wa.me
 * link format and message copy only need to be right in one place.
 */
export function WhatsAppButton({
  variant = "default",
  size = "default",
  label = "Order via WhatsApp",
  items,
  orderReference,
  className,
}: WhatsAppButtonProps) {
  const href = buildHref(items, orderReference);

  if (variant === "icon") {
    return (
      <Button
        asChild
        variant="outline"
        size="icon"
        className={cn("size-11", className)}
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          onClick={(e) => e.stopPropagation()}
        >
          <WhatsappIcon className="size-4" />
        </a>
      </Button>
    );
  }

  if (variant === "fab") {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Martin Sports on WhatsApp"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className={cn(
          // On phones, lift the FAB above any sticky bottom CTA bar (marked
          // `data-sticky-cta`, e.g. the product page's buy bar) so it doesn't
          // cover — and steal taps from — that bar's own WhatsApp button.
          "max-sm:[body:has([data-sticky-cta])_&]:bottom-[calc(6rem+env(safe-area-inset-bottom))]",
          // CSS pop-in (not a JS `initial` opacity) so it's visible before hydration.
          "animate-in fade-in zoom-in-60 slide-in-from-bottom-5 delay-400 fill-mode-backwards",
          "fixed right-6 bottom-6 z-50 flex size-14 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lg shadow-black/30",
          className,
        )}
      >
        <WhatsappIcon className="size-6" strokeWidth={2} />
      </motion.a>
    );
  }

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <WhatsappIcon className="size-4" />
        {label}
      </a>
    </Button>
  );
}
