"use server";

import { z } from "zod";
import { productRepository } from "@/lib/repositories/product-repository";

const cartLinesSchema = z
  .array(
    z.object({
      productId: z.string().min(1).max(100),
      variantId: z.string().min(1).max(100).optional(),
    }),
  )
  .max(100);

/** Current public details for one cart line, or `null` if the product (or
 * the chosen size/hand) no longer exists or is unpublished. Deliberately
 * excludes prices and stock counts. */
export type CartLineStatus = {
  productId: string;
  variantId?: string;
  current: {
    productSlug: string;
    productName: string;
    sku: string;
    variantLabel?: string;
    image: string;
    available: boolean;
  } | null;
};

/** Re-checks a saved cart against the live catalog, so the cart page can
 * drop removed products and refresh renamed ones before the order is sent
 * on WhatsApp. Public (the cart isn't behind a login): input is validated
 * and only published products are ever returned. */
export async function checkCartLines(input: unknown): Promise<CartLineStatus[]> {
  const parsed = cartLinesSchema.safeParse(input);
  if (!parsed.success) return [];

  return Promise.all(
    parsed.data.map(async ({ productId, variantId }): Promise<CartLineStatus> => {
      const product = await productRepository.getById(productId);
      if (!product) return { productId, variantId, current: null };

      const hasOptions = (product.sizes?.length ?? 0) > 0;
      const size = variantId ? product.sizes?.find((s) => s.id === variantId) : undefined;
      // The line's option was removed, or the product gained options the
      // line never chose — either way the customer must re-pick it.
      if ((variantId && !size) || (!variantId && hasOptions)) {
        return { productId, variantId, current: null };
      }

      return {
        productId,
        variantId,
        current: {
          productSlug: product.slug,
          productName: product.name,
          sku: size?.sku ?? product.sku,
          variantLabel: size?.label,
          image: product.images[0] ?? "",
          available: size ? size.inStock : product.stockStatus !== "out-of-stock",
        },
      };
    }),
  );
}
