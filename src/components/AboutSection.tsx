import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import christmasImage from '@/assets/jiffpom-christmas.jpeg';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image */}
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-christmas-red/20 rounded-3xl blur-3xl" />
              <img 
                src={christmasImage}
                alt="JIFFPOM Christmas"
                className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl border-2 border-primary/20"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient-gold">About</span>{' '}
              <span className="text-foreground">JIFFPOM</span>
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                <span className="text-foreground font-semibold">JIFFPOM</span> is the most iconic dog to ever break the internet — now entering Solana.
              </p>
              <p>
                From viral videos to millions of followers, JIFFPOM has dominated global timelines with unmatched cuteness and meme power.
              </p>
              <p>
                Launched on <span className="text-primary font-semibold">pump.fun</span>, JIFFPOM is 100% community-driven with <span className="text-christmas-red font-semibold">no presale</span>, <span className="text-christmas-red font-semibold">no VC</span>, and <span className="text-christmas-red font-semibold">no insiders</span>.
              </p>
              <p className="text-xl text-foreground font-medium">
                🎄 This Christmas, the legend evolves. 🎄
              </p>
            </div>

            <motion.div 
              className="mt-8 flex items-center gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex flex-col">
                <span className="text-3xl font-display font-bold text-primary">9M+</span>
                <span className="text-muted-foreground text-sm">Instagram Followers</span>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="flex flex-col">
                <span className="text-3xl font-display font-bold text-christmas-red">100%</span>
                <span className="text-muted-foreground text-sm">Community Driven</span>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="flex flex-col">
                <span className="text-3xl font-display font-bold text-christmas-green">FAIR</span>
                <span className="text-muted-foreground text-sm">Launch</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
