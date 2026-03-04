"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export function HeroCinematic() {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 10,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 sm:px-8 lg:px-12">
      <div ref={imageRef} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80"
          alt="Luxurious restaurant interior"
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,8,0.32),rgba(6,8,11,0.72)_48%,rgba(5,6,8,0.96))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_22%,rgba(243,223,178,0.16),transparent_18%),radial-gradient(circle_at_18%_88%,rgba(14,53,46,0.34),transparent_26%)]" />
      <div className="absolute inset-0 bg-radial" />
      <div className="relative mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="text-xs uppercase tracking-[0.5em] text-accent-soft/95">
            Oasis Twist Dine Restaurant in Tacloban City
          </p>
          <h1 className="mt-8 max-w-5xl font-serif text-6xl leading-[0.88] text-foreground sm:text-7xl lg:text-[7rem]">
            A Sanctuary of Flavor and Elegance
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#e8dcc6] sm:text-xl">
            Experience a culinary escape where every dish is crafted with
            artistry and passion.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/reservations">Reserve Your Table</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/menu">Explore the Menu</Link>
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 1 }}
          className="justify-self-end rounded-[2rem] border border-[rgba(243,223,178,0.16)] bg-[linear-gradient(180deg,rgba(9,12,14,0.78),rgba(17,15,12,0.88))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.36)] backdrop-blur-xl"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-accent-soft">
            Tonight&apos;s Experience
          </p>
          <div className="mt-6 space-y-6">
            <div>
              <p className="font-serif text-3xl text-foreground">
                Chef&apos;s Seasonal Tasting
              </p>
              <p className="mt-2 text-sm leading-7 text-muted">
                Eight refined courses, reserve wine pairings, and tableside
                finishing rituals.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 text-sm text-muted">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-accent-soft">
                  Seating
                </p>
                <p className="mt-2 text-foreground">5:30 PM to 11:00 PM</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-accent-soft">
                  Setting
                </p>
                <p className="mt-2 text-foreground">Candlelit, intimate, modern</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
