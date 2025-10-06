"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt="School Logo" width={60} height={60} className="h-14 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="#about" className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
            About
          </Link>
          <Link
            href="#programs"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            Programs
          </Link>
          <Link
            href="#facilities"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            Facilities
          </Link>
          <Link
            href="#admissions"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            Admissions
          </Link>
          <Link href="#contact" className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
            Contact
          </Link>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Apply Now</Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-6">
            <Link
              href="#about"
              className="text-sm font-medium text-foreground/80"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="#programs"
              className="text-sm font-medium text-foreground/80"
              onClick={() => setMobileMenuOpen(false)}
            >
              Programs
            </Link>
            <Link
              href="#facilities"
              className="text-sm font-medium text-foreground/80"
              onClick={() => setMobileMenuOpen(false)}
            >
              Facilities
            </Link>
            <Link
              href="#admissions"
              className="text-sm font-medium text-foreground/80"
              onClick={() => setMobileMenuOpen(false)}
            >
              Admissions
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium text-foreground/80"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Apply Now</Button>
          </div>
        </div>
      )}
    </header>
  )
}
