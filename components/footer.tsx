
import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0C1A2A] text-white">
      <div className="container">
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-[#FFC94D] rounded-md flex items-center justify-center">
                <span className="text-[#0C1A2A] font-bold text-xl">PK</span>
              </div>
              <span className="text-white font-bold text-xl">Property Kuya</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your guide to buying property abroad—with confidence, culture, and care.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h4 className="font-semibold mb-4 text-[#FFC94D]">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/how-it-works" className="text-gray-300 hover:text-[#FFC94D] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="text-gray-300 hover:text-[#FFC94D] transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/why-property-kuya" className="text-gray-300 hover:text-[#FFC94D] transition-colors">
                  Why Property Kuya
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-300 hover:text-[#FFC94D] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-1">
            <h4 className="font-semibold mb-4 text-[#FFC94D]">Contact</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#FFC94D]" />
                <span className="text-gray-300">+63 931 014 1550</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#FFC94D]" />
                <span className="text-gray-300">propertykuya@gmail.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#FFC94D] mt-1" />
                <span className="text-gray-300">Los Angeles, CA</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="md:col-span-1">
            <h4 className="font-semibold mb-4 text-[#FFC94D]">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=61578940075147"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-[#FFC94D] rounded-full flex items-center justify-center hover:bg-[#FF6859] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-[#0C1A2A]" />
              </a>
              <a
                href="https://www.instagram.com/propertykuya/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-[#FFC94D] rounded-full flex items-center justify-center hover:bg-[#FF6859] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-[#0C1A2A]" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[#FFC94D] rounded-full flex items-center justify-center hover:bg-[#FF6859] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-[#0C1A2A]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Property Kuya. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/get-started" className="text-gray-400 hover:text-[#FFC94D] text-sm transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
