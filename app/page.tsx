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
    <div className="flex flex-col gap-24 pb-28">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 mx-auto h-[480px] max-w-4xl rounded-full bg-gradient-to-b from-primary/15 via-primary/5 to-transparent blur-3xl" />
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pt-12 sm:pt-16 lg:flex-row lg:items-stretch lg:gap-16">
          <div className="flex flex-1 flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-background/80 px-4 py-2 text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Since 2016
                <span className="h-1 w-1 rounded-full bg-foreground"></span>
                Kangra, HP
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl">
                Minimal, reliable, and future-proof commercial kitchen equipments.
              </h1>
              <p className="text-base text-muted-foreground sm:text-lg">
                Wangmo Enterprises orchestrates sourcing, imports, and delivery of industrial food-service equipment for
                hotels, cloud kitchens, institutions, and boutique cafés etc...
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-foreground/10 transition hover:-translate-y-0.5"
              >
                Book a discovery call
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/products" className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground">
                Browse catalog
              </Link>
            </div>
            <dl className="grid grid-cols-2 gap-6 rounded-3xl border border-border/60 bg-white/70 p-6 text-sm text-muted-foreground shadow-lg shadow-black/5 sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase tracking-[0.3em]">Installations</dt>
                <dd className="text-2xl font-semibold text-foreground">120+</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em]">Product Lines</dt>
                <dd className="text-2xl font-semibold text-foreground">18</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em]">Turnaround</dt>
                <dd className="text-2xl font-semibold text-foreground">3-5 wks</dd>
              </div>
            </dl>
          </div>

          <div className="relative flex flex-1 flex-col gap-6 rounded-[2.5rem] border border-white/50 bg-gradient-to-b from-white/70 to-white/30 p-6 shadow-2xl shadow-primary/10">
            <div className="relative h-140 overflow-hidden rounded-2xl border border-border/60">
              <Image
                src="https://plus.unsplash.com/premium_photo-1678375722686-c7ea507c3003?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2l0Y2hlbiUyMHV0ZW5zaWxzfGVufDB8fDB8fHww"
                alt="Minimal commercial kitchen"
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="grid gap-4 rounded-2xl border border-border/60 bg-white/80 p-5 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full border border-border/70 bg-accent/40" />
                <p className="text-sm text-foreground">Pan India OEM relationships with cold-chain, bakery & prep specialists.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full border border-border/70 bg-primary/10" />
                <p>Centralized procurement documents aligned with FSSAI and hospitality audits.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6">
        <div className="flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Capabilities</p>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end">
            <h2 className="text-3xl font-semibold text-balance sm:text-4xl">
              Built for culinary teams that expect precision, hygiene, and timeless finishes.
            </h2>
            <Link href="/about" className="text-sm font-medium text-muted-foreground underline-offset-8 hover:text-foreground">
              Learn about our proprietorship
            </Link>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {capabilities.map((item) => (
            <div key={item.title} className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/70 p-6 shadow-lg shadow-black/5">
              <span className="absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-foreground/30 to-transparent" />
              <item.icon className="mb-6 h-10 w-10 text-foreground/70" />
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
          <div className="flex flex-col gap-3 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Inventory snapshot</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Signature categories we keep on rotation.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {categoryHighlights.map((cat) => (
              <div key={cat.name} className="rounded-3xl border border-border/50 bg-white/80 p-4 shadow-xl shadow-black/5">
                <div className="relative mb-5 h-56 overflow-hidden rounded-2xl border border-border/60">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cat.blurb}</p>
                  <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
                    Explore <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6">
        <div className="flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">How we partner</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Transparent, three-phase procurement to keep chefs in control.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {process.map((step) => (
            <div key={step.stage} className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-lg shadow-black/5">
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Phase {step.stage}</p>
              <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl rounded-[2.5rem] border border-border/60 bg-gradient-to-br from-foreground via-foreground/95 to-foreground/80 px-8 py-14 text-background shadow-2xl shadow-primary/30">
        <div className="flex flex-col gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-background/70">Next steps</p>
          <h2 className="text-3xl font-semibold text-balance sm:text-4xl">
            Bring us your menu, covers, or throughput goals—we’ll respond with a tight, minimalist equipment roadmap.
          </h2>
          <p className="text-sm text-background/70">
            Outline desired categories, quantities, or finishing standards, and we will share ready-to-evaluate kits with delivery timelines.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground"
            >
              Request a quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full border border-background/30 px-6 py-3 text-sm font-semibold text-background"
            >
              View enterprise details
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
