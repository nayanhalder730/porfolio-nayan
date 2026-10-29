"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import type { Profile } from "@/types";
import { SocialLinks } from "@/components/ui/social-links";
import { primaryNav } from "./navigation";

interface MobileMenuProps {
  readonly profile: Profile;
}

export function MobileMenu({ profile }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (desktopQuery.matches) setOpen(false);
    };

    desktopQuery.addEventListener("change", onChange);
    return () => desktopQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const getFocusable = () => {
      const items: HTMLElement[] = [];

      if (buttonRef.current) {
        items.push(buttonRef.current);
      }

      panelRef.current
        ?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
        .forEach((element) => items.push(element));

      return items;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const items = getFocusable();

      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const activeIsInside = active ? items.includes(active) : false;

      if (event.shiftKey && (active === first || !activeIsInside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !activeIsInside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const firstLink = panelRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-violet-400/30 hover:text-white"
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Menu className="size-5" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <div
          ref={panelRef}
          id="mobile-nav"
          className="animate-fade-in absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/5 bg-[#08080c] shadow-2xl shadow-black/40 sm:h-[calc(100dvh-4.5rem)]"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto w-full max-w-6xl px-5 py-4 sm:px-8"
          >
            <ul className="space-y-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-base text-zinc-300 transition hover:bg-white/[0.05] hover:text-white"
                  >
                    {item.label}
                    <ArrowUpRight
                      className="size-4 text-zinc-600"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-3 border-t border-white/5 pt-4">
              <a
                href={`mailto:${profile.email}`}
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-4 py-3 text-sm font-medium text-white"
              >
                <Mail className="size-4" aria-hidden="true" />
                Email me
              </a>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                  Find me
                </span>
                <SocialLinks socials={profile.socials} />
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
