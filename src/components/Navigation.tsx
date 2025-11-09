"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white z-50 border-b">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-2xl font-bold tracking-tight">ASCEND</span>
          <span className="text-sm">Education Foundation</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <li><Link href="/" className="text-orange-600">HOME</Link></li>
          <li><Link href="/#about" className="hover:text-orange-600 transition">ABOUT US</Link></li>
          <li><Link href="/#services" className="hover:text-orange-600 transition">WHAT WE DO</Link></li>
          <li><Link href="/projects" className="hover:text-orange-600 transition">PROJECTS</Link></li>
          <li><Link href="#events" className="hover:text-orange-600 transition">EVENTS</Link></li>
          <li><Link href="#contact" className="hover:text-orange-600 transition">CONTACT US</Link></li>
        </ul>

        <div className="flex items-center gap-4">
          <Link href="/donate" className="hidden md:block">
            <Button className="bg-orange-600 hover:bg-orange-700 rounded-full px-8">
              DONATE <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <ul className="container mx-auto px-6 py-4 space-y-4">
            <li><Link href="/" className="block text-orange-600" onClick={() => setMobileMenuOpen(false)}>HOME</Link></li>
            <li><Link href="/#about" className="block hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>ABOUT US</Link></li>
            <li><Link href="/#services" className="block hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>WHAT WE DO</Link></li>
            <li><Link href="/#projects" className="block hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>PROJECTS</Link></li>
            <li><Link href="#events" className="block hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>EVENTS</Link></li>
            <li><Link href="#contact" className="block hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>CONTACT US</Link></li>
            <li className="pt-4">
              <Link href="/donate" onClick={() => setMobileMenuOpen(false)}>
                <Button className="bg-orange-600 hover:bg-orange-700 rounded-full px-8 w-full">
                  DONATE <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
