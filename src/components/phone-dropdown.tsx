"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, MessageSquare, ChevronDown } from "lucide-react";
import { profile } from "@/data/profile";

interface PhoneDropdownProps {
  className?: string;
  variant?: "icon" | "card";
}

const phoneNumber = profile.contact.phone.replace(/\s/g, "");

export function PhoneDropdown({ className = "", variant = "icon" }: PhoneDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggle = () => setIsOpen((prev) => !prev);

  const options = [
    { label: "Call", href: `tel:${phoneNumber}`, icon: Phone, external: false },
    { label: "WhatsApp", href: profile.contact.whatsapp, icon: MessageSquare, external: true },
    { label: "Viber", href: profile.contact.viber, icon: MessageSquare, external: true },
  ];

  if (variant === "card") {
    return (
      <div className={`relative ${className}`}>
        <button
          ref={buttonRef}
          type="button"
          aria-haspopup="true"
          aria-expanded={isOpen}
          aria-label="Phone options"
          onClick={toggle}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-lg bg-background border border-line hover:border-signal/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-signal/10 text-signal">
            <Phone className="h-5 w-5" />
          </span>
          <div className="text-left">
            <p className="font-mono text-xs text-ink-faint">Phone</p>
            <p className="text-sm font-medium text-ink hover:text-signal transition-colors">
              {profile.contact.phone}
            </p>
          </div>
          <ChevronDown
            className={`ml-auto h-4 w-4 text-ink-muted transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div
            ref={dropdownRef}
            className="absolute bottom-full left-0 right-0 mb-2 z-10 animate-in fade-in-0 zoom-in-95 duration-150"
            role="menu"
          >
            <div className="rounded-xl border border-line bg-surface p-1.5 shadow-lg">
              {options.map((opt) => (
                <a
                  key={opt.label}
                  href={opt.href}
                  target={opt.external ? "_blank" : undefined}
                  rel={opt.external ? "noopener noreferrer" : undefined}
                  role="menuitem"
                  className="flex w-full items-center gap-3 px-3 py-2 text-sm text-ink rounded-lg transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <opt.icon className="h-4 w-4 text-signal shrink-0" />
                  <span>{opt.label}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Phone options"
        onClick={toggle}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-faint transition-colors hover:bg-surface hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Phone className="h-4.5 w-4.5" />
      </button>

      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute bottom-full right-0 mb-2 z-10 animate-in fade-in-0 zoom-in-95 duration-150"
          role="menu"
        >
          <div className="rounded-xl border border-line bg-surface p-1.5 shadow-lg min-w-[140px]">
            {options.map((opt) => (
              <a
                key={opt.label}
                href={opt.href}
                target={opt.external ? "_blank" : undefined}
                rel={opt.external ? "noopener noreferrer" : undefined}
                role="menuitem"
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-ink rounded-lg transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <opt.icon className="h-4 w-4 text-signal shrink-0" />
                <span>{opt.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}