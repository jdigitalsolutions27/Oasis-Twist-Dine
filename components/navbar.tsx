"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[rgba(243,223,178,0.14)] bg-[linear-gradient(90deg,rgba(6,7,10,0.88),rgba(42,30,16,0.74),rgba(8,16,18,0.88))] px-5 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/45 bg-[radial-gradient(circle_at_top,rgba(243,223,178,0.24),rgba(34,27,18,0.75))] font-serif text-lg text-accent shadow-[0_0_30px_rgba(215,178,109,0.16)]">
            O
          </div>
          <div>
            <p className="font-serif text-xl tracking-[0.18em] text-foreground">
              Oasis Twist Dine
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted">
              Tacloban City
            </p>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm tracking-[0.18em] text-muted transition hover:text-foreground",
                pathname === link.href && "text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild size="lg" className="hidden lg:inline-flex">
            <Link href="/reservations">Reserve</Link>
          </Button>
          <button
            type="button"
            className="inline-flex rounded-full border border-white/10 p-3 text-foreground lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="mx-auto mt-3 max-w-7xl rounded-[2rem] border border-white/10 bg-[#11100d]/95 p-6 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm uppercase tracking-[0.24em] text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild size="lg">
                <Link href="/reservations" onClick={() => setOpen(false)}>
                  Reserve Your Table
                </Link>
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
