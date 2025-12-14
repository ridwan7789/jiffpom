import { motion } from 'framer-motion';
import { Twitter, Instagram, ExternalLink } from 'lucide-react';
import logoImage from '@/assets/jiffpom-logo.jpeg';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-card/50 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Brand */}
          <motion.div 
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src={logoImage}
              alt="JIFFPOM"
              className="w-12 h-12 rounded-full border-2 border-primary/30"
            />
            <div>
              <h3 className="font-display text-xl font-bold text-gradient-gold">JIFFPOM</h3>
              <p className="text-muted-foreground text-sm">Global Meme Legend on Solana</p>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5 text-foreground" />
            </a>
            <a
              href="https://instagram.com/jiffpom"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center hover:border-christmas-red/50 hover:bg-christmas-red/10 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 text-foreground" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
              aria-label="pump.fun"
            >
              <ExternalLink className="w-5 h-5 text-foreground" />
            </a>
          </motion.div>

          {/* Copyright */}
          <motion.div 
            className="text-center md:text-right"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground text-sm">
              © 2024 JIFFPOM. All rights reserved.
            </p>
            <p className="text-muted-foreground/60 text-xs mt-1">
              Not affiliated with the official JIFFPOM brand.
            </p>
          </motion.div>
        </div>

        {/* Festive decoration */}
        <div className="mt-8 text-center">
          <span className="text-2xl">🎄</span>
          <span className="mx-2 text-muted-foreground">•</span>
          <span className="text-2xl">🐕</span>
          <span className="mx-2 text-muted-foreground">•</span>
          <span className="text-2xl">🎁</span>
          <span className="mx-2 text-muted-foreground">•</span>
          <span className="text-2xl">❄️</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
