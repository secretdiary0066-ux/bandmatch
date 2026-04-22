import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface Step {
  id: string;
  title: string;
  question: string;
  options?: string[];
  placeholder?: string;
  type?: "text" | "choice";
}

const STEPS: Step[] = [
  {
    id: "mood",
    title: "VIBE CHECK",
    question: "지금 기분은 어때요?",
    options: ["신나는", "우울한", "몽글몽글한", "잔잔한", "화가 나는", "벅차오르는"],
    type: "choice",
  },
  {
    id: "favoriteStyle",
    title: "DAILY JAM",
    question: "평소 즐겨 듣는 음악 스타일은?",
    options: ["팝 락", "모던 락", "헤비 메탈", "인디 팝", "재즈틱한", "슈게이징"],
    type: "choice",
  },
  {
    id: "currentFavorites",
    title: "MY FAVORITES",
    question: "평소 자주 듣는 노래가 있다면 적어주세요.",
    placeholder: "예: 새소년 - 이방인, Day6 - 한 페이지가 될 수 있게 등",
    type: "text",
  },
  {
    id: "vocalStyle",
    title: "VOICE PREF",
    question: "좋아하는 보컬의 느낌은?",
    options: ["허스키한", "청량하고 맑은", "중성적인", "질러대는 샤우팅", "읊조리는 듯한", "몽환적인"],
    type: "choice",
  },
  {
    id: "instrument",
    title: "INSTRUMENT",
    question: "어떤 악기 소리를 더 좋아하시나요?",
    options: ["화려한 기타 솔로", "묵직한 베이스 라인", "강렬한 드럼 비트", "감성적인 건반 소리", "풍부한 스트링 세션", "독특한 신시사이저"],
    type: "choice",
  },
  {
    id: "timeContext",
    title: "TIME & SPACE",
    question: "주로 언제 음악을 들으시나요?",
    options: ["상쾌한 아침 출근길", "나른한 오후 작업실", "어두운 밤 혼자 있을 때", "비 오는 날 차 안에서", "운동하며 에너지가 필요할 때", "여행 가는 길 창밖 보며"],
    type: "choice",
  },
  {
    id: "challengeStyle",
    title: "NEW GUITAR",
    question: "새롭게 도전하고 싶은 장르가 있나요?",
    options: ["강렬한 펑크", "빈티지 싸이키델릭", "전자음 가득한 밴드", "어쿠스틱 포크", "파워풀한 여성 보컬", "실험적인 프로그레시브"],
    type: "choice",
  },
  {
    id: "extraRequests",
    title: "EXTRA INFO",
    question: "추가로 전달하고 싶은 요청사항이 있나요?",
    placeholder: "예: 가사가 희망적이었으면 좋겠어요, 한국 밴드 위주로 알려주세요 등",
    type: "text",
  },
];

interface Props {
  onComplete: (answers: Record<string, string>) => void;
}

export function MusicQuestionnaire({ onComplete }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [textInput, setTextInput] = useState("");

  const handleNext = (value?: string) => {
    const finalValue = value || textInput;
    const newAnswers = { ...answers, [STEPS[currentStep].id]: finalValue };
    setAnswers(newAnswers);
    setTextInput("");

    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const handleSelect = (value: string) => {
    handleNext(value);
  };

  const step = STEPS[currentStep];

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          className="bg-[#1A1A1A] border-l-[12px] border-[#FF3DE8] p-6 rounded-none shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-[#FF3DE8] text-black px-3 py-1 font-display text-[10px]">
              STEP {currentStep + 1 < 10 ? `0${currentStep + 1}` : currentStep + 1}
            </span>
            <h3 className="font-display text-[#CFFF04] text-base tracking-widest">{step.title}</h3>
          </div>

          <h2 className="text-2xl md:text-3xl font-display text-white mb-6 leading-tight tracking-tighter">
            {step.question}
          </h2>

          {step.type === "choice" ? (
            <div className="grid grid-cols-1 gap-3">
              {step.options?.map((option, idx) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.01, x: 5, backgroundColor: "#CFFF04", color: "#000" }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleSelect(option)}
                  className="group flex items-center justify-between p-4 border-2 border-white/10 rounded-none hover:border-[#CFFF04] transition-all text-left font-bold text-lg text-white/80"
                >
                  <span>{option}</span>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <textarea
                autoFocus
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder={step.placeholder}
                className="w-full h-32 bg-white/5 border-2 border-white/10 p-4 text-white text-lg font-sans focus:border-[#CFFF04] outline-none transition-all placeholder:text-white/20"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleNext()}
                className="w-full bg-[#CFFF04] text-black py-4 font-display text-xl shadow-[6px_6px_0px_0px_rgba(255,61,232,1)]"
              >
                NEXT STEP
              </motion.button>
            </div>
          )}

          <div className="mt-8 flex justify-between items-center">
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-2 font-black text-xs uppercase tracking-widest text-white/40 hover:text-[#CFFF04]"
              >
                <ArrowLeft size={16} /> BACK
              </button>
            )}
            <div className="flex gap-2 ml-auto">
              {STEPS.map((_, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "w-8 h-1 transition-all",
                    idx === currentStep ? "bg-[#FF3DE8]" : "bg-white/10"
                  )}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
