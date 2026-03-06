import { Clock3, Mail, MapPin } from "lucide-react"

const contactCards = [
  {
    title: "Primary email",
    detail: "wangmoenterprises@gmail.com, info@wangmoenterprises.com",
    helptext: "Fastest response window within 24–48 hours.",
    icon: Mail,
  },
  {
    title: "Studio address",
    detail: "Norbulingka, Sidhpur Road, Yol, Kangra, Himachal Pradesh — 176057",
    helptext: "Visits by appointment only.",
    icon: MapPin,
  },
  {
    title: "Response window",
    detail: "Monday — Saturday, 10:00 to 18:30 IST",
    helptext: "Closed on national holidays.",
    icon: Clock3,
  },
]

export default function Contact() {
  return (
    <div className="space-y-16 pb-28">
      <section className="mx-auto max-w-5xl px-6 text-center pt-12">
        <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold text-balance sm:text-5xl">Let’s plan your cleaning machinery rollout.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Share your facility type, floor conditions, and cleaning frequency. We respond with tailored machinery lists,
          delivery schedules, and implementation-ready documentation.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {contactCards.map((card) => (
            <div key={card.title} className="rounded-3xl border border-border/70 bg-card/80 p-6 shadow-lg shadow-black/5">
              <card.icon className="h-6 w-6 text-foreground/70" />
              <p className="mt-6 text-xs uppercase tracking-[0.35em] text-muted-foreground">{card.title}</p>
              <p className="mt-2 text-xl font-semibold leading-snug text-foreground">{card.detail}</p>
              <p className="mt-4 text-sm text-muted-foreground">{card.helptext}</p>
            </div>
        ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6">
        <div className="grid gap-10 rounded-[2.5rem] border border-border/70 bg-white/80 p-8 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">What to include</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>• Facility type (hospital, mall, warehouse, institution, office)</li>
              <li>• Total floor area and key surface types</li>
              <li>• Expected go-live date and site readiness</li>
              <li>• Preferred brands, budget range, or runtime requirements</li>
            </ul>
          </div>
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">What we send back</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>• Curated machine shortlist with technical sheets</li>
              <li>• Delivery and commissioning-ready schedules</li>
              <li>• Warranty, spares, and service coverage notes</li>
              <li>• Optional phased deployment plan</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
