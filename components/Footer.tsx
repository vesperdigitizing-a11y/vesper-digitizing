"use client";

import OptimizedImage from "./OptimizedImage";
import {
  Mail,
  Phone,
  Clock,
  MapPin,
  Facebook,
  Instagram,
  Threads,
  TikTok,
  Youtube,
} from "./icons";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Store", href: "/store" },
  { label: "Contact Us", href: "/contact" },
];

const SERVICES = [
  { name: "Left Chest Logos", href: "/services?category=left-chest" },
  { name: "Cap Digitizing", href: "/services?category=cap-digitizing" },
  { name: "Jacket Back", href: "/services?category=jacket-back" },
  { name: "3D Puff Digitizing", href: "/services?category=3d-puff" },
  { name: "Applique Digitizing", href: "/services?category=applique" },
  { name: "Custom Patches", href: "/patches" },
  { name: "Vector Art", href: "/vectors" },
  { name: "Custom Embroidery", href: "/services" },
];

const HELP_LINKS = [
  { label: "FAQs", href: "/contact#faq" },
  { label: "How It Works", href: "/services#process" },
  { label: "Payment Methods", href: "/contact#payment" },
  { label: "Shipping & Delivery", href: "/store#shipping" },
  { label: "Return Policy", href: "/terms-and-conditions#returns" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const SOCIALS = [
  {
    Icon: Facebook,
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61584633009301",
  },
  {
    Icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=4spjm4i",
  },
  {
    Icon: Threads,
    label: "Threads",
    href: "https://www.threads.com/@vesperdigitizing?invite=0",
  },
  { Icon: TikTok, label: "TikTok", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#1a1a1a] text-white"
    >
      {/* Decorative top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c8102e]/50 to-transparent" />

      {/* Background pattern */}
      <div
        aria-hidden
        className="dark-dots pointer-events-none absolute inset-0 opacity-50"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* 1. Brand + tagline + socials */}
          <div className="lg:col-span-3 flex flex-col justify-start">
            {/* -mb-4 lagane se extra gap khatam ho jayega */}
            <div className="-mt-3 sm:-mt-4 -mb-3 sm:-mb-4">
              <OptimizedImage
                src="/images/LogoTransparent.webp"
                alt="Vesper Digitizing"
                width={805}
                height={310}
                sizes="(min-width: 640px) 190px, 150px"
                className="h-14 w-auto object-contain brightness-0 invert sm:h-18 relative right-6 top-[-15px] block"
              />
            </div>

            {/* mt-1 / mt-0 se text perfectly place ho jayega */}
            <p className="mt-0 max-w-xs text-sm leading-relaxed text-white/70">
              We provide premium quality digitizing services with fast delivery
              and unbeatable customer support.
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              {SOCIALS.map(({ Icon, label, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${label}`}
                  className="group flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:scale-110 hover:bg-[#c8102e] hover:shadow-[0_4px_12px_-4px_rgba(200,16,46,0.5)] focus:outline-none focus:ring-2 focus:ring-[#c8102e]/50"
                >
                  <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/90 mb-4 leading-none">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center text-sm text-white/70 transition-all duration-300 hover:text-[#c8102e] hover:translate-x-1 focus:outline-none focus:text-[#c8102e]"
                  >
                    <span className="flex items-center w-0 opacity-0 transition-all duration-300 group-hover:w-3.5 group-hover:opacity-100">
                      <span className="h-px w-2.5 bg-[#c8102e]" />
                    </span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Services */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/90 mb-4 leading-none">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    className="group inline-flex items-center text-sm text-white/70 transition-all duration-300 hover:text-[#c8102e] hover:translate-x-1 focus:outline-none focus:text-[#c8102e]"
                  >
                    <span className="flex items-center w-0 opacity-0 transition-all duration-300 group-hover:w-3.5 group-hover:opacity-100">
                      <span className="h-px w-2.5 bg-[#c8102e]" />
                    </span>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Help & Support */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/90 mb-4 leading-none">
              Help &amp; Support
            </h3>
            <ul className="space-y-2.5">
              {HELP_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center text-sm text-white/70 transition-all duration-300 hover:text-[#c8102e] hover:translate-x-1 focus:outline-none focus:text-[#c8102e]"
                  >
                    <span className="flex items-center w-0 opacity-0 transition-all duration-300 group-hover:w-3.5 group-hover:opacity-100">
                      <span className="h-px w-2.5 bg-[#c8102e]" />
                    </span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. Contact Us Section */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/90 mb-4 leading-none">
              Contact Us
            </h3>

            <ul className="space-y-3 text-sm text-white/70">
              {/* Email */}
              <li className="group flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#c8102e] transition-transform duration-300 group-hover:scale-110" />
                <a
                  href="mailto:support@vesperdigitizing.com"
                  className="whitespace-nowrap transition-colors duration-300 hover:text-[#c8102e] focus:outline-none focus:text-[#c8102e]"
                >
                  support@vesperdigitizing.com
                </a>
              </li>

              {/* Contact Email */}
              <li className="group flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#c8102e] transition-transform duration-300 group-hover:scale-110" />
                <a
                  href="mailto:contact@vesperdigitizing.com"
                  className="whitespace-nowrap transition-colors duration-300 hover:text-[#c8102e] focus:outline-none focus:text-[#c8102e]"
                >
                  contact@vesperdigitizing.com
                </a>
              </li>

              {/* Phone */}
              <li className="group flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#c8102e] transition-transform duration-300 group-hover:scale-110" />
                <span className="space-y-0.5">
                  <a
                    href="tel:+923092031857"
                    className="block transition-colors duration-300 hover:text-[#c8102e] focus:outline-none focus:text-[#c8102e]"
                  >
                    0309 2031857
                  </a>
                  <a
                    href="tel:+12136358095"
                    className="block transition-colors duration-300 hover:text-[#c8102e] focus:outline-none focus:text-[#c8102e]"
                  >
                    +1 (213) 635-8095
                  </a>
                </span>
              </li>

              {/* Business Hours */}
              <li className="group flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#c8102e] transition-transform duration-300 group-hover:scale-110" />
                <span className="leading-relaxed">
                  Mon - Sat: 9:00 AM - 7:00 PM
                  <br />
                  Sunday: Closed
                </span>
              </li>

              {/* Location */}
              <li className="group flex items-start gap-3 pt-2 border-t border-white/10">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c8102e] transition-transform duration-300 group-hover:scale-110" />
                <div className="leading-relaxed">
                  <p className="font-medium text-white/90">Head Office</p>
                  <p className="text-sm text-white/60 mt-0.5">
                    1901 Avenue of the Stars, Suite 2000
                  </p>
                  <p className="text-sm text-white/60">
                    Los Angeles, CA 90067, USA
                  </p>

                  <a
                    href="https://maps.google.com/?q=1901+Avenue+of+the+Stars+Suite+2000+Los+Angeles+CA+90067"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-[#c8102e] hover:text-[#a30d24] transition-colors duration-300 focus:outline-none focus:underline"
                  >
                    View on Google Maps
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/60 order-2 sm:order-1">
            © 2026 Vesper Digitizing. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/60 order-1 sm:order-2">
            <a
              href="/privacy-policy"
              className="transition-colors duration-300 hover:text-white focus:outline-none focus:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              className="transition-colors duration-300 hover:text-white focus:outline-none focus:text-white"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
