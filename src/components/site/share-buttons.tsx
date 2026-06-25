"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Linkedin, Facebook, Twitter, Link2, Check, Share2 } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  slug: string;
}

export function ShareButtons({ title, slug }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const url = typeof window !== "undefined"
    ? `${window.location.origin}/insights/${slug}`
    : `https://manala-inc.co.za/insights/${slug}`;

  const shareLinks = [
    {
      label: "Share on LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      label: "Share on Twitter/X",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: "Share on Facebook",
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs uppercase tracking-luxury text-stone flex items-center gap-1.5">
        <Share2 className="h-3 w-3" />
        Share
      </span>
      <div className="flex items-center gap-2">
        {shareLinks.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-stone hover:border-forest/30 hover:text-forest transition-colors"
          >
            <link.icon className="h-4 w-4" strokeWidth={1.5} />
          </motion.a>
        ))}
        <motion.button
          onClick={copyLink}
          aria-label="Copy link"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-stone hover:border-forest/30 hover:text-forest transition-colors"
        >
          {copied ? (
            <Check className="h-4 w-4 text-forest" strokeWidth={2} />
          ) : (
            <Link2 className="h-4 w-4" strokeWidth={1.5} />
          )}
        </motion.button>
      </div>
    </div>
  );
}
