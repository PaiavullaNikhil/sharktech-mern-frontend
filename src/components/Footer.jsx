import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="container-custom py-8 sm:py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8">
          <div className="text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2 sm:gap-2.5 justify-center md:justify-start mb-2 sm:mb-3 bg-transparent hover:bg-transparent">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-base sm:text-lg">C</span>
              </div>
              <span className="font-bold text-lg sm:text-xl text-white" style={{ fontFamily: "var(--font-family-display)" }}>
                code<span className="text-amber-500">craft</span>
              </span>
            </a>
            <p className="text-gray-400 text-xs sm:text-sm">
              Crafting exceptional software solutions for modern businesses.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-xs sm:text-sm text-gray-400 hover:text-amber-400 transition-colors bg-transparent hover:bg-transparent"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/10 mt-6 sm:mt-8 pt-4 sm:pt-6">
          <p className="text-center text-xs sm:text-sm text-gray-500">
            © {currentYear} CodeCraft. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
