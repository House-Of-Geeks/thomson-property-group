import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";

const quickLinks = [
  { label: "Buy", href: "/off-market" },
  { label: "Sell", href: "/sell" },
  { label: "Rent", href: "/rentals" },
  { label: "Off-Market Properties", href: "/off-market" },
  { label: "House & Land", href: "/house-and-land" },
  { label: "Recently Sold", href: "/sold" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const suburbs = [
  { label: "Burpengary", href: "/suburbs/burpengary" },
  { label: "Caboolture", href: "/suburbs/caboolture" },
  { label: "Narangba", href: "/suburbs/narangba" },
  { label: "Morayfield", href: "/suburbs/morayfield" },
  { label: "Deception Bay", href: "/suburbs/deception-bay" },
  { label: "North Lakes", href: "/suburbs/north-lakes" },
];

const services = [
  { label: "Property Appraisals", href: "/contact?type=appraisal" },
  { label: "Selling Your Home", href: "/sell" },
  { label: "Property Management", href: "/rentals" },
  { label: "Off-Market Sales", href: "/off-market" },
  { label: "House & Land Packages", href: "/house-and-land" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/ThomsonPropertyGroup/",
    icon: FaFacebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/thomsonpropertygroup/",
    icon: FaInstagram,
  },
  {
    label: "X / Twitter",
    href: "https://x.com/ThomsonGroup",
    icon: FaXTwitter,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Thomsonpropertygroup",
    icon: FaYoutube,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Top: logo + tagline */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Thomson Property Group"
                width={200}
                height={53}
                className="w-[180px] h-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-3 text-[#9B9898] text-sm tracking-wide">
              The Family Name You Can Trust
            </p>
          </div>
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#07BAD1] hover:text-white transition-colors duration-200"
              >
                <s.icon className="w-4.5 h-4.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pt-10">
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#9B9898] hover:text-[#07BAD1] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Suburbs */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Suburbs We Service
            </h3>
            <ul className="space-y-3">
              {suburbs.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#9B9898] hover:text-[#07BAD1] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#9B9898] hover:text-[#07BAD1] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm text-[#9B9898]">
              <li>
                <span className="block text-white text-xs font-semibold uppercase tracking-wider mb-1">
                  Phone
                </span>
                <a
                  href="tel:0421992381"
                  className="hover:text-[#07BAD1] transition-colors"
                >
                  0421 992 381
                </a>
              </li>
              <li>
                <span className="block text-white text-xs font-semibold uppercase tracking-wider mb-1">
                  Email
                </span>
                <a
                  href="mailto:info@thomsonpropertygroup.com.au"
                  className="hover:text-[#07BAD1] transition-colors break-all"
                >
                  info@thomsonpropertygroup.com.au
                </a>
              </li>
              <li>
                <span className="block text-white text-xs font-semibold uppercase tracking-wider mb-1">
                  Office
                </span>
                <p>Burpengary, QLD 4505</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#9B9898]">
            &copy; {currentYear} Thomson Property Group. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-[#9B9898]">
            <Link
              href="/privacy"
              className="hover:text-[#07BAD1] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/20">|</span>
            <Link
              href="/terms"
              className="hover:text-[#07BAD1] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
