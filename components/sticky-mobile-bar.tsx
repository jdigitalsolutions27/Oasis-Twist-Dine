import Link from "next/link";
import { MapPinned, Phone, Sparkles } from "lucide-react";

export function StickyMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#100f0d]/95 px-4 py-3 backdrop-blur xl:hidden">
      <div className="grid grid-cols-3 gap-3">
        <Link
          href="tel:+639178452201"
          className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 py-3 text-xs uppercase tracking-[0.2em] text-foreground"
        >
          <Phone className="h-4 w-4" />
          Call
        </Link>
        <Link
          href="/reservations"
          className="flex items-center justify-center gap-2 rounded-full bg-accent py-3 text-xs font-medium uppercase tracking-[0.2em] text-black"
        >
          <Sparkles className="h-4 w-4" />
          Reserve
        </Link>
        <Link
          href="https://maps.google.com/?q=Tacloban+City"
          target="_blank"
          className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 py-3 text-xs uppercase tracking-[0.2em] text-foreground"
        >
          <MapPinned className="h-4 w-4" />
          Directions
        </Link>
      </div>
    </div>
  );
}
