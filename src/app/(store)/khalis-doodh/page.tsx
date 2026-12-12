import Link from "next/link";
import { Suspense } from "react";
import { Truck, Banknote, Phone, Snowflake } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { ProductGrid } from "@/components/store/product-grid";
import { ProductGridSkeleton } from "@/components/ui/skeleton";
import { FaqList } from "@/components/store/faq-list";
import { listPublicProducts } from "@/lib/products";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { doodhFaqs } from "@/content/faqs";
import { categoryOf } from "@/content/catalog";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Khalis Doodh | Fresh Cow Milk Online in Pakistan | Al Jamal",
  description:
    "Buy khalis doodh online from Al Jamal: fresh cow's milk with nothing added, packed to order and delivered across Pakistan. Cash on delivery.",
  path: "/khalis-doodh",
});

/** The milk products from the catalogue. */
async function DoodhProducts() {
  const products = (await listPublicProducts()).filter((p) => categoryOf(p) === "doodh");
  if (products.length === 0) {
    return (
      <p className="rounded-3xl border border-dashed border-line bg-white/60 p-8 text-center text-muted">
        Fresh milk packs are listed as soon as the day&apos;s supply is confirmed. Message us on WhatsApp for today&apos;s
        availability and price, or <Link href="/products" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">browse the rest of the range</Link>.
      </p>
    );
  }
  return <ProductGrid products={products} />;
}

export default async function KhalisDoodhPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="bg-paper py-14 sm:py-20">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Khalis Doodh</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-green-deep sm:text-5xl">
            Khalis doodh: fresh cow milk, delivered across Pakistan
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink">
            <strong>خالص دودھ</strong> — pure, unmixed milk, with no water added and nothing blended in. Al Jamal Khalis
            Doodh is fresh cow&apos;s milk from the same supply we culture and churn for our{" "}
            <Link href="/products" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">desi ghee</Link>.
            Order online, we confirm the delivery day by phone, and you pay cash when it arrives.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-white p-5 ring-1 ring-line/60"><Phone className="h-5 w-5 text-green" /><p className="mt-3 font-semibold text-green-deep">Day confirmed by phone</p><p className="text-sm text-muted">We call before every fresh delivery</p></div>
            <div className="rounded-3xl bg-white p-5 ring-1 ring-line/60"><Truck className="h-5 w-5 text-green" /><p className="mt-3 font-semibold text-green-deep">Delivery across Pakistan</p><p className="text-sm text-muted">Charges shown in your cart</p></div>
            <div className="rounded-3xl bg-white p-5 ring-1 ring-line/60"><Banknote className="h-5 w-5 text-green" /><p className="mt-3 font-semibold text-green-deep">Cash on delivery</p><p className="text-sm text-muted">No advance payment needed</p></div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/products">Shop khalis doodh</ButtonLink>
            <ButtonLink href={`https://wa.me/${settings.whatsapp}`} variant="secondary">Ask on WhatsApp</ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-16">
        <Container>
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">Order fresh milk online</h2>
          <p className="mt-3 max-w-2xl text-ink">
            Pack sizes and prices in Pakistani rupees are shown on each product below. Prices are the same nationwide.
          </p>
          <div className="mt-8"><Suspense fallback={<ProductGridSkeleton />}><DoodhProducts /></Suspense></div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container className="max-w-3xl space-y-4 text-ink">
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">What makes milk &ldquo;khalis&rdquo;?</h2>
          <p>
            In Pakistan, <strong>khalis doodh</strong> (تازہ دودھ, taza doodh) is the word for milk sold exactly as it
            comes: not watered down, not blended with anything to stretch it further. That is the only kind of milk we
            sell. It is cow&apos;s milk, packed for your order rather than left sitting in stock.
          </p>
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">How fresh milk delivery works</h2>
          <p>
            Because milk is a fresh product, we do not ship it blind. You place the order online, we call to confirm the
            quantity and the day it will reach you, and the rider collects the cash on delivery. If you would rather have
            milk on a regular standing basis than order each time, tell us on WhatsApp and we will set that up.
          </p>
          <h2 className="flex items-center gap-2 text-2xl font-bold text-green-deep sm:text-3xl"><Snowflake className="h-6 w-6 text-gold" /> Storing your milk</h2>
          <p>
            Refrigerate the milk as soon as it is delivered and keep it covered. Many households prefer to boil fresh
            milk before using it; let it cool and put it straight back in the fridge.
          </p>
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">The rest of the Al Jamal range</h2>
          <p>
            Al Jamal makes three things in Lahore: pure desi ghee, khalis doodh, and{" "}
            <Link href="/homemade-saag" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">homemade green saag</Link>.
            Milk customers often add a jar of{" "}
            <Link href="/products" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">cow or buffalo desi ghee</Link>{" "}
            to the same order, or read how this milk becomes ghee in{" "}
            <Link href="/blog/what-is-pure-desi-ghee" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">what pure desi ghee is</Link>.
            Ordering in Lahore? See{" "}
            <Link href="/desi-ghee-lahore" className="font-semibold text-green-deep underline decoration-gold underline-offset-4">Lahore delivery</Link>.
          </p>
        </Container>
      </section>

      <section className="bg-cream py-16">
        <Container className="max-w-3xl">
          <h2 className="text-2xl font-bold text-green-deep sm:text-3xl">Khalis doodh questions</h2>
          <div className="mt-8"><FaqList faqs={doodhFaqs} open={1} /></div>
        </Container>
      </section>

      <JsonLd data={[
        breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Khalis Doodh", path: "/khalis-doodh" }]),
        faqJsonLd(doodhFaqs),
      ]} />
    </>
  );
}
