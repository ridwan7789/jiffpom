import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import logoImage from '@/assets/jiffpom-logo.jpeg';
import solanaLogo from '@/assets/solana-logo.png';
import pumpfunLogo from '@/assets/pumpfun-logo.png';

const launchDetails = [
  { label: 'Network', value: 'Solana', logo: solanaLogo },
  { label: 'Platform', value: 'pump.fun', logo: pumpfunLogo },
  { label: 'Launch Type', value: 'Fair Launch', icon: '✅' },
  { label: 'Community', value: '100% Driven', icon: '👥' },
];

const LaunchSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="launch" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-gold">Launch</span>{' '}
            <span className="text-foreground">Info</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to know about the JIFFPOM token launch.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl mx-auto">
          {/* Logo */}
          <motion.div 
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl animate-pulse-glow" />
              <img 
                src={logoImage}
                alt="JIFFPOM Token"
                className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-primary/50 shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div 
            className="flex-1 w-full"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {launchDetails.map((detail, index) => (
                <motion.div
                  key={detail.label}
                  className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                >
                  {detail.logo ? (
                    <img src={detail.logo} alt={detail.label} className="w-8 h-8 object-contain" />
                  ) : (
                    <span className="text-2xl">{detail.icon}</span>
                  )}
                  <div>
                    <p className="text-muted-foreground text-sm">{detail.label}</p>
                    <p className="text-foreground font-display font-bold text-lg">{detail.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="mt-8 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-gold-light text-primary-foreground font-display font-bold rounded-xl transition-all duration-300 hover:scale-105 glow-gold"
              >
                <ExternalLink className="w-5 h-5" />
                Buy on pump.fun
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-card border-2 border-primary/40 text-foreground font-display font-semibold rounded-xl transition-all duration-300 hover:border-primary hover:bg-primary/10"
              >
                <CheckCircle2 className="w-5 h-5 text-christmas-green" />
                View Contract
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LaunchSection;
