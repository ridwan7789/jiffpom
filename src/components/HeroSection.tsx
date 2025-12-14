import { motion } from 'framer-motion';
import { ExternalLink, Twitter, Instagram } from 'lucide-react';
import heroImage from '@/assets/jiffpom-hero.jpeg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-primary/30 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-christmas-green animate-pulse" />
              <span className="text-sm text-muted-foreground">Live on Solana</span>
            </motion.div>

            <motion.h1 
              className="font-display text-6xl md:text-7xl lg:text-8xl font-black mb-6 text-gradient-gold text-shadow-glow"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              JIFFPOM
            </motion.h1>

            <motion.p 
              className="text-xl md:text-2xl text-foreground/90 mb-8 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Global Meme Legend Enters Solana
            </motion.p>

            <motion.p 
              className="text-muted-foreground text-lg mb-10 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              The most iconic dog on the internet is now a community-driven meme token. No presale. No VCs. Just pure meme power.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <a
                href="#"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-gold-light text-primary-foreground font-display font-bold rounded-xl transition-all duration-300 hover:scale-105 glow-gold animate-glow-pulse"
              >
                <ExternalLink className="w-5 h-5" />
                Launch on pump.fun
              </a>
              <a
                href="#"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-card border-2 border-primary/40 text-foreground font-display font-semibold rounded-xl transition-all duration-300 hover:border-primary hover:bg-primary/10"
              >
                <Twitter className="w-5 h-5" />
                Join X Community
              </a>
              <a
                href="#"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-secondary to-christmas-red text-secondary-foreground font-display font-semibold rounded-xl transition-all duration-300 hover:scale-105 glow-red"
              >
                <Instagram className="w-5 h-5" />
                Follow Instagram
              </a>
            </motion.div>
          </motion.div>

          {/* Right - Hero Image */}
          <motion.div 
            className="flex-1 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl animate-pulse-glow" />
              <motion.img 
                src={heroImage}
                alt="JIFFPOM - The Cutest Meme Token"
                className="relative w-[400px] md:w-[500px] h-auto rounded-3xl shadow-2xl border-2 border-primary/30"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Floating elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-16 h-16 bg-christmas-red rounded-full flex items-center justify-center text-2xl shadow-lg"
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                🎄
              </motion.div>
              <motion.div 
                className="absolute -bottom-4 -left-4 w-14 h-14 bg-primary rounded-full flex items-center justify-center text-xl shadow-lg"
                animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                🎁
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <motion.div 
            className="w-1.5 h-3 bg-primary rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
