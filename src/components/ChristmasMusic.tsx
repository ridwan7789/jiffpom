import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChristmasMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Try autoplay on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.loop = true;
      
      // Attempt autoplay
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setHasInteracted(true);
          })
          .catch(() => {
            // Autoplay blocked, show prompt
            setShowPrompt(true);
          });
      }
    }
  }, []);

  // Listen for first user interaction to start music
  useEffect(() => {
    if (hasInteracted) return;

    const startMusic = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          setShowPrompt(false);
          setHasInteracted(true);
        }).catch(() => {});
      }
    };

    const events = ['click', 'touchstart', 'keydown', 'scroll'];
    events.forEach(event => document.addEventListener(event, startMusic, { once: true }));

    return () => {
      events.forEach(event => document.removeEventListener(event, startMusic));
    };
  }, [hasInteracted, isPlaying]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
        setShowPrompt(false);
        setHasInteracted(true);
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/christmas-music.mp3" preload="auto" />
      
      {/* Floating Music Button */}
      <motion.button
        onClick={toggleMusic}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-christmas-red to-primary border-2 border-primary/50 shadow-lg glow-gold ${isPlaying ? 'animate-pulse' : ''}`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {isPlaying ? (
          <Volume2 className="w-6 h-6 text-white" />
        ) : (
          <VolumeX className="w-6 h-6 text-white" />
        )}
      </motion.button>

      {/* Prompt only if autoplay blocked */}
      <AnimatePresence>
        {showPrompt && !hasInteracted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ delay: 0.5 }}
            className="fixed bottom-20 right-6 z-50 bg-card/90 backdrop-blur-sm border border-border/50 rounded-xl px-4 py-3 shadow-lg max-w-[200px]"
          >
            <p className="text-sm text-foreground font-medium">🎄 Klik dimana saja untuk musik!</p>
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-card/90 border-r border-b border-border/50 transform rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChristmasMusic;
