import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChristmasMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.loop = true;
    }
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
        setShowPrompt(false);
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
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-christmas-red to-primary border-2 border-primary/50 shadow-lg glow-gold"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        {isPlaying ? (
          <Volume2 className="w-6 h-6 text-white" />
        ) : (
          <VolumeX className="w-6 h-6 text-white" />
        )}
      </motion.button>

      {/* Initial Prompt */}
      <AnimatePresence>
        {showPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ delay: 1.5 }}
            className="fixed bottom-20 right-6 z-50 bg-card/90 backdrop-blur-sm border border-border/50 rounded-xl px-4 py-3 shadow-lg max-w-[200px]"
          >
            <p className="text-sm text-foreground font-medium">🎄 Klik untuk musik Natal!</p>
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-card/90 border-r border-b border-border/50 transform rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChristmasMusic;
