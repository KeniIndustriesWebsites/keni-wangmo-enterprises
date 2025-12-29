import Image from "next/image"
import Link from "next/link"

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-white/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-2xl border border-border/80 bg-white/70 p-2">
                <Image src="/logo.png" alt="Wangmo Enterprises mark" fill sizes="48px" className="object-contain" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Wangmo Enterprises</p>
                <p className="text-base font-semibold text-foreground">Commercial kitchen sourcing</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              Proprietorship founded by Chemi Wangmo. Strategically located in Kangra, Himachal Pradesh to supply North
              Indian hospitality brands with timeless, durable kitchen infrastructure.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Navigation</p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link className="transition hover:text-foreground" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm text-muted-foreground">
            <p className="text-xs uppercase tracking-[0.35em]">Contact</p>
            <p className="text-foreground">wangmoenterprises@gmail.com</p>
            <p>
              Norbulingka, Sidhpur Road, Yol
              <br />
              Kangra, Himachal Pradesh 176057
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border/60 pt-6 text-xs uppercase tracking-[0.35em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Wangmo Enterprises</p>
          <p>Managed by Chemi Wangmo</p>
        </div>
      </div>
    </footer>
  )
}
