"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Laptop } from "lucide-react";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!mounted) {
    return (
      <div
        className={cn(
          "size-11 rounded-[var(--radius-sm)] border border-border bg-[color:var(--surface-subtle)]",
          className
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className={cn("relative inline-block", className)} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle theme"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="flex size-11 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-[color:var(--surface-subtle)] text-foreground transition-colors [@media(hover:hover)]:hover:bg-[color:var(--surface-hover)]"
      >
        {theme === "dark" ? (
          <Moon className="size-4 text-foreground" />
        ) : theme === "light" ? (
          <Sun className="size-4 text-foreground" />
        ) : (
          <Laptop className="size-4 text-foreground" />
        )}
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Color theme"
          className="absolute right-0 mt-2 z-[var(--z-overlay)] w-36 rounded-[var(--radius-sm)] border border-border bg-popover p-1.5 shadow-[var(--shadow-lg)] backdrop-blur-md"
        >
          {[
            { id: "light", label: "Light", Icon: Sun },
            { id: "dark", label: "Dark", Icon: Moon },
            { id: "system", label: "System", Icon: Laptop },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              role="menuitemradio"
              aria-checked={theme === id}
              onClick={() => {
                setTheme(id);
                setIsOpen(false);
              }}
              className={cn(
                "flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm transition-colors",
                theme === id
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-foreground [@media(hover:hover)]:hover:bg-muted"
              )}
            >
              <Icon className="size-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
