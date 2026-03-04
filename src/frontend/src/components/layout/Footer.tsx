import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Star } from "lucide-react";
import { WhatsAppIcon } from "../shared/WhatsAppButton";

const currentYear = new Date().getFullYear();
const hostname =
  typeof window !== "undefined"
    ? window.location.hostname
    : "trubondcleaningsydney.com";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* CTA Band */}
      <div className="teal-gradient py-10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
            Ready to Get Your Full Bond Back?
          </h2>
          <p className="text-white/90 mb-6 text-lg">
            Book your professional bond clean today. We guarantee your bond back
            — or we re-clean for free!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href="https://wa.me/61488841883"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-green-700 font-bold px-6 py-3 rounded-xl hover:bg-green-50 transition-colors shadow-lg"
              data-ocid="footer.whatsapp.link"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp: 0488 841 883
            </a>
            <Link
              to="/contact"
              className="flex items-center justify-center bg-navy hover:bg-navy-dark text-white font-bold px-6 py-3 rounded-xl transition-colors shadow-lg"
            >
              Get Free Quote Online
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img
                src="/assets/generated/tru-bond-cleaning-logo-transparent.dim_300x100.png"
                alt="Tru Bond Cleaning Sydney logo"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Sydney's most trusted bond cleaning specialists. We guarantee your
              full bond back — or we re-clean for free.
            </p>
            <div className="flex items-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="h-4 w-4 text-yellow-400 fill-yellow-400"
                />
              ))}
              <span className="text-white/80 text-sm ml-2">5.0 Rating</span>
            </div>
            <p className="text-white/50 text-xs">ABN: Available on request</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Contact Us", path: "/contact" },
                { label: "Free Quote", path: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-white/70 hover:text-teal text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">
              Our Services
            </h3>
            <ul className="space-y-2">
              {[
                {
                  label: "End of Lease Cleaning",
                  path: "/services/end-of-lease-cleaning",
                },
                { label: "Carpet Cleaning", path: "/services/carpet-cleaning" },
                { label: "Window Cleaning", path: "/services/window-cleaning" },
                { label: "Oven Cleaning", path: "/services/oven-cleaning" },
                {
                  label: "Move-In Cleaning",
                  path: "/services/move-in-cleaning",
                },
              ].map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.path}
                    className="text-white/70 hover:text-teal text-sm transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">
              Get In Touch
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/61488841883"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-white/70 hover:text-teal text-sm transition-colors group"
                  data-ocid="footer.whatsapp.link"
                >
                  <WhatsAppIcon className="h-4 w-4 mt-0.5 flex-shrink-0 text-green-400 group-hover:text-green-300" />
                  <span>
                    0488 841 883
                    <br />
                    <span className="text-xs text-white/50">
                      WhatsApp Available
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/70 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-teal" />
                <span>
                  Serving All Sydney Suburbs
                  <br />
                  <span className="text-xs text-white/50">NSW, Australia</span>
                </span>
              </li>
              <li className="flex items-start gap-2 text-white/70 text-sm">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-teal" />
                <span>
                  Available 7 Days a Week
                  <br />
                  <span className="text-xs text-white/50">
                    Including Public Holidays
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p>© {currentYear} Tru Bond Cleaning Sydney. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
