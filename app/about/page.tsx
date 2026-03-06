// image removed as per request
const credentials = [
  { label: "Structure", value: "Registered Proprietorship" },
  { label: "HQ", value: "Yol, Kangra (HP)" },
  { label: "Operating Since", value: "2016" },
]

const principles = [
  {
    title: "Operational fit",
    detail: "We recommend machine classes by floor condition, traffic density, and required cleaning frequency.",
  },
  {
    title: "Lean deployment",
    detail: "Phased dispatch, clear documentation, and practical commissioning support keep site rollouts predictable.",
  },
  {
    title: "Operator-first design",
    detail: "We prioritize usability, training clarity, and machine uptime before locking final product recommendations.",
  },
]

export default function About() {
  return (
    <div className="space-y-24 pb-10">
      <section className="mx-auto max-w-6xl px-6 pt-6 lg:pt-12">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">About the enterprise</p>
            <h1 className="text-4xl font-semibold leading-tight text-balance sm:text-5xl">
              Wangmo Enterprises is a procurement-first partner for commercial cleaning equipment and machinery.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded and operated by Chemi Wangmo, we combine on-ground facility operations knowledge with trusted supplier
              relationships. Our remit spans scrubber-driers, pressure cleaning solutions, industrial vacuum systems,
              and floor-care machinery selected for hygiene outcomes, uptime, and serviceability.
            </p>
            {/* credentials moved to the right column for layout preference */}
            <div className="h-6" />
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-border/70 bg-card/80 p-6">
              {credentials.map((item) => (
                <div key={item.label} className="mb-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">{item.label}</p>
                  <p className="mt-1 text-lg font-semibold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 rounded-2xl border border-border/60 bg-white/80 p-5 text-sm text-muted-foreground">
              <p>"Right-sized machines, reliable runtime. We source equipment that teams can use confidently every day."</p>
              <p className="text-xs uppercase tracking-[0.35em] text-foreground/70">Chemi Wangmo</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/70 pb-5">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Principles</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">How we approach every engagement.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((principle) => (
              <div key={principle.title} className="rounded-3xl border border-border/60 bg-white/80 p-6 text-left shadow-lg shadow-black/5">
                <h3 className="text-xl font-semibold">{principle.title}</h3>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{principle.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-6">
        <div className="rounded-[2.5rem] border border-border/70 bg-linear-to-br from-foreground via-foreground/95 to-foreground/85 px-8 py-12 text-background">
          <h3 className="text-3xl font-semibold">Our promise</h3>
          <p className="mt-4 text-sm text-background/70 leading-relaxed">
            Clean facilities need dependable systems and repeatable routines. We remain present through specification,
            sourcing, installation readiness, and after-sales coordination so your teams stay productive.
          </p>
          <div className="mt-8 grid gap-6 text-left text-sm text-background/70 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.35em]">02 day replies</p>
              <p className="mt-2">Structured responses and machine options within 48 hours.</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em]">Quality curation</p>
              <p className="mt-2">Only vetted OEMs with dependable spares and service support across India.</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em]">Aftercare</p>
              <p className="mt-2">Introductions to service engineers and preventive maintenance checklists.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
