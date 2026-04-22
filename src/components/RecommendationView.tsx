import { motion } from "motion/react";
import { Music, Calendar, MapPin, Play, Heart, ExternalLink, Users, Mic2, Guitar, Drum } from "lucide-react";
import { RecommendationResult } from "../services/geminiService";

interface Props {
  result: RecommendationResult;
  onReset: () => void;
}

export function RecommendationView({ result, onReset }: Props) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 space-y-12 pb-24">
      {/* Bio Section with Members Side-list */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#1A1A1A] border-l-[12px] border-[#FF3DE8] p-8 rounded-none shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Music size={160} className="text-white" />
        </div>
        
        <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-12">
          <div className="flex-1">
            <span className="inline-block bg-[#FF3DE8] text-black px-4 py-0.5 font-display text-[10px] mb-4">
              RECOMMENDED ARTIST
            </span>
            <h2 className="text-4xl md:text-6xl font-display text-white mb-3 tracking-tighter leading-none slant">
              {result.bandName}
            </h2>
            <p className="text-base font-bold text-gray-400 mb-5 leading-relaxed max-w-xl italic">
              "{result.description}"
            </p>
            <div className="bg-white/5 border-l-4 border-[#CFFF04] p-4 mb-6">
              <p className="text-sm">
                <span className="text-[#CFFF04] font-display text-xs tracking-widest block mb-1">CURATOR'S ANALYSIS</span> 
                {result.vibe}
              </p>
            </div>
            
            {/* Mobile Members List */}
            <div className="lg:hidden mt-8 pt-8 border-t border-white/10">
              <h4 className="text-[10px] font-display text-[#FF3DE8] tracking-widest mb-4 flex items-center gap-2">
                <Users size={12} /> LINEUP
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {result.members?.map((member, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <p className="text-xs font-bold text-white uppercase tracking-tighter">{member.name}</p>
                    <p className="text-[9px] font-black text-[#FF3DE8] uppercase opacity-80">{member.position}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Members Sidebar */}
          <div className="hidden lg:block w-64 shrink-0 border-l border-white/10 pl-8">
            <h4 className="text-[10px] font-display text-[#FF3DE8] tracking-widest mb-6 flex items-center gap-2">
              <Users size={14} /> LINEUP
            </h4>
            <div className="space-y-5">
              {result.members?.map((member, idx) => (
                <div key={idx} className="group">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-white uppercase tracking-tighter group-hover:text-[#FF3DE8] transition-colors">{member.name}</span>
                  </div>
                  <span className="text-[9px] font-black text-[#FF3DE8] uppercase tracking-widest block mb-1 opacity-70 group-hover:opacity-100 transition-opacity">{member.position}</span>
                  <p className="text-[9px] text-gray-500 italic leading-tight">{member.roleDescription}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Playlist Section - Now 6 songs */}
        <motion.section
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-[#1A1A1A] border-l-[8px] border-[#00F0FF] p-5 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:col-span-2"
        >
          <h3 className="flex items-center gap-2 text-lg font-display text-white mb-5 tracking-widest uppercase">
            <div className="w-6 h-6 bg-[#00F0FF] flex items-center justify-center">
              <Play size={12} fill="black" />
            </div>
            Essential Tracks
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(result.songs || []).map((song, idx) => (
              <div key={idx} className="group p-3 border border-white/5 hover:bg-white/5 transition-colors cursor-pointer flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-display text-xl text-[#00F0FF] opacity-30 group-hover:opacity-100 transition-opacity">{(idx + 1).toString().padStart(2, '0')}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-base text-white truncate">{song.title}</h4>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest truncate">{song.artist}</p>
                  </div>
                </div>
                <p className="text-[10px] leading-snug text-gray-400 italic mt-1 line-clamp-2">"{song.reason}"</p>
              </div>
            ))}
          </div>
        </motion.section>


        {/* Events Section */}
        <motion.section
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-[#CFFF04] p-6 text-black flex flex-col justify-between md:col-span-2"
        >
          <div>
            <h3 className="flex items-center gap-3 text-xl font-display mb-6 tracking-widest">
              <Calendar /> UPCOMING GIGS (AFTER APRIL 2026)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(result.events || []).length > 0 ? (
                (result.events || []).map((event, idx) => (
                  <div key={idx} className="pb-4 border-b border-black/20 group">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-display font-black uppercase tracking-tighter bg-black text-[#CFFF04] px-2 py-0.5">
                        {event.date}
                      </span>
                      <span className={cn(
                        "text-[9px] font-black px-2 border border-black uppercase",
                        event.type === 'Festival' ? "bg-black text-[#CFFF04]" : "bg-transparent text-black"
                      )}>
                        {event.type}
                      </span>
                    </div>
                    <h4 className="font-display text-lg leading-tight mb-2 group-hover:translate-x-1 transition-transform">{event.name}</h4>
                    <div className="flex items-center gap-1 text-[10px] font-bold opacity-70 uppercase tracking-widest">
                      <MapPin size={10} />
                      <span>{event.location}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full p-8 italic border-2 border-dashed border-black/20 text-center font-bold text-black/40">
                  NO UPCOMING SHOWS SCHEDULED
                </div>
              )}
            </div>
          </div>
          
          <div className="pt-10 max-w-xs mx-auto w-full">
            <a 
              href="https://nol.yanolja.com/sub-home/entertainment?verticalCategory=LOCAL_ENTERTAINMENT&trackcode=mkt_google_sa&utm_source=google_sa&utm_medium=cpc&utm_campaign=20738115572&utm_content=188392270690&utm_term=kwd-2442911103045&gad_source=1&gad_campaignid=20738115572&gbraid=0AAAAAoeYBbkX9OQh4lAKX5xUHisUPLZMb&gclid=CjwKCAjwwJzPBhBREiwAJfHRnaptQjuItDR9-z9NkJARZxTdi7OD8gVVdbvGDr5tJ2RdWdxcM4XArxoCIv0QAvD_BwE"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-black text-white font-display text-sm hover:translate-x-1 hover:-translate-y-1 transition-transform tracking-widest shadow-[6px_6px_0px_0px_rgba(255,61,232,1)] text-center font-bold"
            >
              GET TICKETS NOW
            </a>
          </div>
        </motion.section>
      </div>

      <div className="flex justify-center pt-8">
        <button
          onClick={onReset}
          className="px-8 py-3 dark-brutal-btn bg-white text-black font-display text-lg shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all uppercase font-black"
        >
          START NEW SEARCH
        </button>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
