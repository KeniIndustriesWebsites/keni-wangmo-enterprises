import Link from "next/link"
import Image from "next/image"
import productImages from "@/lib/productImages.json"

export default function Products() {
  return (
    <div className="space-y-20 pb-28">
      <section className="bg-secondary/70 py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Collections</p>
          <h1 className="text-4xl font-semibold text-balance sm:text-5xl">Curated, compliant equipment programs.</h1>
          <p className="text-muted-foreground">
            Whether you are building a pastry lab, airline catering kitchen, or boutique coffee bar, we source modular kits
            that respect workflow, hygiene, and energy efficiency.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productImages.map((product) => (
            <div key={product.name} className="group flex flex-col gap-4 rounded-3xl border border-border/70 bg-card/80 p-5 shadow-black/5 shadow-lg">
              <div className="relative h-78 overflow-hidden rounded-2xl border border-border/60 ">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 320px, 100vw"
                  className="object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Category</p>
                  <h3 className="mt-2 text-xl font-semibold">{product.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Evaluated SKUs with documented specs, recommended load, and finishing details ready for architects.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-between rounded-2xl border border-border px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-foreground hover:text-background"
                >
                  Request shortlist
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl rounded-[2.5rem] border border-border/70 bg-gradient-to-br from-foreground via-foreground/95 to-foreground/85 px-8 py-12 text-background">
        <div className="flex flex-col gap-6 text-center">
          <h2 className="text-3xl font-semibold">Need a full BOQ?</h2>
          <p className="text-sm text-background/70">
            Share the menu mix, number of covers, and daily production cycles. We will revert with a structured bill of
            quantities, brand suggestions, and phased delivery roadmap.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/contact" className="rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground">
              Send brief
            </Link>
            <Link href="/about" className="rounded-full border border-background/40 px-6 py-3 text-sm font-semibold text-background">
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
