import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface RestaurantLinkProps {
  href: string | null;
  children: ReactNode;
  variant?: "default" | "outline";
  className?: string;
  pendingTitle?: string;
}

export function RestaurantLink({ href, children, variant = "outline", className, pendingTitle }: RestaurantLinkProps) {
  if (!href) {
    return (
      <span title={pendingTitle} className="inline-flex">
        <Button variant={variant} className={className} disabled>{children}</Button>
      </span>
    );
  }

  return (
    <Button asChild variant={variant} className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    </Button>
  );
}