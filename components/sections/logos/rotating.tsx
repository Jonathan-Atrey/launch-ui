import React, { ReactNode } from "react";

import AccelerateMe from "../../logos/accelerate-me";
import BlockDojo from "../../logos/block-dojo";
import GoogleCloud from "../../logos/google-cloud";
import { Section } from "../../ui/section";

interface RotatingLogosProps {
  title?: string;
  logos?: ReactNode[];
  className?: string;
}

export default function RotatingLogos({
  title = "Trusted by world's leading companies",
  logos = [
    <div key="block-dojo" className="flex h-20 w-48 items-center justify-center px-8">
      <BlockDojo className="opacity-90 grayscale transition-all hover:opacity-100 hover:grayscale-0" />
    </div>,
    <div key="google-cloud" className="flex h-20 w-48 items-center justify-center px-8">
      <GoogleCloud className="opacity-90 grayscale transition-all hover:opacity-100 hover:grayscale-0" />
    </div>,
    <div key="accelerate-me" className="flex h-20 w-48 items-center justify-center px-8">
      <AccelerateMe className="opacity-90 grayscale transition-all hover:opacity-100 hover:grayscale-0" />
    </div>,
  ],
  className,
}: RotatingLogosProps) {
  // Duplicate logos for seamless infinite scroll with unique keys
  const duplicatedLogos = [
    ...logos.map((logo, i) => React.cloneElement(logo as React.ReactElement, { key: `set1-${i}` })),
    ...logos.map((logo, i) => React.cloneElement(logo as React.ReactElement, { key: `set2-${i}` })),
    ...logos.map((logo, i) => React.cloneElement(logo as React.ReactElement, { key: `set3-${i}` })),
  ];

  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex flex-col items-center gap-8">
        {title && (
          <h2 className="text-foreground text-center text-sm font-semibold uppercase tracking-wider">
            {title}
          </h2>
        )}
        <div className="relative w-full overflow-hidden py-4">
          {/* Gradient overlays for fade effect */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-background to-transparent" />
          
          {/* Scrolling container */}
          <div className="flex">
            <div className="animate-marquee flex shrink-0">
              {duplicatedLogos}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

