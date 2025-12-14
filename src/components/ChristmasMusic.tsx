import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const ChristmasMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Autoplay on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.loop = true;

      const playPromise = audioRef.current.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(error => {
            console.log('Autoplay failed:', error);
            // Attempt to play again after first user interaction
            const handleInteraction = () => {
              if (audioRef.current) {
                audioRef.current.play().then(() => {
                  setIsPlaying(true);
                }).catch(() => {});
                document.removeEventListener('click', handleInteraction);
              }
            };
            document.addEventListener('click', handleInteraction);
          });
      }
    }
  }, []);

  return (
    <>
      <audio ref={audioRef} src="/christmas-music.mp3" autoPlay loop muted={false} />
    </>
  );
};

export default ChristmasMusic;
