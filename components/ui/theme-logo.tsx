"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

interface ThemeLogoProps {
  srcLight: string;
  srcDark: string;
  alt: string;
  className?: string;
}

export default function ThemeLogo({
  srcLight,
  srcDark,
  alt,
  className,
}: ThemeLogoProps) {
  const { resolvedTheme } = useTheme();
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    if (resolvedTheme) {
      setSrc(resolvedTheme === "light" ? srcLight : srcDark);
    }
  }, [resolvedTheme, srcLight, srcDark]);

  if (!src) {
    return (
      <div
        className={cn("h-8 w-32 bg-muted", className)}
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn("h-8 w-auto", className)}
    />
  );
}

