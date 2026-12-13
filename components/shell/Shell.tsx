"use client";

import { SearchProvider } from "@/components/shell/SearchProvider";
import { StylistProvider } from "@/components/stylist/StylistProvider";
import { SoundscapeProvider } from "@/components/shell/SoundscapeProvider";
import { Toaster } from "@/components/layout/Toaster";
import { ConsentBanner } from "@/components/layout/ConsentBanner";
import { ExperienceChrome } from "@/components/experience/ExperienceChrome";
import { usePhase } from "@/lib/ui/useDaylight";
import type { Product } from "@/lib/catalog/types";

/**
 * A new global frame for the flagship experience.
 * The previous navigation and floating panels are intentionally not mounted.
 * Commerce, consent, and the existing specialist providers remain available.
 */
export function Shell({
  catalogue,
  children,
}: {
  catalogue: Product[];
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const phase = usePhase();

  return (
    <SearchProvider>
      <StylistProvider>
        <SoundscapeProvider phase={phase}>
          <a className="nn-skip" href="#main">Skip to content</a>
          <main id="main">{children}</main>
          <ExperienceChrome catalogue={catalogue} />
          <Toaster />
          <ConsentBanner />
        </SoundscapeProvider>
      </StylistProvider>
    </SearchProvider>
  );
}
