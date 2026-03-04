"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { storytellingHighlights } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function StorytellingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = gsap.utils.toArray<HTMLElement>(".story-card");
    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%"
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-10">
        {storytellingHighlights.map((item, index) => (
          <article
            key={item.eyebrow}
            className="story-card grid gap-8 rounded-[2.25rem] border border-[rgba(243,223,178,0.14)] bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(13,29,28,0.36),rgba(23,18,13,0.6))] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-md lg:grid-cols-2 lg:p-8"
          >
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <div className="relative min-h-[320px] overflow-hidden rounded-[1.75rem]">
                <Image
                  src={item.image}
                  alt={item.eyebrow}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              </div>
            </div>
            <div className="flex items-center">
              <div className="max-w-xl">
                <p className="text-xs uppercase tracking-[0.4em] text-accent-soft">
                  {item.eyebrow}
                </p>
                <h2 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                  {item.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
                  {item.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
