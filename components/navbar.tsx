"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"

const navigation = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative h-10 w-10 overflow-hidden border border-border/70 bg-white">
            <Image src="/logo.png" alt="Wangmo Enterprises logo" fill sizes="40px" className="object-contain" />
          </span>
          <div className="leading-none">
            <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">Wangmo</p>
            <p className="text-base font-semibold">Enterprises</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.25em] text-muted-foreground md:flex">
          {navigation.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden border border-foreground/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-foreground transition hover:bg-foreground hover:text-background sm:inline-flex"
          >
            Contact
          </Link>
          <button
            className="inline-flex items-center justify-center border border-border/80 p-2 text-sm md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className={`md:hidden ${open ? "max-h-96 border-t border-border/60" : "max-h-0"} overflow-hidden bg-background transition-all`}>
        <nav className="flex flex-col gap-3 px-6 py-4 text-sm font-medium text-muted-foreground">
          {navigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b border-border/40 pb-2 uppercase tracking-[0.3em]"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 border border-foreground/60 px-3 py-2 text-center text-xs font-semibold uppercase tracking-[0.35em] text-foreground"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
