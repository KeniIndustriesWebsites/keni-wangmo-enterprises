import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Factory, ShieldCheck, Sparkles } from "lucide-react"

const capabilities = [
  {
    title: "Site-Ready Planning",
    description: "We map floor type, traffic, shift timing, and cleaning SOPs before finalizing machine specifications.",
    icon: Factory,
  },
  {
    title: "Proven Machine Portfolio",
    description: "From compact scrubber-driers to ride-on units, we source equipment families used across modern facilities.",
    icon: ShieldCheck,
  },
  {
    title: "Operator Enablement",
    description: "We support handover with practical usage notes, preventive checks, and maintenance coordination.",
    icon: Sparkles,
  },
]

const categoryHighlights = [
  {
    name: "Compact Scrubber-Driers",
    blurb: "Fast, flexible cleaning for small to medium zones, including corridors, retail aisles, and furnished spaces.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Walk-Behind Machines",
    blurb: "Efficient daily cleaning on medium-sized facilities with controlled water flow and operator-friendly handling.",
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Ride-On Cleaning Machinery",
    blurb: "High-productivity options for warehouses, production floors, airports, and large-format commercial sites.",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=1200&q=80",
  },
]

const process = [
  { stage: "01", title: "Assessment", detail: "Site survey, floor-condition mapping, and shift-based cleaning requirement analysis." },
  { stage: "02", title: "Selection", detail: "Machine matching by area size, runtime targets, and facility hygiene priorities." },
  { stage: "03", title: "Deployment", detail: "Dispatch planning, operator briefing, and maintenance-ready handover documentation." },
]

export default function Home() {
  return (
    <div className="flex flex-col gap-24 ">
      <section className="border-y border-border/70 bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-8">
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">Since 2016 · Kangra, HP</p>
            <h1 className="text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl">Industrial Cleaning Equipment & Machinery</h1>
            <p className="max-w-3xl text-base text-muted-foreground sm:text-lg">
              Wangmo Enterprises supplies commercial cleaning equipment for facilities, institutions,
              retail environments, healthcare spaces, and industrial sites. We focus on dependable machinery,
              practical operating workflows, and long-term service continuity.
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
                <dd className="text-3xl font-semibold text-foreground">22</dd>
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
                src="https://robohub.org/wp-content/uploads/2017/10/Condor-with-EcoFlex-In-use-Lt.jpg"
                alt="Commercial cleaning machine in facility"
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="border border-border/70 p-5 text-sm text-muted-foreground">
              <p className="text-foreground">Machine coverage includes compact, walk-behind, and ride-on scrubber-drier segments.</p>
              <p className="mt-3">Selection framework aligned to floor type, daily area load, and operating shift windows.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">Capabilities</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Precision support for facility teams and operations managers.</h2>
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
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Core cleaning categories we actively supply.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {categoryHighlights.map((cat) => (
              <div key={cat.name} className="flex flex-col border border-border/70">
                <div className="relative aspect-4/3 border-b border-border/70">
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
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Transparent, three-phase delivery for cleaning machinery rollouts.</h2>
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
            Share your site size, floor type, and cleaning frequency, and we will return with a machinery roadmap.
          </h2>
          <p className="text-sm text-background/80">
            Share your priority zones, target runtime, and budget envelope, and we will send a practical shortlist with delivery timelines.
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
