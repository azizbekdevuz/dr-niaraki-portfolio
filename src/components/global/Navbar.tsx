"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Book, Award, FileText, Send, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const NAV_ROUTES = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/research", label: "Research", icon: Book },
  { href: "/publications", label: "Publications", icon: FileText },
  { href: "/patents", label: "Patents", icon: Award },
  { href: "/contact", label: "Contact", icon: Send },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        bg-gradient-to-b from-black/70 to-transparent
        backdrop-blur-xl border-b border-blue-500/20
        ${isScrolled ? "shadow-lg" : "shadow-none"}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <span className="text-xl font-bold text-gradient-primary">
              Dr. Sadeghi-Niaraki
            </span>
          </Link>

          <button
            className="md:hidden p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 border border-blue-500/30 shadow-lg bg-blue-900/60"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-7 h-7 text-blue-200" />
            ) : (
              <Menu className="w-7 h-7 text-blue-200" />
            )}
          </button>

          <div className="hidden md:flex space-x-4">
            {NAV_ROUTES.map((route) => {
              const Icon = route.icon;
              const isActive = pathname === route.href;

              return (
                <Link key={route.href} href={route.href}>
                  <div
                    className={`
                      relative flex items-center px-4 py-2 rounded-xl transition-all duration-300 font-medium
                      ${
                        isActive
                          ? "bg-gradient-to-r from-blue-600/80 to-purple-600/80 text-white shadow-lg"
                          : "hover:bg-blue-900/30 hover:text-blue-200 text-blue-200"
                      }
                    `}
                  >
                    <Icon className="mr-2 w-5 h-5" />
                    {route.label}
                    {isActive && (
                      <div className="absolute left-2 right-2 -bottom-1 h-1 rounded-full bg-gradient-to-r from-blue-300 to-purple-300 shadow-lg" />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 backdrop-blur-xl border-b border-blue-500/20 shadow-2xl rounded-b-2xl overflow-hidden bg-gradient-to-b from-black/95 via-blue-900/90 to-black/95">
            {NAV_ROUTES.map((route) => {
              const Icon = route.icon;
              const isActive = pathname === route.href;

              return (
                <Link key={route.href} href={route.href}>
                  <div
                    className={`
                      flex items-center p-5 border-b border-blue-500/10 font-semibold text-lg transition-all
                      ${
                        isActive
                          ? "bg-gradient-to-r from-blue-700/60 to-purple-700/60 text-white"
                          : "hover:bg-blue-900/40 hover:text-blue-200 text-blue-200"
                      }
                    `}
                  >
                    <Icon className="mr-4 w-6 h-6" />
                    {route.label}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}

