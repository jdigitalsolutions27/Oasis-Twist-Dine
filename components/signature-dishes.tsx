"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { signatureDishes } from "@/data/signatureDishes";
import { LuxurySection } from "@/components/luxury-section";

export function SignatureDishes() {
  return (
    <LuxurySection
      eyebrow="Signature Dishes"
      title="The plates guests remember long after the last course."
      description="Each signature dish balances precision, indulgence, and a sense of quiet drama."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {signatureDishes.map((dish, index) => (
          <motion.article
            key={dish.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: index * 0.12 }}
            whileHover={{ y: -8 }}
            className="group overflow-hidden rounded-[2rem] border border-[rgba(243,223,178,0.14)] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(12,18,20,0.72))]"
          >
            <div className="relative h-[420px] overflow-hidden">
              <Image
                src={dish.image}
                alt={dish.name}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-end justify-between gap-4">
                <h3 className="font-serif text-3xl text-foreground">{dish.name}</h3>
                <p className="text-sm uppercase tracking-[0.22em] text-accent-soft">
                  {dish.price}
                </p>
              </div>
              <p className="text-sm leading-7 text-muted">{dish.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </LuxurySection>
  );
}
