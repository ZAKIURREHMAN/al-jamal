/**
 * Which category a product belongs to, for SEO purposes.
 *
 * Products are database rows whose slug and name are edited in the admin, so the category is
 * derived from keywords rather than stored. Several files used to repeat their own
 * `slug.includes("buffalo") ? ... : "cow"` check, which labelled every non-ghee product as cow
 * ghee — wrong titles, wrong Product schema and wrong FAQs for milk and saag. Anything that needs
 * to know what kind of product it is reads it from here.
 *
 * Al Jamal sells three categories: Desi Ghee, Khalis Doodh (fresh cow milk) and Homemade Saag.
 */

export type ProductKind = "cow" | "buffalo" | "bilona" | "doodh" | "saag";
export type CategoryId = "ghee" | "doodh" | "saag";

type Identifiable = { slug: string; name?: string };

const IS_GHEE = /ghee|گھی/i;
const IS_SAAG = /saag|\bsag\b|ساگ/i;
const IS_DOODH = /doodh|dodh|dudh|\bmilk\b|khalis|دودھ/i;
const IS_BUFFALO = /buffalo|bhains|بھینس/i;
const IS_BILONA = /bilona|bilauna/i;

/**
 * The kind of a product, read from its slug and name together, so whichever wording the admin
 * used ("khalis-doodh", "Fresh Cow Milk", "خالص دودھ") is classified correctly. Urdu spellings are
 * matched because names are sometimes entered in Urdu.
 *
 * "ghee" wins over the other keywords, so a jar named "Pure Milk Ghee" stays ghee. Cow ghee is the
 * final fallback, which keeps the existing behaviour for every product already in the catalogue.
 */
export function kindOf(p: Identifiable): ProductKind {
  const haystack = `${p.slug} ${p.name ?? ""}`.toLowerCase();
  if (!IS_GHEE.test(haystack)) {
    if (IS_SAAG.test(haystack)) return "saag";
    if (IS_DOODH.test(haystack)) return "doodh";
  }
  if (IS_BUFFALO.test(haystack)) return "buffalo";
  if (IS_BILONA.test(haystack)) return "bilona";
  return "cow";
}

export const KIND_META: Record<ProductKind, {
  /** Shop filter button label. */
  label: string;
  /** Product-type phrase used in the SEO title, e.g. "Name | Pure Cow Ghee | Al Jamal". */
  seoType: string;
  category: CategoryId;
}> = {
  cow: { label: "Cow ghee", seoType: "Pure Cow Ghee", category: "ghee" },
  buffalo: { label: "Buffalo ghee", seoType: "Pure Buffalo Ghee", category: "ghee" },
  bilona: { label: "Bilona ghee", seoType: "Bilona Ghee", category: "ghee" },
  doodh: { label: "Khalis doodh", seoType: "Fresh Cow Milk", category: "doodh" },
  saag: { label: "Homemade saag", seoType: "Fresh Desi Saag", category: "saag" },
};

export const CATEGORY_META: Record<CategoryId, {
  /** Human name of the category, used in headings and breadcrumbs. */
  name: string;
  /** schema.org Product `category`. */
  schemaCategory: string;
  /** Heading above the related-products grid on a product page. */
  relatedHeading: string;
  /** The landing page that owns this keyword cluster, where there is one. */
  landingPath?: string;
  /** Noun for the "About this …" heading on the product detail panel. */
  aboutNoun: string;
}> = {
  ghee: { name: "Desi Ghee", schemaCategory: "Ghee", relatedHeading: "More pure desi ghee", aboutNoun: "ghee" },
  doodh: { name: "Khalis Doodh", schemaCategory: "Milk", relatedHeading: "More from Al Jamal", landingPath: "/khalis-doodh", aboutNoun: "milk" },
  saag: { name: "Homemade Saag", schemaCategory: "Saag", relatedHeading: "More from Al Jamal", landingPath: "/homemade-saag", aboutNoun: "saag" },
};

export function categoryOf(p: Identifiable): CategoryId {
  return KIND_META[kindOf(p)].category;
}

export function categoryMetaOf(p: Identifiable) {
  return CATEGORY_META[categoryOf(p)];
}

/** Every kind, in shop-filter order. */
export const KINDS: ProductKind[] = ["cow", "buffalo", "bilona", "doodh", "saag"];
