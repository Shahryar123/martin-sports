import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { cn } from "@/lib/utils";

type PriceOnWhatsAppProps = {
  size?: "sm" | "lg";
  className?: string;
};

/**
 * The storefront never shows prices — every product is quoted personally on
 * WhatsApp. This replaces the old price display with a slanted,
 * scoreboard-style tag (forest green + gold) so the "ask for price" message
 * reads as a deliberate part of the design, not a missing value.
 */
export function PriceOnWhatsApp({ size = "sm", className }: PriceOnWhatsAppProps) {
  return (
    <span
      className={cn(
        "inline-flex -skew-x-12 items-center bg-foreground text-brand shadow-sm",
        size === "sm" ? "rounded-sm px-2.5 py-1" : "rounded-md px-4 py-2",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex skew-x-12 items-center font-display font-extrabold tracking-wide uppercase italic",
          size === "sm" ? "gap-1.5 text-[11px]" : "gap-2 text-base",
        )}
      >
        <WhatsappIcon className={size === "sm" ? "size-3" : "size-4"} />
        Price on WhatsApp
      </span>
    </span>
  );
}
