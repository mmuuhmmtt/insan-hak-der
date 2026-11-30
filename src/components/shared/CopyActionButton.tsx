"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyActionButtonProps {
  valueToCopy: string;
  defaultLabel?: string;
  copiedLabel?: string;
  announcementText?: string;
  variant?: "soft" | "primary" | "subtle";
  className?: string;
}

export function CopyActionButton({
  valueToCopy,
  defaultLabel = "Kopyala",
  copiedLabel = "Kopyalandı",
  announcementText = "Bilgi panoya kopyalandı",
  variant = "soft",
  className = "",
}: CopyActionButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(valueToCopy);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = valueToCopy;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const baseStyles =
    "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-green-accent/35 cursor-pointer";

  const variantStyles = copied
    ? "bg-brand-green text-white"
    : variant === "primary"
    ? "bg-brand-green text-white hover:bg-brand-green-hover"
    : variant === "subtle"
    ? "border border-border-subtle bg-white text-text-primary hover:bg-surface-neutral"
    : "bg-brand-green-soft text-brand-green-text hover:bg-brand-green hover:text-white";

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {copied ? (
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span>{copied ? copiedLabel : defaultLabel}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? announcementText : ""}
      </span>
    </>
  );
}
