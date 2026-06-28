"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PremiumLogoProps {
  variant?: "navbar" | "footer" | "hero" | "card";
  scrolled?: boolean;
  className?: string;
}

/**
 * Premium Logo Component
 * Renders the new Manala & Co 3D architectural mark with serif wordmark
 * Supports multiple size variants for different contexts
 */
export function PremiumLogo({ variant = "navbar", scrolled = false, className }: PremiumLogoProps) {
  const logoUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/manala%20and%20co%20logo-KXdxElY6PEZaNaXcMHnPLCdwxctVoP.png";

  // Size and spacing configurations per variant
  const configs = {
    navbar: {
      width: scrolled ? 110 : 130,
      height: scrolled ? 22 : 26,
      containerGap: scrolled ? "gap-1.5" : "gap-2",
      mobileWidth: 100,
      mobileHeight: 20,
    },
    footer: {
      width: 200,
      height: 40,
      containerGap: "gap-3",
    },
    hero: {
      width: 280,
      height: 70,
      containerGap: "gap-4",
    },
    card: {
      width: 180,
      height: 45,
      containerGap: "gap-2.5",
    },
  };

  const config = configs[variant];

  return (
    <Link
      href="/"
      aria-label="Manala & Co Incorporated - Premium Legal Counsel"
      className={cn(
        "group flex items-center transition-all duration-300 hover:opacity-90",
        config.containerGap,
        className
      )}
    >
      <div className="relative flex-shrink-0">
        <Image
          src={logoUrl}
          alt="Manala & Co Logo"
          width={config.width}
          height={config.height}
          priority
          className={cn(
            "object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-lg rounded-lg",
            variant === "navbar" && "hover:drop-shadow-xl md:rounded-lg rounded-md",
            variant === "footer" && "rounded-lg",
            variant === "hero" && "rounded-xl",
            variant === "card" && "rounded-lg"
          )}
          sizes={`(max-width: 640px) ${config.mobileWidth || config.width * 0.75}px, (max-width: 768px) ${config.width * 0.85}px, ${config.width}px`}
        />
      </div>
    </Link>
  );
}

/**
 * Logo Icon Only - For compact navbar/header contexts
 */
export function LogoIconOnly({ className }: { className?: string }) {
  const logoUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/manala%20and%20co%20logo-KXdxElY6PEZaNaXcMHnPLCdwxctVoP.png";

  return (
    <Link
      href="/"
      aria-label="Manala & Co Incorporated - Home"
      className="group flex-shrink-0 transition-transform duration-300 hover:scale-105"
    >
      <div className="relative">
        <Image
          src={logoUrl}
          alt="Manala & Co"
          width={56}
          height={56}
          priority
          className={cn(
            "object-contain drop-shadow-md group-hover:drop-shadow-lg transition-shadow duration-300",
            className
          )}
        />
      </div>
    </Link>
  );
}
