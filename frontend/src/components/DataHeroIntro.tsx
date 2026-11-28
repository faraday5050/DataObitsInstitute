// frontend/src/components/DataHeroIntro.tsx
import { useEffect, useState } from "react";
import { GraduationCap } from "lucide-react";

export default function DataHeroIntro() {
  const [phase, setPhase] = useState(0); // 0: chaos, 1: organize, 2: victory, 3: fade out

  useEffect(() => {
    // Timeline control
    const t1 = setTimeout(() => setPhase(1), 1000); // At 1s, organize data
    const t2 = setTimeout(() => setPhase(2), 2000); // At 2s, show graduation cap
    const t3 = setTimeout(() => setPhase(3), 3000); // At 3s, fade out

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (phase === 3) return null; // Completely remove from DOM after animation

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-brand-bg transition-opacity duration-500 ${phase === 3 ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* Background Chaos (0s - 1s) */}
      <div className={`absolute inset-0 flex flex-wrap gap-4 opacity-20 overflow-hidden font-mono text-brand-navy transition-all duration-1000 ${phase >= 1 ? 'scale-150 blur-md' : ''}`}>
        {Array.from({ length: 100 }).map((_, i) => (
          <span key={i} className="text-sm md:text-xl font-bold animate-pulse" style={{ animationDelay: `${Math.random() * 0.5}s` }}>
            {Math.random() > 0.5 ? '1' : '0'}
          </span>
        ))}
      </div>

      {/* The Blue Sweep Line */}
      <div className={`absolute top-0 bottom-0 w-1 bg-brand-blue shadow-[0_0_20px_#3048F5] transition-all duration-1000 ease-in-out ${phase === 1 ? 'left-full' : '-left-10'}`}></div>

      {/* Main Animation Container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-64">
        
        {/* Phase 0: Blurred Chart Lines */}
        <div className={`absolute flex items-end gap-4 h-40 transition-all duration-500 ${phase === 0 ? 'opacity-100 blur-sm' : 'opacity-0 scale-0'}`}>
          <div className="w-8 h-20 bg-brand-navy/30 rounded-t-md"></div>
          <div className="w-8 h-32 bg-brand-navy/30 rounded-t-md"></div>
          <div className="w-8 h-12 bg-brand-navy/30 rounded-t-md"></div>
          <div className="w-8 h-28 bg-brand-navy/30 rounded-t-md"></div>
        </div>

        {/* Phase 1 & 2: Clean Glowing Chart */}
        <div className={`absolute flex items-end gap-4 h-40 transition-all duration-500 ease-out ${phase === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <div className="w-10 h-20 bg-brand-blue rounded-t-md shadow-[0_0_15px_#3048F5]"></div>
          <div className="w-10 h-32 bg-brand-blue rounded-t-md shadow-[0_0_15px_#3048F5]"></div>
          <div className="w-10 h-24 bg-brand-blue rounded-t-md shadow-[0_0_15px_#3048F5]"></div>
          <div className="w-10 h-40 bg-brand-blue rounded-t-md shadow-[0_0_15px_#3048F5]"></div>
        </div>

        {/* Phase 2: Victory Graduation Cap */}
        <div className={`absolute transition-all duration-700 ease-out ${phase === 2 ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-12'}`}>
          <div className="w-24 h-24 bg-brand-navy rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(48,72,245,0.6)]">
            <GraduationCap size={48} className="text-white" />
          </div>
        </div>

      </div>
    </div>
  );
}