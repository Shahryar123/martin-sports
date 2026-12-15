import { CATEGORIES, HOMEPAGE_CATEGORY_GROUPS } from "@/lib/constants/categories";
import type { CategorySlug } from "@/lib/constants/categories";
import type { ProductListParams, ProductSortOption, StockStatus } from "@/types";

/**
 * Single source of truth for the /shop URL's query-param names and parsing
 * — both the server page (page.tsx) and the client filter UI
 * (shop-filters.tsx) import from here, so they can never drift apart.
 */
export const SHOP_PARAM = {
  search: "search",
  category: "category", // single — kept for links from outside /shop (header, homepage)
  categories: "categories", // comma-separated — used by the shop's own multi-select
  label: "label", // heading override for a categories= group with no single name
  brand: "brand",
  stock: "stock", // comma-separated StockStatus[]
  featured: "featured", // "1"
  isNew: "new", // "1"
  bestSeller: "bestSeller", // "1"
  sort: "sort",
} as const;

const STOCK_STATUSES: StockStatus[] = ["in-stock", "low-stock", "out-of-stock"];
// Price sorts are deliberately excluded — the storefront doesn't publish
// prices, so a stale `?sort=price-asc` URL falls back to "featured".
const SORT_OPTIONS: ProductSortOption[] = ["featured", "newest", "name-asc"];

function isCategorySlug(value: string): value is CategorySlug {
  return CATEGORIES.some((c) => c.slug === value);
}

export type ShopSearchParams = Record<string, string | undefined>;

/** What Next actually passes as `searchParams`: a key repeated in the URL
 * (`?categories=a&categories=b`) arrives as an array. */
export type RawShopSearchParams = Record<string, string | string[] | undefined>;

// Comma-separated list params: repeated values are merged, not dropped.
const LIST_PARAMS = new Set<string>([SHOP_PARAM.categories, SHOP_PARAM.stock]);

/** Collapses repeated query params to a single string so the parsers below
 * (which call `.split`/`.trim`) never see an array — without this a shared
 * or crawler-generated URL with a duplicated key crashes the page. List
 * params are joined with commas; everything else keeps its first value. */
export function normalizeSearchParams(raw: RawShopSearchParams): ShopSearchParams {
  const result: ShopSearchParams = {};
  for (const [key, value] of Object.entries(raw)) {
    if (Array.isArray(value)) {
      result[key] = LIST_PARAMS.has(key) ? value.join(",") : value[0];
    } else {
      result[key] = value;
    }
  }
  return result;
}

/** Every category currently selected, merging the singular `category` param
 * (external links) with the plural `categories` param (this page's own UI)
 * into one set. */
export function getSelectedCategories(params: ShopSearchParams): CategorySlug[] {
  const fromPlural =
    params[SHOP_PARAM.categories]
      ?.split(",")
      .map((c) => c.trim())
      .filter(isCategorySlug) ?? [];
  const fromSingular = params[SHOP_PARAM.category];
  if (fromSingular && isCategorySlug(fromSingular) && !fromPlural.includes(fromSingular)) {
    return [...fromPlural, fromSingular];
  }
  return fromPlural;
}

/** The `label` heading override, but only when it is the name of a real
 * homepage category group AND the selected categories are exactly that
 * group's. Anything else is ignored, so `?label=` can't be used to put
 * arbitrary text in the page's H1 and <title>. */
export function getGroupLabel(params: ShopSearchParams): string | undefined {
  const label = params[SHOP_PARAM.label];
  if (!label) return undefined;
  const group = HOMEPAGE_CATEGORY_GROUPS.find((g) => g.label === label);
  if (!group) return undefined;
  const selected = getSelectedCategories(params);
  const matches =
    selected.length === group.slugs.length && group.slugs.every((slug) => selected.includes(slug));
  return matches ? group.label : undefined;
}

export function getSelectedStockStatuses(params: ShopSearchParams): StockStatus[] {
  return (
    params[SHOP_PARAM.stock]
      ?.split(",")
      .map((s) => s.trim())
      .filter((s): s is StockStatus => STOCK_STATUSES.includes(s as StockStatus)) ?? []
  );
}

export function getSort(params: ShopSearchParams): ProductSortOption {
  const raw = params[SHOP_PARAM.sort];
  return raw && SORT_OPTIONS.includes(raw as ProductSortOption)
    ? (raw as ProductSortOption)
    : "featured";
}

/** Builds the repository filter object from raw URL search params —
 * shared by the initial server-rendered page and the "Load More" action. */
export function buildListParams(
  params: ShopSearchParams,
  overrides: Partial<ProductListParams> = {},
): ProductListParams {
  const categories = getSelectedCategories(params);
  const stockStatuses = getSelectedStockStatuses(params);

  return {
    categories: categories.length ? categories : undefined,
    brand: params[SHOP_PARAM.brand] || undefined,
    search: params[SHOP_PARAM.search] || undefined,
    stockStatuses: stockStatuses.length ? stockStatuses : undefined,
    featuredOnly: params[SHOP_PARAM.featured] === "1",
    newOnly: params[SHOP_PARAM.isNew] === "1",
    bestSellerOnly: params[SHOP_PARAM.bestSeller] === "1",
    sort: getSort(params),
    ...overrides,
  };
}
