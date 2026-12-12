
"use client";

import Link from "next/link";
import {
  Heart,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full overflow-hidden bg-[#1D382E] text-[#F5F0E6]">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:px-8 lg:py-16">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="w-full min-w-0">
            <Link href="/" className="mb-5 inline-flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C6A875] text-[#1D382E]">
                <Heart size={23} />
              </div>

              <span className="text-2xl font-bold tracking-tight">
                EventSphere
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-[#D5DED8]">
              Bringing communities together through meaningful events.
              Join hands, spread kindness and make a positive difference
              in society.
            </p>

            {/* Social Links */}
          <div className="mt-6 flex flex-wrap gap-3">
  {[
    { icon: FaFacebookF, href: "https://facebook.com" },
    { icon: FaInstagram, href: "https://instagram.com" },
    { icon: FaLinkedinIn, href: "https://linkedin.com" },
    { icon: FaYoutube, href: "https://youtube.com" },
  ].map((social, index) => (
    <a
      key={index}
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Social media"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#52665C] transition-all duration-300 hover:border-[#C6A875] hover:bg-[#C6A875] hover:text-[#1D382E]"
    >
      <social.icon size={17} />
    </a>
  ))}

  <a
    href="https://x.com"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="X"
    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#52665C] text-sm font-bold transition-all hover:border-[#C6A875] hover:bg-[#C6A875] hover:text-[#1D382E]"
  >
    X
  </a>
</div>
          </div>

          {/* Quick Links */}
          <div className="w-full min-w-0">
            <h3 className="mb-5 text-lg font-semibold text-[#C6A875]">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-[#D5DED8]">
              <li>
                <Link href="/" className="transition hover:text-[#C6A875]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/upcoming-events" className="transition hover:text-[#C6A875]">
                  Upcoming Events
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-[#C6A875]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#C6A875]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div className="w-full min-w-0">
            <h3 className="mb-5 text-lg font-semibold text-[#C6A875]">
              Community
            </h3>

            <ul className="space-y-3 text-sm text-[#D5DED8]">
              <li>
                <Link href="/create-event" className="transition hover:text-[#C6A875]">
                  Create Event
                </Link>
              </li>
              <li>
                <Link href="/manage-events" className="transition hover:text-[#C6A875]">
                  Manage Events
                </Link>
              </li>
              <li>
                <Link href="/joined-events" className="transition hover:text-[#C6A875]">
                  Joined Events
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-[#C6A875]">
                  Community Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="w-full min-w-0">
            <h3 className="mb-5 text-lg font-semibold text-[#C6A875]">
              Stay Connected
            </h3>

            <p className="mb-4 text-sm leading-6 text-[#D5DED8]">
              Subscribe to receive updates about upcoming events and
              community activities.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full min-w-0 overflow-hidden rounded-lg border border-[#52665C] bg-[#29463A]"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                aria-label="Email address"
                className="w-full min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-[#A7B5AC]"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="shrink-0 bg-[#C6A875] px-4 text-[#1D382E] transition hover:bg-[#D8BC8D]"
              >
                <ArrowUpRight size={20} />
              </button>
            </form>

            <div className="mt-5 space-y-3 text-sm text-[#D5DED8]">
              <p className="flex min-w-0 items-center gap-2 break-all">
                <Mail size={16} className="shrink-0 text-[#C6A875]" />
                support@eventsphere.com
              </p>

              <p className="flex items-center gap-2">
                <MapPin size={16} className="shrink-0 text-[#C6A875]" />
                Dhaka, Bangladesh
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#52665C] pt-7 text-center sm:mt-14 md:flex-row md:text-left">

          <p className="text-sm text-[#D5DED8]">
            © {new Date().getFullYear()} EventSphere. All rights reserved.
          </p>

          <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#D5DED8]">
            Made with
            <Heart size={15} className="fill-[#C6A875] text-[#C6A875]" />
            for a better community.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
