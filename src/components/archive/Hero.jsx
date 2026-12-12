import { useState, useEffect } from "react";
import samuraiHeroImg from "../../assets/revathon3/guidelines/samurai.webp";

export default function Hero({ embedded = false }) {
  // Phase management: "loading" -> "title" -> "doors_closed" -> "hero"
  const [phase, setPhase] = useState(embedded ? "hero" : "loading");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [doorsState, setDoorsState] = useState("open_initial"); // open_initial -> closing -> closed -> opening -> offscreen

  // 1. Loading Screen Progress Loop
  useEffect(() => {
    if (phase !== "loading") return;
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setPhase("title");
          }, 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [phase]);

  // 2. Title Interstitial -> Sliding Door Sequence
  useEffect(() => {
    if (phase === "title") {
      // Show title for 2.2 seconds, then initiate door closure
      const timerClose = setTimeout(() => {
        setDoorsState("closing");
        // Doors take 0.8s to close completely
        setTimeout(() => {
          setDoorsState("closed");
          setPhase("hero"); // Underneath, switch background to dojo hero while doors are closed
          
          // Hold closed briefly, then slide open into Dojo
          setTimeout(() => {
            setDoorsState("opening");
            // After opening animation completes (1.2s), mark as fully open/offscreen
            setTimeout(() => {
              setDoorsState("offscreen");
            }, 1200);
          }, 600);
        }, 800);
      }, 2200);

      return () => clearTimeout(timerClose);
    }
  }, [phase]);

  const overlayPosition = embedded ? "absolute" : "fixed";

  return (
    <div className={`relative w-full ${embedded ? "min-h-[82vh]" : "min-h-screen"} bg-[#06080c] text-slate-100 overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-cyan-200`}>
      
      {/* ────────────────────────────────────────────────────────────────
          PHASE 1: ROBOTIC SAMURAI BLUEPRINT DECONSTRUCTION LOADING SCREEN
          ──────────────────────────────────────────────────────────────── */}
      {phase === "loading" && (
        <div className={`${overlayPosition} inset-0 z-50 flex flex-col items-center justify-center bg-[#05070a] overflow-hidden select-none`}>
          {/* Blueprint Grid & Technical Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c1424_1px,transparent_1px),linear-gradient(to_bottom,#0c1424_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_30%,#05070a_95%] pointer-events-none" />
          
          {/* Telemetry Vignette */}
          <div className="absolute top-6 left-6 font-mono text-[10px] text-cyan-500/60 uppercase tracking-widest flex flex-col gap-1">
            <div>[SYS_REV_3.0 // INIT_SEQ]</div>
            <div>STATUS: DECONSTRUCTING_TARGET</div>
            <div>COORDS: 09.3164° N, 76.6155° E</div>
          </div>
          <div className="absolute top-6 right-6 font-mono text-[10px] text-orange-500/60 uppercase tracking-widest text-right flex flex-col gap-1">
            <div>MEM_ALLOC: 412_BLOCKS // RAS_CEC</div>
            <div>ENGINEERING_RIG: 2D_PUPPET_V3</div>
          </div>

          {/* Central Deconstructed Robotic Samurai Hologram */}
          <div className="relative w-80 h-96 md:w-[420px] md:h-[500px] flex items-center justify-center">
            {/* Concentric scan rings */}
            <div className="absolute w-72 h-72 rounded-full border border-cyan-500/10 animate-[spin_12s_linear_infinite]" />
            <div className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-orange-500/10 animate-[spin_20s_linear_infinite_reverse]" />
            
            {/* Schematic crosshairs */}
            <div className="absolute w-full h-[1px] bg-cyan-500/15" />
            <div className="absolute h-full w-[1px] bg-cyan-500/15" />

            {/* Simulated separated samurai components blinking in/out */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Helmet/Kasa Piece */}
              <div className="absolute top-10 transform -translate-y-4 animate-[bounce_3.5s_ease-in-out_infinite] opacity-80 duration-300">
                <div className="w-24 h-12 border-t-2 border-x border-cyan-400/50 bg-cyan-950/20 backdrop-blur-xs rounded-t-full flex items-center justify-center relative">
                  <div className="absolute -top-1 w-2 h-2 bg-orange-400 rounded-full animate-ping" />
                  <span className="text-[8px] font-mono text-cyan-400 tracking-tighter">[01_KASA]</span>
                </div>
              </div>

              {/* Chest & Shoulder Armor Pieces */}
              <div className="absolute top-28 left-16 md:left-24 animate-[pulse_2s_infinite] opacity-75">
                <div className="w-16 h-20 border border-orange-500/40 bg-orange-950/20 rounded-lg flex flex-col items-center justify-center p-1">
                  <span className="text-[7px] font-mono text-orange-400">[03_L_SHLD]</span>
                  <div className="w-full h-1 bg-orange-500/20 mt-1" />
                </div>
              </div>
              <div className="absolute top-24 w-28 h-28 border-2 border-cyan-400/40 bg-cyan-950/30 rounded-md flex flex-col items-center justify-center p-2 animate-[pulse_1.5s_infinite]">
                <div className="text-[9px] font-mono text-cyan-400 tracking-widest font-bold">CORE_ARMOR</div>
                <div className="text-[7px] font-mono text-orange-400/80 mt-1">[REVERSE_ANALYSIS]</div>
                <div className="w-16 h-2 bg-cyan-500/20 mt-2 rounded overflow-hidden">
                  <div className="h-full bg-cyan-400 animate-[pulse_1s_infinite]" style={{ width: `${loadingProgress}%` }} />
                </div>
              </div>
              <div className="absolute top-28 right-16 md:right-24 animate-[pulse_2s_infinite] opacity-75">
                <div className="w-16 h-20 border border-orange-500/40 bg-orange-950/20 rounded-lg flex flex-col items-center justify-center p-1">
                  <span className="text-[7px] font-mono text-orange-400">[04_R_SHLD]</span>
                  <div className="w-full h-1 bg-orange-500/20 mt-1" />
                </div>
              </div>

              {/* Arms & Blade Component */}
              <div className="absolute top-52 -left-4 md:left-2 border border-cyan-500/30 bg-cyan-950/10 p-1 rounded rotate-[-12deg] animate-pulse">
                <span className="text-[7px] font-mono text-cyan-400">[06_ARM_L]</span>
              </div>
              <div className="absolute top-52 -right-4 md:right-2 border border-cyan-500/30 bg-cyan-950/10 p-1 rounded rotate-[12deg] animate-pulse">
                <span className="text-[7px] font-mono text-cyan-400">[07_ARM_R]</span>
              </div>
              <div className="absolute top-56 w-1 h-36 bg-gradient-to-b from-orange-500 to-transparent border-r border-orange-400/80 animate-[bounce_2.5s_infinite] rotate-[25deg]">
                <span className="absolute -top-3 -left-12 text-[7px] font-mono text-orange-400">[09_RED_BLADE]</span>
              </div>

              {/* Lower Body / Leg Pieces */}
              <div className="absolute bottom-16 w-20 h-24 border border-cyan-500/30 bg-cyan-950/20 rounded flex flex-col items-center justify-center">
                <span className="text-[7px] font-mono text-cyan-400">[05_WAIST]</span>
                <div className="w-8 h-12 border-x border-b border-dashed border-cyan-400/40 mt-1" />
              </div>
            </div>

            {/* Scanning line sweep */}
            <div className="absolute left-0 right-0 h-[2px] bg-cyan-400 shadow-[0_0_12px_#22d3ee] animate-[scan_2.5s_ease-in-out_infinite]" />
          </div>

          {/* Progress Bar & Telemetry Details */}
          <div className="w-64 md:w-80 flex flex-col items-center gap-3">
            <div className="w-full flex justify-between items-center font-mono text-xs">
              <span className="text-cyan-400 tracking-wider font-semibold">RECONSTRUCTING SYSTEM</span>
              <span className="text-orange-400 font-bold">{loadingProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#0e1726] rounded-full overflow-hidden p-[1px] border border-cyan-950">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-orange-500 rounded-full transition-all duration-150 ease-out shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            <div className="font-mono text-[9px] text-slate-500 text-center tracking-wide h-4">
              {loadingProgress < 30 && "INITIALIZING Blueprints & Matrices..."}
              {loadingProgress >= 30 && loadingProgress < 60 && "PARSING SAMURAI ARMOR SUBCOMPONENTS..."}
              {loadingProgress >= 60 && loadingProgress < 85 && "CALIBRATING RED KATANA TELEMETRY..."}
              {loadingProgress >= 85 && "RESTRUCTURING REVERSE ENGINEERING CORE..."}
            </div>
          </div>
        </div>
      )}

      {/* ────────────────────────────────────────────────────────────────
          PHASE 2: TITLE INTERSTITIAL (REV-A-THON 3.0 REVEAL)
          ──────────────────────────────────────────────────────────────── */}
      {phase === "title" && (
        <div className={`${overlayPosition} inset-0 z-40 flex flex-col items-center justify-center bg-[#040609] px-6 select-none animate-fadeIn`}>
          {/* Cybernetic geometric framing */}
          <div className="absolute top-12 left-12 w-8 h-8 border-t-2 border-l-2 border-cyan-500/30" />
          <div className="absolute top-12 right-12 w-8 h-8 border-t-2 border-r-2 border-cyan-500/30" />
          <div className="absolute bottom-12 left-12 w-8 h-8 border-b-2 border-l-2 border-cyan-500/30" />
          <div className="absolute bottom-12 right-12 w-8 h-8 border-b-2 border-r-2 border-cyan-500/30" />

          <div className="text-center flex flex-col items-center gap-4">
            <p className="font-mono text-xs md:text-sm tracking-[0.4em] text-orange-500/90 font-semibold uppercase animate-pulse">
              IEEE RAS CEC // EDITION 3.0
            </p>
            
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 uppercase drop-shadow-[0_0_25px_rgba(34,211,238,0.3)] font-mono">
              REV<span className="text-cyan-400 font-light">-</span>A<span className="text-cyan-400 font-light">-</span>THON <span className="text-orange-500">3.0</span>
            </h1>

            <div className="flex items-center gap-3 mt-2 text-xs md:text-sm tracking-[0.3em] font-mono text-slate-400">
              <span className="text-cyan-400 font-bold">REVERSE.</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-200 font-bold">RETHINK.</span>
              <span className="text-slate-600">•</span>
              <span className="text-orange-400 font-bold">REBUILD.</span>
            </div>
            
            <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent mt-6" />
          </div>
        </div>
      )}

      {/* ────────────────────────────────────────────────────────────────
          PHASE 3: TRADITIONAL SLIDING DOORS LAYER
          ──────────────────────────────────────────────────────────────── */}
      {doorsState !== "offscreen" && (doorsState === "closing" || doorsState === "closed" || doorsState === "opening") && (
        <div className={`${overlayPosition} inset-0 z-50 pointer-events-none flex`}>
          {/* Left Door */}
          <div
            className={`w-1/2 h-full bg-[#18120e] border-r-8 border-[#2e1d13] relative flex flex-col justify-between p-6 pointer-events-auto transition-transform duration-[950ms] cubic-bezier(0.25, 1, 0.35, 1) shadow-[10px_0_30px_rgba(0,0,0,0.8)]
              ${doorsState === "closing" || doorsState === "closed" ? "translate-x-0" : "-translate-x-full"}`}
          >
            {/* Shoji Lattice Pattern */}
            <div className="absolute inset-4 border-2 border-[#3d2719] bg-[linear-gradient(to_right,#2a1910_1px,transparent_1px),linear-gradient(to_bottom,#2a1910_1px,transparent_1px)] bg-[size:40px_60px] opacity-40" />
            <div className="absolute inset-0 bg-radial-[circle_at_left_center,rgba(0,0,0,0)_40%,rgba(0,0,0,0.6)_100%]" />

            {/* Traditional Door Handle & Brass Plate */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-32 bg-[#2d1c12] border-2 border-[#4a3120] rounded-l flex items-center justify-center shadow-md">
              <div className="w-3 h-20 bg-amber-700/40 rounded border border-amber-600/30 flex flex-col justify-around py-2 items-center">
                <div className="w-1 h-1 bg-amber-500/50 rounded-full" />
                <div className="w-1 h-1 bg-amber-500/50 rounded-full" />
                <div className="w-1 h-1 bg-amber-500/50 rounded-full" />
              </div>
            </div>

            {/* Corner Ornamental Accents */}
            <div className="relative font-mono text-[9px] text-orange-500/40 tracking-widest uppercase">
              RAS_CEC // GATE_L
            </div>
            <div className="relative font-mono text-[8px] text-slate-600 tracking-wider self-start">
              [SECTOR_01_WEST]
            </div>
          </div>

          {/* Right Door */}
          <div
            className={`w-1/2 h-full bg-[#18120e] border-l-8 border-[#2e1d13] relative flex flex-col justify-between p-6 pointer-events-auto transition-transform duration-[950ms] cubic-bezier(0.25, 1, 0.35, 1) shadow-[-10px_0_30px_rgba(0,0,0,0.8)]
              ${doorsState === "closing" || doorsState === "closed" ? "translate-x-0" : "translate-x-full"}`}
          >
            {/* Shoji Lattice Pattern */}
            <div className="absolute inset-4 border-2 border-[#3d2719] bg-[linear-gradient(to_right,#2a1910_1px,transparent_1px),linear-gradient(to_bottom,#2a1910_1px,transparent_1px)] bg-[size:40px_60px] opacity-40" />
            <div className="absolute inset-0 bg-radial-[circle_at_right_center,rgba(0,0,0,0)_40%,rgba(0,0,0,0.6)_100%]" />

            {/* Traditional Door Handle & Brass Plate */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-32 bg-[#2d1c12] border-2 border-[#4a3120] rounded-r flex items-center justify-center shadow-md">
              <div className="w-3 h-20 bg-amber-700/40 rounded border border-amber-600/30 flex flex-col justify-around py-2 items-center">
                <div className="w-1 h-1 bg-amber-500/50 rounded-full" />
                <div className="w-1 h-1 bg-amber-500/50 rounded-full" />
                <div className="w-1 h-1 bg-amber-500/50 rounded-full" />
              </div>
            </div>

            {/* Corner Ornamental Accents */}
            <div className="relative font-mono text-[9px] text-orange-500/40 tracking-widest uppercase text-right">
              REV_3.0 // GATE_R
            </div>
            <div className="relative font-mono text-[8px] text-slate-600 tracking-wider self-end">
              [SECTOR_02_EAST]
            </div>
          </div>
        </div>
      )}

      {/* ────────────────────────────────────────────────────────────────
          PHASE 4: THE DOJO HERO SECTION
          ──────────────────────────────────────────────────────────────── */}
      {phase === "hero" && (
        <section className={`relative ${embedded ? "min-h-[82vh]" : "min-h-screen"} w-full flex flex-col justify-between overflow-hidden`}>
          
          {/* Background: Dojo Image Asset */}
          <div className="absolute inset-0 z-0">
            <img
              src={samuraiHeroImg}
              alt="Robotic Samurai Armor and Katana"
              className="w-full h-full object-contain object-right brightness-[0.65] contrast-[1.05] pr-4 md:pr-12"
            />
            {/* Ambient Dark Gradient Vignette for Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#06080c]/55 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06080c]/90 via-[#06080c]/55 to-transparent" />
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#070708]/90 to-transparent" />
          </div>

          {!embedded && (
            <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm tracking-widest text-orange-500 font-bold">REV-A-THON 3.0</span>
                <span className="text-slate-600 text-xs">|</span>
                <span className="text-[10px] font-mono text-slate-400 tracking-wider hidden sm:inline">IEEE RAS CEC</span>
              </div>
              <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest text-slate-300">
                <a href="#about" className="hover:text-cyan-400 transition-colors">ABOUT</a>
                <a href="#timeline" className="hover:text-cyan-400 transition-colors">DETAILS</a>
                <a href="#highlights" className="hover:text-cyan-400 transition-colors">HIGHLIGHTS</a>
                <a href="#gallery" className="hover:text-cyan-400 transition-colors">GALLERY</a>
              </nav>
              <div>
                <a href="#register" className="px-4 py-1.5 border border-cyan-500/40 rounded font-mono text-[11px] tracking-wider text-cyan-300 bg-cyan-950/20 hover:bg-cyan-500 hover:text-black transition-all cursor-pointer">
                  REGISTER NOW
                </a>
              </div>
            </header>
          )}

          {/* Hero Content Overlay (Positioned to complement the armor on left and katana in center) */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col justify-center flex-grow py-12">
            <div className="max-w-2xl flex flex-col gap-5 mt-16 md:mt-24">
              
              {/* Event Badge / Organizing Body */}
              <div className="flex items-center gap-2 self-start bg-[#0b1019]/80 border border-cyan-500/30 px-3 py-1 rounded-full backdrop-blur-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-400 uppercase font-semibold">
                  OFFLINE REVERSE-ENGINEERING HACKATHON
                </span>
              </div>

              {/* Main Title & Philosophy */}
              <div className="flex flex-col gap-2">
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-white font-mono uppercase">
                  REV<span className="text-cyan-400">-</span>A<span className="text-cyan-400">-</span>THON <span className="text-orange-500">3.0</span>
                </h1>
                <p className="text-sm md:text-base font-mono text-slate-300 tracking-widest flex items-center gap-2 flex-wrap">
                  <span className="text-cyan-400 font-bold">REVERSE.</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-200 font-bold">RETHINK.</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-orange-400 font-bold">REBUILD.</span>
                </p>
              </div>

              {/* Event Concept Description */}
              <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans max-w-lg">
                Step inside the dojo of practical engineering. Deconstruct complex systems, analyze their underlying architecture, and rebuild them with superior mechanics. Organized by the IEEE Robotics & Automation Society Student Branch Chapter at College of Engineering Chengannur (CEC).
              </p>

              {/* Core Telemetry Details (Date, Venue, etc.) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-b border-slate-800/60 py-4 my-2 max-w-lg">
                <div>
                  <div className="text-[10px] font-mono text-slate-500 tracking-wider uppercase">VENUE</div>
                  <div className="text-xs font-mono font-semibold text-slate-200">CEC CAMPUS, KERALA</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 tracking-wider uppercase">STATUS</div>
                  <div className="text-xs font-mono font-semibold text-cyan-400 animate-pulse">REGISTRATIONS OPEN</div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-[10px] font-mono text-slate-500 tracking-wider uppercase">ORGANIZER</div>
                  <div className="text-xs font-mono font-semibold text-slate-200">IEEE RAS SBC CEC</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mt-2">
                <a href="#register" className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-cyan-500 text-black font-mono text-xs font-bold tracking-widest rounded hover:brightness-110 shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all cursor-pointer">
                  SECURE YOUR SLOT
                </a>
                <a href="#guidelines" className="px-6 py-3 border border-slate-700 hover:border-cyan-500/50 bg-slate-900/40 text-slate-300 hover:text-white font-mono text-xs tracking-widest rounded transition-all cursor-pointer">
                  EXPLORE GUIDELINES
                </a>
              </div>

            </div>
          </div>

          {/* Footer Indicators */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-900/60 text-[10px] font-mono text-slate-500">
            {!embedded && (
              <div>
                © 2026 IEEE RAS SBC CEC. ALL RIGHTS RESERVED.
              </div>
            )}
            <div className="flex items-center gap-4 ml-auto">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
                DOJO ASSET ACTIVE // SAMURAI_ARMOR_STAND
              </span>
              <button 
                onClick={() => {
                  setPhase("loading");
                  setLoadingProgress(0);
                  setDoorsState("open_initial");
                }}
                className="hover:text-cyan-400 transition-colors cursor-pointer"
              >
                [REPLAY SEQUENCE]
              </button>
            </div>
          </div>

        </section>
      )}

      {/* Custom Keyframe Animations */}
      <style>{`
        @keyframes scan {
          0% { top: 10%; opacity: 0.2; }
          50% { top: 85%; opacity: 0.9; }
          100% { top: 10%; opacity: 0.2; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        .cubic-bezier {
          transition-timing-function: cubic-bezier(0.25, 1, 0.35, 1);
        }
      `}</style>

    </div>
  );
}