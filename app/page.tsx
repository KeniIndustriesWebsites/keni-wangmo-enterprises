import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Factory, ShieldCheck, Sparkles } from "lucide-react"

const capabilities = [
  {
    title: "Tailored Procurement",
    description: "We curate commercial-grade equipment kits based on output, footprint, and compliance needs.",
    icon: Factory,
  },
  {
    title: "Reliable Imports",
    description: "Certified partnerships with global OEMs ensure lead times stay short and documentation airtight.",
    icon: ShieldCheck,
  },
  {
    title: "On-ground Support",
    description: "From layout planning to installation-ready checklists, we help crews start serving sooner.",
    icon: Sparkles,
  },
]

const categoryHighlights = [
  {
    name: "Cooking Suites",
    blurb: "Multi-burner islands, combi ovens, pressure fryers, and tandoor-ready ranges for peak rush hours.",
    image: "https://www.cateringinsight.com/2021/02/Basalt-Ramore-Portrush-Galgorm-Group-crop.jpg",
  },
  {
    name: "Full Kitchen",
    blurb: "Reach-in chillers, blast freezers, and low-noise refrigeration for curated mise en place.",
    image: "https://www.montaguecompany.com/wp-content/uploads/2022/03/J36A2225.jpg",
  },
  {
    name: "Showcase & Service",
    blurb: "Display counters, coffee ranges, bar equipment, and modular service stations that stay guest-ready.",
    image: "https://images-cdn.ubuy.co.in/693a1ca45046ce4a68080636-coffee-bar-cabinet-3-tier-coffee.jpg",
  },
]

const process = [
  { stage: "01", title: "Discovery", detail: "Requirement mapping, throughput goals, and compliance checklist." },
  { stage: "02", title: "Sourcing", detail: "Global supplier alignment, costing, and consolidated logistics." },
  { stage: "03", title: "Delivery", detail: "Coordinated dispatch, site-ready inspection, and onboarding notes." },
]

export default function Home() {
  return (
    <div className="flex flex-col gap-24 ">
      <section className="border-y border-border/70 bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-8">
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">Since 2016 · Kangra, HP</p>
            <h1 className="text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl">
              Industrial kitchen equipments 
            </h1>
            <p className="max-w-3xl text-base text-muted-foreground sm:text-lg">
              Wangmo Enterprises delivers kitchen equipments for hotels, institutions, cloud
              kitchens, and boutique cafés. We stay obsessive about compliance paperwork, electrics, ventilation, and
              finishing touches that chefs notice.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-foreground transition hover:bg-foreground hover:text-background"
              >
                Book discovery
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border border-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-foreground transition hover:bg-foreground hover:text-background"
              >
                Browse catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <dl className="grid gap-6 border-t border-b border-border/70 py-6 text-sm text-muted-foreground sm:grid-cols-3">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.35em]">Installations</dt>
                <dd className="text-3xl font-semibold text-foreground">120+</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.35em]">Product Lines</dt>
                <dd className="text-3xl font-semibold text-foreground">18</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.35em]">Turnaround</dt>
                <dd className="text-3xl font-semibold text-foreground">3-5 wks</dd>
              </div>
            </dl>
          </div>
          <div className="space-y-6">
            <div className="relative h-96 border border-border/70">
              <Image
                src="https://plus.unsplash.com/premium_photo-1678375722686-c7ea507c3003?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2l0Y2hlbiUyMHV0ZW5zaWxzfGVufDB8fDB8fHww"
                alt="Minimal commercial kitchen"
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="border border-border/70 p-5 text-sm text-muted-foreground">
              <p className="text-foreground">Pan India OEM relationships with cold-chain, bakery & prep specialists.</p>
              <p className="mt-3">Centralized procurement documents aligned with FSSAI and hospitality audits.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">Capabilities</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Precision support for chefs, contractors, and auditors.</h2>
          </div>
          <Link href="/about" className="text-xs uppercase tracking-[0.35em] text-muted-foreground hover:text-foreground">
            Proprietorship details
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {capabilities.map((item) => (
            <div key={item.title} className="border border-border/70 p-6">
              <item.icon className="h-10 w-10 text-foreground" />
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border/70 bg-secondary/40 py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground">Inventory snapshot</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Signature categories we keep on rotation.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {categoryHighlights.map((cat) => (
              <div key={cat.name} className="flex flex-col border border-border/70">
                <div className="relative aspect-[4/3] border-b border-border/70">
                  <Image src={cat.image} alt={cat.name} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <h3 className="text-xl font-semibold">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cat.blurb}</p>
                  <Link href="/products" className="mt-auto inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-foreground">
                    Explore <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground">How we partner</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Transparent, three-phase procurement to keep chefs in control.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {process.map((step) => (
            <div key={step.stage} className="border border-border/70 p-6">
              <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">Phase {step.stage}</p>
              <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border border-border/80 bg-foreground text-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-14 text-center">
          <p className="text-[11px] uppercase tracking-[0.4em] text-background/80">Next steps</p>
          <h2 className="text-3xl font-semibold text-balance sm:text-4xl">
            Bring us your menu, covers, or throughput goals—we’ll return with a precise equipment roadmap.
          </h2>
          <p className="text-sm text-background/80">
            Outline desired categories, quantities, or finishing standards, and we will share ready-to-evaluate kits with delivery timelines.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-background px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-background"
            >
              Request a quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center border border-background/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-background"
            >
              View enterprise details
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
