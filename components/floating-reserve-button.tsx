"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function FloatingReserveButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.1, duration: 0.6 }}
      className="fixed bottom-6 right-6 z-40 hidden lg:block"
    >
      <Link
        href="/reservations"
        className="inline-flex h-16 items-center rounded-full border border-accent/40 bg-black/70 px-7 font-medium uppercase tracking-[0.22em] text-accent shadow-glow backdrop-blur"
      >
        Reserve
      </Link>
    </motion.div>
  );
}
