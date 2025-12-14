import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, Twitter, Instagram } from 'lucide-react';
import logoImage from '@/assets/jiffpom-logo.jpeg';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Why JIFFPOM', href: '#why' },
  { label: 'Launch', href: '#launch' },
  { label: 'Community', href: '#social' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/90 backdrop-blur-lg border-b border-border/50' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <img
              src={logoImage}
              alt="JIFFPOM"
              className="w-10 h-10 rounded-full border-2 border-primary/30"
            />
            <span className="font-display text-xl font-bold text-gradient-gold hidden sm:block">
              JIFFPOM
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social Icons and CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://twitter.com/i/communities/2000248558352801981"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-card border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
              aria-label="Twitter"
            >
              <Twitter className="w-4 h-4 text-foreground" />
            </a>
            <a
              href="https://www.instagram.com/jiffpom"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-card border border-border/50 hover:border-christmas-red/50 hover:bg-christmas-red/10 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4 text-foreground" />
            </a>
            <a
              href="https://www.pump.fun/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary to-gold-light text-primary-foreground font-display font-semibold rounded-lg transition-all duration-300 hover:scale-105"
            >
              <ExternalLink className="w-4 h-4" />
              Buy Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden py-4 border-t border-border/50"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-3 pt-2">
                <a
                  href="https://twitter.com/i/communities/2000248558352801981"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border/50 text-foreground font-display font-semibold rounded-lg"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                  Twitter
                </a>
                <a
                  href="https://www.instagram.com/jiffpom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border/50 text-foreground font-display font-semibold rounded-lg"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                  Instagram
                </a>
              </div>
              <a
                href="https://www.pump.fun/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-gold-light text-primary-foreground font-display font-semibold rounded-lg mt-2"
              >
                <ExternalLink className="w-4 h-4" />
                Buy Now
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
