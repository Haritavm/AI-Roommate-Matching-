import React from "react";
import { Sparkles, Send, Linkedin, Twitter, Instagram } from "lucide-react";

const Footer = () => {
  // Using anchor tags for links as this is a self-contained component.
  // In a real app, you would use the Link component from your router (e.g., react-router-dom).
  const platformLinks = [
    { name: "Find a Roommate", href: "#" },
    { name: "Explore Verified Homes", href: "#" },
    { name: "For Co-Living Operators", href: "#" },
    { name: "How It Works", href: "#" },
  ];

  const companyLinks = [
    { name: "About Us", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Press", href: "#" },
    { name: "Community Guidelines", href: "#" },
  ];

  const resourcesLinks = [
    { name: "Help Center & FAQ", href: "#" },
    { name: "Safety Tips", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Contact Us", href: "#" },
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: <Linkedin className="h-6 w-6" />, href: "#" },
    { name: "Twitter", icon: <Twitter className="h-6 w-6" />, href: "#" },
    { name: "Instagram", icon: <Instagram className="h-6 w-6" />, href: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-white font-sans">
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Column 1: Brand and Newsletter */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center space-x-2 mb-4">
              <Sparkles className="h-8 w-8 text-purple-400" />
              <span className="text-2xl font-bold">VoiceMatch</span>
            </a>
            <p className="text-gray-400 mb-6 max-w-sm">
              The future of co-living. Find your vibe, find your home, and build
              lasting connections.
            </p>
            <h3 className="font-semibold mb-2 text-gray-200">
              Stay updated on new homes
            </h3>
            <form
              className="flex items-center"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 text-gray-900 bg-white border border-transparent rounded-l-md focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-r-md transition-colors"
                aria-label="Subscribe to newsletter"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Column 2: Platform Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-400 mb-4">
              Platform
            </h3>
            <ul className="space-y-3">
              {platformLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white hover:underline transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-400 mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white hover:underline transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-gray-400 mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {resourcesLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white hover:underline transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} VoiceMatch by Builthy Her. All
            rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-500 hover:text-white transition-colors"
                >
                  <span className="sr-only">{social.name}</span>
                  {social.icon}
                </a>
              ))}
            </div>
            <div className="flex space-x-4 text-sm text-gray-500">
              <a href="#" className="hover:text-white hover:underline">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white hover:underline">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
