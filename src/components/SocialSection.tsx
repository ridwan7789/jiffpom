import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Instagram, Twitter, Users } from 'lucide-react';

const SocialSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="social" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Join the</span>{' '}
            <span className="text-gradient-gold">Community</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Be part of the most legendary meme community on Solana.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Instagram Card */}
          <motion.a
            href="https://www.instagram.com/jiffpom"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative p-8 rounded-2xl bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
            <div className="relative z-10 flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium">Instagram</p>
                <p className="text-white font-display text-3xl font-bold">9M+</p>
                <p className="text-white/80 text-sm">Followers</p>
              </div>
            </div>
            <div className="absolute bottom-4 right-4 text-white/60 group-hover:text-white transition-colors">
              <span className="font-medium">Follow →</span>
            </div>
          </motion.a>

          {/* X (Twitter) Card */}
          <motion.a
            href="https://twitter.com/i/communities/2000248558352801981"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-foreground/10 flex items-center justify-center">
                <Twitter className="w-8 h-8 text-foreground" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm font-medium">X (Twitter)</p>
                <p className="text-foreground font-display text-2xl font-bold">JIFFPOM</p>
                <p className="text-muted-foreground text-sm">Community</p>
              </div>
            </div>
            <div className="absolute bottom-4 right-4 text-muted-foreground group-hover:text-primary transition-colors">
              <span className="font-medium">Join →</span>
            </div>
          </motion.a>
        </div>

        {/* Community stats */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border/50">
            <Users className="w-5 h-5 text-primary" />
            <span className="text-foreground font-medium">Join thousands of $JIFFPOM holders</span>
            <span className="text-2xl">🎅</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialSection;
