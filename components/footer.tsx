import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src="/logo.svg" alt="School Logo" width={60} height={60} className="mb-4 h-14 w-auto" />
            <p className="mb-4 text-pretty text-sm leading-relaxed text-muted-foreground">
              Empowering students to become confident, creative, and compassionate leaders of tomorrow.
            </p>
            <div className="flex gap-3">
              <Link
                href="#"
                className="rounded-lg bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="rounded-lg bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20"
              >
                <Twitter className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="rounded-lg bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="rounded-lg bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="rounded-lg bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20"
              >
                <Youtube className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Quick Links</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link href="#about" className="text-muted-foreground transition-colors hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#programs" className="text-muted-foreground transition-colors hover:text-primary">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="#facilities" className="text-muted-foreground transition-colors hover:text-primary">
                  Facilities
                </Link>
              </li>
              <li>
                <Link href="#admissions" className="text-muted-foreground transition-colors hover:text-primary">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-muted-foreground transition-colors hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Resources</h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  Parent Portal
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  Student Portal
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  Calendar
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  News & Events
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground transition-colors hover:text-primary">
                  Career Opportunities
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Contact Info</h3>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>123 Education Street</li>
              <li>City, State 12345</li>
              <li>Country</li>
              <li className="mt-2">Phone: +1 (555) 123-4567</li>
              <li>Email: info@school.edu</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} School Name. All rights reserved. |{" "}
            <Link href="#" className="hover:text-primary">
              Privacy Policy
            </Link>{" "}
            |{" "}
            <Link href="#" className="hover:text-primary">
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
