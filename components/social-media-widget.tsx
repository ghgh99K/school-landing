"use client"

import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, Share2 } from "lucide-react"
import { useState } from "react"

export function SocialMediaWidget() {
  const [isExpanded, setIsExpanded] = useState(false)

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook", color: "hover:text-blue-600" },
    { icon: Instagram, href: "#", label: "Instagram", color: "hover:text-pink-600" },
    { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-sky-500" },
    { icon: Youtube, href: "#", label: "YouTube", color: "hover:text-red-600" },
    { icon: Mail, href: "mailto:info@school.com", label: "Email", color: "hover:text-primary" },
    { icon: Phone, href: "tel:+1234567890", label: "Phone", color: "hover:text-primary" },
  ]

  return (
    <div className="fixed right-6 bottom-6 z-50">
      <div className="relative">
        {/* Dropdown Menu */}
        <div
          className={`absolute bottom-16 right-0 bg-white rounded-2xl shadow-xl transition-all duration-300 overflow-hidden ${
            isExpanded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <div className="p-3 space-y-2">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/5 text-primary transition-all ${social.color} hover:scale-105 hover:bg-primary/10`}
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
                <span className="text-sm font-medium whitespace-nowrap">{social.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          onMouseEnter={() => setIsExpanded(true)}
          className={`flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg hover:scale-110 transition-all ${
            isExpanded ? "rotate-45" : ""
          }`}
          aria-label="Social Media"
        >
          <Share2 className="h-6 w-6" />
        </button>
      </div>

      {/* Overlay to close dropdown */}
      {isExpanded && (
        <div
          className="fixed inset-0 -z-10"
          onClick={() => setIsExpanded(false)}
          onMouseEnter={() => setIsExpanded(false)}
        />
      )}
    </div>
  )
}
