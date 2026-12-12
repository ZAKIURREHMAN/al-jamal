import Link from "next/link";
import { Suspense } from "react";
import { Banknote, Phone, Flame } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { ProductGrid } from "@/components/store/product-grid";
import { ProductGridSkeleton } from "@/components/ui/skeleton";
import { FaqList } from "@/components/store/faq-list";
import { listPublicProducts } from "@/lib/products";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { saagFaqs } from "@/content/faqs";
import { categoryOf } from "@/content/catalog";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Homemade Saag | Fresh Desi Saag Online in Pakistan | Al Jamal",
  description:
    "Buy homemade saag online from Al Jamal: fresh green saag slow-cooked the traditional way and delivered across Pakistan. Cash on delivery.",
  path: "/homemade-saag",
});

/** The saag products from the catalogue. */
async function SaagProducts() {
  const products = (await listPublicProducts()).filter((p) => categoryOf(p) === "saag");
  if (products.length === 0) {
    return (
      <p className="rounded-3xl border border-dashed border-line bg-white/60 p-8 text-center text-muted">
        Saag packs are listed when a fresh batch is cooked. Message us on WhatsApp for the next batch and today&apos;s
        price, or <Link href="/products" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">browse the rest of the range</Link>.
      </p>
    );
  }
  return <ProductGrid products={products} />;
}

export default async function HomemadeSaagPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="bg-paper py-14 sm:py-20">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Homemade Saag</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-green-deep sm:text-5xl">
            Homemade green saag, cooked the way it is made at home
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink">
            <strong>گھر کا بنا ساگ</strong> — fresh green saag, cleaned, chopped and slow-cooked until soft and dark,
            the long way. We pack it after cooking, so all you do is heat it and serve, with makai ki roti and a spoon
            of{" "}
            <Link href="/products" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">Al Jamal desi ghee</Link>{" "}
            on top. Ordered online, delivered across Pakistan, paid in cash at your door.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-white p-5 ring-1 ring-line/60"><Flame className="h-5 w-5 text-green" /><p className="mt-3 font-semibold text-green-deep">Slow-cooked greens</p><p className="text-sm text-muted">Cooked down slowly, the long way</p></div>
            <div className="rounded-3xl bg-white p-5 ring-1 ring-line/60"><Phone className="h-5 w-5 text-green" /><p className="mt-3 font-semibold text-green-deep">Day confirmed by phone</p><p className="text-sm text-muted">We call before every fresh delivery</p></div>
            <div className="rounded-3xl bg-white p-5 ring-1 ring-line/60"><Banknote className="h-5 w-5 text-green" /><p className="mt-3 font-semibold text-green-deep">Cash on delivery</p><p className="text-sm text-muted">Across Pakistan, no advance payment</p></div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/products">Shop homemade saag</ButtonLink>
            <ButtonLink href={`https://wa.me/${settings.whatsapp}`} variant="secondary">Ask on WhatsApp</ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-16">
        <Container>
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">Buy homemade saag online</h2>
          <p className="mt-3 max-w-2xl text-ink">
            Pack sizes and prices in Pakistani rupees are shown on each product below. Prices are the same nationwide.
          </p>
          <div className="mt-8"><Suspense fallback={<ProductGridSkeleton />}><SaagProducts /></Suspense></div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container className="max-w-3xl space-y-4 text-ink">
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">What is homemade saag?</h2>
          <p>
            Saag is the winter dish of Punjab: leafy greens cooked down slowly for hours until they lose their sharpness
            and turn thick and dark. Ours is <strong>green saag</strong> (ساگ), cooked the home way and traditionally
            eaten with makai ki roti and a spoon of desi ghee melting on top.
          </p>
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">How our desi saag is made</h2>
          <p>
            We buy fresh greens, clean and chop them, and cook them slowly rather than rushing — the step shortcuts skip.
            It is packed after cooking, for your order, which is why we confirm the delivery day with you instead of
            holding it in stock. For the full list of what goes into the current batch, just ask on WhatsApp.
          </p>
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">Heating and storing saag</h2>
          <p>
            Refrigerate it as soon as it arrives. Reheat only the portion you want to eat, keep the rest covered, and use
            a clean spoon each time. Saag tastes better on the second heating, which is why so many homes cook a big pot
            of it at once.
          </p>
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">The rest of the Al Jamal range</h2>
          <p>
            Al Jamal makes three things in Lahore: pure desi ghee,{" "}
            <Link href="/khalis-doodh" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">khalis doodh (fresh cow milk)</Link>{" "}
            and this homemade saag. Saag and ghee belong together, so most customers add a jar of{" "}
            <Link href="/products" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">cow or buffalo desi ghee</Link>{" "}
            to the same order — our guide to{" "}
            <Link href="/blog/uses-of-desi-ghee-in-cooking" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">using desi ghee in cooking</Link>{" "}
            covers how much to use. Ordering in Lahore? See{" "}
            <Link href="/desi-ghee-lahore" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">Lahore delivery</Link>.
          </p>
        </Container>
      </section>

      <section className="bg-cream py-16">
        <Container className="max-w-3xl">
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">Homemade saag questions</h2>
          <div className="mt-8"><FaqList faqs={saagFaqs} open={1} /></div>
        </Container>
      </section>

      <JsonLd data={[
        breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Homemade Saag", path: "/homemade-saag" }]),
        faqJsonLd(saagFaqs),
      ]} />
    </>
  );
}
