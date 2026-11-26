"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ExternalLink, LogOut } from "lucide-react";
import { logout } from "@/features/admin/logout";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
}

export function AdminMobileNav({
  items,
  userName,
  userEmail,
}: {
  items: NavItem[];
  userName: string;
  userEmail: string;
}) {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = React.useState<string | null>(null);
  const isOpen = openForPath === pathname;

  React.useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenForPath(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpenForPath(isOpen ? null : pathname)}
        aria-label={isOpen ? "Close admin menu" : "Open admin menu"}
        aria-expanded={isOpen}
        aria-controls="admin-mobile-drawer"
        className="flex size-11 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-[color:var(--surface-subtle)] text-foreground"
      >
        {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {isOpen && (
        <div
          id="admin-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation"
          className="fixed inset-0 top-16 z-[var(--z-overlay)] flex flex-col justify-between border-t border-border bg-background/95 p-6 backdrop-blur-xl"
        >
          <nav className="space-y-1.5" aria-label="Admin Mobile Links">
            {items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenForPath(null)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "min-h-11 flex items-center px-3.5 rounded-[var(--radius-sm)] text-base font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-border pt-4 space-y-4">
            <div className="text-xs">
              <p className="font-semibold text-foreground">{userName}</p>
              <p className="text-muted-foreground truncate">{userEmail}</p>
            </div>
            <div className="flex items-center justify-between">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
              >
                <span>View Site</span>
                <ExternalLink className="size-3" />
              </a>
              <form action={logout}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 text-xs text-destructive hover:underline cursor-pointer"
                >
                  <LogOut className="size-3" />
                  <span>Sign out</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
