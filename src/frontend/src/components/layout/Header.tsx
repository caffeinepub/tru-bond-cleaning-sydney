import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "../shared/WhatsAppButton";

const services = [
  {
    label: "End of Lease Cleaning",
    path: "/services/end-of-lease-cleaning",
    ocid: "nav.services.end_of_lease.link",
  },
  {
    label: "Carpet Cleaning",
    path: "/services/carpet-cleaning",
    ocid: "nav.services.carpet.link",
  },
  {
    label: "Window Cleaning",
    path: "/services/window-cleaning",
    ocid: "nav.services.window.link",
  },
  {
    label: "Oven Cleaning",
    path: "/services/oven-cleaning",
    ocid: "nav.services.oven.link",
  },
  {
    label: "Move-In Cleaning",
    path: "/services/move-in-cleaning",
    ocid: "nav.services.move_in.link",
  },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-navy shadow-lg py-2"
          : "bg-navy/95 backdrop-blur-sm py-3",
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            data-ocid="nav.home.link"
          >
            <img
              src="/assets/generated/tru-bond-cleaning-logo-transparent.dim_300x100.png"
              alt="Tru Bond Cleaning Sydney logo"
              className="h-10 w-auto object-contain brightness-0 invert"
            />
            <span className="sr-only">Tru Bond Cleaning Sydney</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className="px-4 py-2 text-white/90 hover:text-white font-medium text-sm transition-colors rounded-md hover:bg-white/10"
              data-ocid="nav.home.link"
            >
              Home
            </Link>

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1 px-4 py-2 text-white/90 hover:text-white font-medium text-sm transition-colors rounded-md hover:bg-white/10"
                data-ocid="nav.services.link"
                aria-haspopup="true"
                aria-expanded={isServicesOpen}
              >
                Services
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    isServicesOpen && "rotate-180",
                  )}
                />
              </button>
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-card-hover border border-border overflow-hidden">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-3 text-sm text-foreground hover:bg-teal-light hover:text-navy font-medium transition-colors border-b border-border last:border-0"
                      data-ocid={service.ocid}
                      onClick={() => setIsServicesOpen(false)}
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/about"
              className="px-4 py-2 text-white/90 hover:text-white font-medium text-sm transition-colors rounded-md hover:bg-white/10"
              data-ocid="nav.about.link"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="px-4 py-2 text-white/90 hover:text-white font-medium text-sm transition-colors rounded-md hover:bg-white/10"
              data-ocid="nav.contact.link"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Us
            </a>
            <Button
              asChild
              className="bg-teal hover:bg-teal-dark text-white font-semibold px-5 py-2 rounded-lg shadow-teal"
              data-ocid="nav.quote.primary_button"
            >
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-navy border-t border-white/10 px-4 pb-4 pt-2">
          <nav className="flex flex-col gap-1">
            <Link
              to="/"
              className="flex items-center gap-2 px-4 py-3 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMenuOpen(false)}
              data-ocid="nav.home.link"
            >
              <Sparkles className="h-4 w-4 text-teal" />
              Home
            </Link>

            <button
              type="button"
              className="flex items-center justify-between px-4 py-3 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
              data-ocid="nav.services.link"
            >
              <span>Services</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  isMobileServicesOpen && "rotate-180",
                )}
              />
            </button>

            {isMobileServicesOpen && (
              <div className="pl-4 flex flex-col gap-1">
                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="px-4 py-2 text-white/80 text-sm font-medium rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    data-ocid={service.ocid}
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            )}

            <Link
              to="/about"
              className="px-4 py-3 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMenuOpen(false)}
              data-ocid="nav.about.link"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="px-4 py-3 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMenuOpen(false)}
              data-ocid="nav.contact.link"
            >
              Contact
            </Link>

            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-white/10">
              <a
                href="https://wa.me/61488841883"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
              <Link
                to="/contact"
                className="flex items-center justify-center bg-teal hover:bg-teal-dark text-white px-4 py-3 rounded-lg font-semibold transition-colors"
                onClick={() => setIsMenuOpen(false)}
                data-ocid="nav.quote.primary_button"
              >
                Get a Free Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
