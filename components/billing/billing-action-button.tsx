"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

type BillingActionButtonProps = {
  endpoint: "/api/stripe/checkout" | "/api/stripe/portal";
  label: string;
  variant?: "default" | "secondary" | "outline" | "ghost";
  className?: string;
};

export function BillingActionButton({
  endpoint,
  label,
  variant = "default",
  className,
}: BillingActionButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(endpoint, { method: "POST" });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      window.location.href = data.url;
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <Button
        variant={variant}
        className={className}
        onClick={handleClick}
        disabled={loading}
      >
        {loading ? "Redirecting…" : label}
      </Button>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
