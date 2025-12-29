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
    <header className="fixed top-0 z-50 w-full">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mt-6 flex items-center justify-between rounded-full border border-border/60 bg-background/90 px-4 py-3 shadow-xl shadow-black/5 backdrop-blur">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="relative h-10 w-10 overflow-hidden rounded-full border border-border/60 bg-white/60 p-1">
              <Image src="/logo.png" alt="Wangmo Enterprises logo" fill sizes="40px" className="object-contain" />
            </span>
            <div className="leading-none">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Wangmo</p>
              <p className="text-base font-semibold">Enterprises</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {navigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition hover:-translate-y-0.5 hover:bg-foreground/90"
            >
              Get Quote
            </Link>
          </nav>

          <button
            className="inline-flex items-center justify-center rounded-full border border-border/80 p-2 text-sm md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        } transition-all duration-200`}
      >
        <div className="mx-auto mt-3 w-[92%] rounded-3xl border border-border/70 bg-background/95 px-6 py-6 shadow-2xl shadow-black/10">
          <nav className="flex flex-col gap-4 text-base">
            {navigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl border border-transparent px-2 py-3 text-muted-foreground transition hover:border-border hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center rounded-2xl bg-foreground/90 px-3 py-3 text-sm font-semibold text-background"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
