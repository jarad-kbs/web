"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Instagram } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "Strategies", href: "#strategies", id: "strategies" },
  { name: "Philosophy", href: "#values", id: "values" },
  { name: "Service Areas", href: "#service-areas", id: "service-areas" },
  { name: "Contact", href: "#contact", id: "contact" },
];

const instagramUrl = "https://www.instagram.com/keystonebeaverstrategies/";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      for (const { id } of navLinks) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (rect && rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(id);
          return;
        }
      }
      if (window.scrollY < 100) setActiveSection("home");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <Image
            src="/Third Draft.svg"
            alt="Keystone Beaver Strategies"
            width={48}
            height={48}
            priority
          />
          <span className="hidden sm:block font-serif text-lg font-semibold text-gray-900 leading-tight">
            Keystone Beaver Strategies
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`text-sm font-medium transition-colors border-b-2 pb-1 ${
                  isActive
                    ? "text-gray-900 border-orange-500"
                    : "text-gray-600 border-transparent hover:text-orange-500"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-orange-500 transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-gray-700 hover:text-orange-500"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden px-4 pb-4 border-t border-gray-200">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-3 font-medium transition-colors ${
                activeSection === link.id ? "text-orange-500" : "text-gray-700 hover:text-orange-500"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 py-3 text-gray-600 hover:text-orange-500 transition-colors"
          >
            <Instagram className="w-5 h-5" />
            Instagram
          </Link>
        </nav>
      )}
    </header>
  );
}
