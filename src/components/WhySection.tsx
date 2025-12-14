import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Snowflake, Zap, Users, TrendingUp } from 'lucide-react';
import solanaLogo from '@/assets/solana-logo.png';

const features = [
  {
    icon: Globe,
    title: 'Global Meme Legend',
    description: 'JIFFPOM has captivated millions worldwide with viral content and unmatched cuteness.',
    color: 'primary',
  },
  {
    icon: Snowflake,
    title: 'Christmas-Themed Launch',
    description: 'A festive debut celebrating the most wonderful time of the year on Solana.',
    color: 'christmas-red',
  },
  {
    icon: null,
    title: 'Solana Network',
    description: 'Lightning-fast transactions with minimal fees on the most efficient blockchain.',
    color: 'primary',
    hasImage: true,
  },
  {
    icon: Users,
    title: 'Fully Community-Driven',
    description: 'No VCs, no presale, no insiders. Power to the people.',
    color: 'christmas-green',
  },
  {
    icon: TrendingUp,
    title: 'Viral-First Culture',
    description: 'Built for memes, designed for virality, destined for greatness.',
    color: 'primary',
  },
];

const WhySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="why" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Why</span>{' '}
            <span className="text-gradient-gold">JIFFPOM</span>
            <span className="text-foreground">?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The perfect combination of viral legacy, community power, and Solana speed.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className={`group relative p-8 rounded-2xl bg-gradient-card border border-border/50 hover:border-${feature.color}/50 transition-all duration-300 hover:scale-[1.02]`}
            >
              {/* Glow effect on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-${feature.color}/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative z-10">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-${feature.color}/10 border border-${feature.color}/30 mb-6`}>
                  {feature.hasImage ? (
                    <img src={solanaLogo} alt="Solana Logo" className="w-7 h-7" />
                  ) : (
                    <feature.icon className={`w-7 h-7 ${feature.color === 'primary' ? 'text-primary' : feature.color === 'christmas-red' ? 'text-christmas-red' : 'text-christmas-green'}`} />
                  )}
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>

              {/* Corner decoration */}
              {index === 0 && (
                <div className="absolute top-4 right-4 text-2xl">🎅</div>
              )}
              {index === 1 && (
                <div className="absolute top-4 right-4 text-2xl">❄️</div>
              )}
              {index === 4 && (
                <div className="absolute top-4 right-4 text-2xl">🚀</div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhySection;
