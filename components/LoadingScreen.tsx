import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  showBars?: boolean; // Kept for interface compatibility, though unused in new design
}

const BLACK_BOX_LOGO = "https://lh3.googleusercontent.com/d/1yLM_bGVPN8Sa__fqR95C0EeA1CUsTAA7";

export const LoadingScreen: React.FC<LoadingScreenProps> = () => {
  const [phase, setPhase] = useState<'surface' | 'diving' | 'abyss'>('surface');

  useEffect(() => {
    // Sequence Timers
    const diveTimer = setTimeout(() => setPhase('diving'), 100);
    const abyssTimer = setTimeout(() => setPhase('abyss'), 2000); // Reveal logo at 2s

    return () => {
        clearTimeout(diveTimer);
        clearTimeout(abyssTimer);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-black overflow-hidden flex items-center justify-center font-sans">
        <style>{`
            @keyframes bubble-rise {
                0% { transform: translateY(110vh) scale(0.5); opacity: 0; }
                20% { opacity: 0.6; }
                80% { opacity: 0.6; }
                100% { transform: translateY(-20vh) scale(1.5); opacity: 0; }
            }
            @keyframes dive-motion {
                0% { background-position: 50% 0%; filter: brightness(1.2); }
                100% { background-position: 50% 100%; filter: brightness(0); }
            }
            @keyframes logo-enter {
                0% { opacity: 0; transform: scale(0.9) translateY(10px); filter: blur(10px); }
                100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0px); }
            }
            @keyframes text-enter {
                0% { opacity: 0; letter-spacing: 0.1em; }
                100% { opacity: 1; letter-spacing: 0.3em; }
            }
            @keyframes shimmer {
                0% { background-position: -200% 0; }
                100% { background-position: 200% 0; }
            }
        `}</style>

        {/* WATER / DIVE LAYER */}
        <div 
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-out
                        ${phase === 'abyss' ? 'opacity-0' : 'opacity-100'}`}
        >
            {/* Gradient simulating depth: Top is surface (light), Bottom is deep (dark) */}
            <div 
                className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a] via-[#0f172a] to-black"
                style={{ 
                    height: '200%', 
                    animation: 'dive-motion 2.5s cubic-bezier(0.4, 0, 0.2, 1) forwards' 
                }}
            ></div>

            {/* "Choppy" Surface texture overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/water.png')] opacity-20 mix-blend-overlay"></div>

            {/* Rising Bubbles to simulate downward camera movement */}
            {[...Array(40)].map((_, i) => (
                <div 
                    key={i}
                    className="absolute rounded-full bg-white/30 blur-[1px]"
                    style={{
                        left: `${Math.random() * 100}%`,
                        width: `${Math.random() * 6 + 2}px`,
                        height: `${Math.random() * 6 + 2}px`,
                        animation: `bubble-rise ${0.5 + Math.random() * 1.5}s linear infinite`,
                        animationDelay: `${Math.random() * 0.5}s` // Start immediately for instant chaos
                    }}
                ></div>
            ))}
        </div>

        {/* ABYSS / LOGO LAYER */}
        <div className={`relative z-10 flex flex-col items-center justify-center w-full transition-all duration-1000 ${phase === 'abyss' ? 'opacity-100' : 'opacity-0'}`}>
            
            {/* Logo Container */}
            <div className="relative mb-8">
                {/* Back Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/5 blur-[50px] rounded-full"></div>
                
                <img 
                    src={BLACK_BOX_LOGO} 
                    alt="The Black Box" 
                    className="w-48 md:w-64 h-auto object-contain relative z-20 drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                    style={{ animation: phase === 'abyss' ? 'logo-enter 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards' : 'none' }}
                />
            </div>

            {/* Text Container */}
            <div className="text-center relative z-20 mix-blend-screen">
                <h1 
                    className="text-3xl md:text-5xl font-bold brand-font text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 via-white to-zinc-500 uppercase mb-4"
                    style={{ 
                        animation: phase === 'abyss' ? 'text-enter 2s ease-out forwards' : 'none',
                        opacity: 0 
                    }}
                >
                    The Black Box
                </h1>
                
                <div 
                    className="h-[1px] w-full max-w-[200px] mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    style={{ 
                        animation: phase === 'abyss' ? 'logo-enter 2s ease-out 0.5s forwards' : 'none',
                        opacity: 0
                    }}
                ></div>

                <p 
                    className="mt-3 text-[10px] md:text-xs font-mono text-zinc-500 uppercase tracking-[0.25em]"
                    style={{ 
                        animation: phase === 'abyss' ? 'logo-enter 2s ease-out 0.8s forwards' : 'none',
                        opacity: 0
                    }}
                >
                    DIVING DEEP INTO PILOT KNOWLEDGE
                </p>
            </div>
        </div>
    </div>
  );
};