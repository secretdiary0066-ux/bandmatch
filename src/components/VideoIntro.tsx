import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play } from "lucide-react";

interface Props {
  onComplete: () => void;
  onInteraction?: () => void;
}

export function VideoIntro({ onComplete, onInteraction }: Props) {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const videos = ["/video1.mp4", "/video2.mp4"];

  const handleStart = () => {
    setHasStarted(true);
    onInteraction?.();
  };

  const handleEnded = () => {
    if (currentVideo < videos.length - 1) {
      setCurrentVideo(prev => prev + 1);
    } else {
      // If it ends naturally, we can still do a standard transition or just complete
      onComplete();
    }
  };

  const handleTouch = () => {
    // Only trigger "sucked in" zoom on the second video (phone interaction video)
    if (currentVideo === 1 && !isZooming) {
      setIsZooming(true);
      // Faster, more dramatic timing for the "portal" effect
      setTimeout(() => {
        onComplete();
      }, 600);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-[200] flex items-center justify-center overflow-hidden">
      {!hasStarted ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 group cursor-pointer" onClick={handleStart}>
          <motion.div 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-20 h-20 bg-[#CFFF04] rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(207,255,4,0.4)]"
          >
            <Play size={36} className="text-black ml-1" fill="currentColor" />
          </motion.div>
          <div className="absolute bottom-12 text-white/60 font-sans text-xs tracking-widest uppercase animate-pulse">
            Click to start intro
          </div>
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentVideo}
          initial={currentVideo === 0 ? { opacity: 0 } : false}
          animate={isZooming ? { 
            scale: 40, 
            opacity: 0,
            filter: "brightness(2) blur(20px)",
          } : { 
            scale: 1, 
            opacity: 1 
          }}
          exit={currentVideo === videos.length - 1 && !isZooming ? { opacity: 0 } : false}
          transition={{ 
            duration: isZooming ? 0.6 : 0.4,
            ease: isZooming ? [0.76, 0, 0.24, 1] : "easeInOut"
          }}
          className="w-full h-full cursor-pointer origin-center"
          onClick={handleTouch}
        >
          {hasStarted && (
            <video
              src={videos[currentVideo]}
              className="w-full h-full object-cover"
              onEnded={handleEnded}
              autoPlay
              muted
              playsInline
            />
          )}
        </motion.div>
      </AnimatePresence>
      
      {/* Skip Button */}
      <button 
        onClick={onComplete}
        className="fixed top-8 right-8 z-[210] bg-white/5 hover:bg-white/15 text-white/50 hover:text-white px-4 py-2 rounded-full font-sans text-[10px] tracking-widest backdrop-blur-sm transition-all border border-white/10"
      >
        SKIP
      </button>
    </div>
  );
}



