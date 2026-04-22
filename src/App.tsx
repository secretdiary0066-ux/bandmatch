/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BouncingLogo } from "./components/BouncingLogo";
import { MusicQuestionnaire } from "./components/MusicQuestionnaire";
import { RecommendationView } from "./components/RecommendationView";
import { getBandRecommendation, RecommendationResult } from "./services/geminiService";
import { VideoIntro } from "./components/VideoIntro";
import { Loader2, Music4, Volume2, VolumeX } from "lucide-react";

type AppState = "video_intro" | "intro" | "questionnaire" | "loading" | "result";

export default function App() {
  const [state, setState] = useState<AppState>("video_intro");
  const [results, setResults] = useState<RecommendationResult | null>(null);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const bgmAudioRef = useRef<HTMLAudioElement>(null);

  const isBgmActive = state !== "video_intro";

  useEffect(() => {
    if (bgmAudioRef.current) {
      bgmAudioRef.current.volume = isMuted ? 0 : volume;
      if (hasInteracted && isBgmActive) {
        bgmAudioRef.current.play().catch(() => {});
      } else {
        bgmAudioRef.current.pause();
      }
    }
  }, [volume, isMuted, isBgmActive, hasInteracted]);

  const handleStart = () => {
    setHasInteracted(true);
    setState("questionnaire");
  };

  const handleVideoComplete = () => {
    setState("intro");
    setHasInteracted(true);
  };

  const handleComplete = async (answers: Record<string, string>) => {
    setState("loading");
    try {
      const recommendation = await getBandRecommendation(answers as any);
      setResults(recommendation);
      setState("result");
    } catch (error) {
      console.error("Error fetching recommendation:", error);
      setState("intro");
    }
  };

  const handleReset = () => {
    setResults(null);
    setState("intro");
    if (bgmAudioRef.current) {
      bgmAudioRef.current.currentTime = 0;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] font-sans overflow-x-hidden selection:bg-[#CFFF04] selection:text-black border-4 md:border-8 border-[#CFFF04]">
      {/* Universal BGM Player (Native Audio) - Single continuous track */}
      <audio
        ref={bgmAudioRef}
        loop
        playsInline
        src="https://cdn.pixabay.com/audio/2022/01/18/audio_d0a13f69d2.mp3" // Bouncy/Upbeat continuous track
        className="hidden"
      />

      {/* Volume Control Bar - MOVED TO TOP LEFT */}
      {hasInteracted && (
        <div className="fixed top-6 left-6 z-[200] flex items-center gap-3 bg-black/40 hover:bg-black/60 backdrop-blur-md p-2 md:p-3 rounded-full border border-white/20 transition-all group">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="text-white hover:text-[#CFFF04] transition-colors p-1"
          >
            {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <div className="w-0 group-hover:w-24 md:group-hover:w-32 overflow-hidden transition-all duration-300 flex items-center">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="w-24 md:w-32 h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#CFFF04]"
            />
          </div>
        </div>
      )}

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] flex flex-wrap gap-20 p-20 justify-center">
        {Array.from({ length: 20 }).map((_, i) => (
          <Music4 key={i} size={120} className={i % 2 === 0 ? "rotate-12" : "-rotate-12"} />
        ))}
      </div>

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] flex flex-wrap gap-20 p-20 justify-center">
        {Array.from({ length: 20 }).map((_, i) => (
          <Music4 key={i} size={120} className={i % 2 === 0 ? "rotate-12" : "-rotate-12"} />
        ))}
      </div>

      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center py-10 px-4">
        <AnimatePresence mode="wait">
          {state === "video_intro" && (
            <VideoIntro 
              onComplete={handleVideoComplete} 
              onInteraction={() => setHasInteracted(true)}
            />
          )}

          {state === "intro" && (
            <motion.div
              key="intro"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              className="flex flex-col items-center justify-center max-w-2xl mx-auto py-12 md:py-20 text-center"
            >
              <div className="mb-12 md:mb-16">
                <BouncingLogo />
              </div>
              
              <div className="relative mb-16 md:mb-24">
                <motion.div
                  animate={{ rotate: [-2, 2, -2] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-12 -right-4 bg-[#CFFF04] text-black border-2 border-black px-4 py-1 font-display text-xs shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] z-20 font-bold"
                >
                  BEST FOR BAND LOVERS!
                </motion.div>
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-5xl font-display font-black text-white italic tracking-tighter uppercase leading-none text-center">
                    FIND YOUR <br />
                    <span className="text-[#CFFF04]">LIFE BAND</span>
                  </h2>
                  <div className="w-16 h-1.5 bg-[#FF3DE8] mx-auto mb-6" />
                  <p className="text-base md:text-xl font-medium text-gray-400 max-w-md mx-auto leading-relaxed text-center">
                    오직 당신을 위한 밴드 노래,<br />
                    함께 찾아볼까요?
                  </p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStart}
                className="group relative inline-flex items-center justify-center px-12 py-5 font-display text-xl tracking-[0.2em] bg-[#CFFF04] text-black border-4 border-white rounded-none shadow-[8px_8px_0px_0px_rgba(255,61,232,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all uppercase"
              >
                <span className="relative z-10 font-black">START DISCOVERY</span>
              </motion.button>
            </motion.div>
          )}

          {state === "questionnaire" && (
            <motion.div key="questionnaire" className="w-full">
              <MusicQuestionnaire onComplete={handleComplete} />
            </motion.div>
          )}

          {state === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center gap-6"
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-24 h-24 border-8 border-[#EAEAEA] border-t-[#FF2E63] border-r-[#08D9D6] rounded-full"
                />
                <Loader2 size={40} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse text-[#252A34]" />
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-black tracking-tight mb-2">TUNING INSTRUMENTS...</h2>
                <div className="flex gap-1 justify-center">
                  <motion.div animate={{ height: [10, 30, 10] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-2 bg-[#FF2E63]" />
                  <motion.div animate={{ height: [20, 40, 20] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }} className="w-2 bg-[#08D9D6]" />
                  <motion.div animate={{ height: [15, 35, 15] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }} className="w-2 bg-[#252A34]" />
                  <motion.div animate={{ height: [25, 45, 25] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.3 }} className="w-2 bg-[#FF2E63]" />
                </div>
                <p className="mt-4 font-bold text-gray-500 italic">당신만을 위한 새로운 사운드를 구성 중입니다.</p>
              </div>
            </motion.div>
          )}

          {state === "result" && results && (
            <motion.div key="result" className="w-full">
              <RecommendationView result={results} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Branding */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 flex justify-between items-end pointer-events-none z-50">
        <div className="flex flex-col gap-2 pointer-events-auto">
          <div className="bg-white text-black px-4 py-1 text-[10px] font-display tracking-widest border-2 border-black slant w-fit">
            GENERATE FREQUENCY v1.0
          </div>
          <div className="text-[10px] font-bold text-gray-500 bg-black/50 backdrop-blur-sm px-2 py-1 w-fit border border-white/10 uppercase tracking-tighter">
            문의 : <a href="mailto:secretdiary0066@gmail.com" className="hover:text-[#CFFF04] transition-colors">secretdiary0066@gmail.com</a>
          </div>
        </div>
        <div className="bg-[#FF3DE8] text-white px-4 py-1 text-[10px] font-display tracking-widest border-2 border-white -rotate-1 pointer-events-auto">
          SHOCK SYSTEM
        </div>
      </footer>
    </div>
  );
}

