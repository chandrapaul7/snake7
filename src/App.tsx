import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020205] text-white flex flex-col items-center justify-start xl:justify-center p-4 sm:p-8 relative overflow-x-hidden font-sans pb-16">
      
      {/* Background Ambient Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-pink-600/10 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Header */}
      <header className="mb-10 mt-6 xl:mt-0 text-center z-10 relative">
        <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-cyan-300 to-pink-500 drop-shadow-[0_0_20px_rgba(236,72,153,0.5)]">
           CYBERSNAKE
        </h1>
        <div className="flex items-center justify-center gap-3 mt-2">
           <div className="h-[1px] w-8 bg-cyan-500/50" />
           <p className="text-cyan-400/80 tracking-[0.3em] text-xs sm:text-sm uppercase font-bold drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">
             Synthwave Edition
           </p>
           <div className="h-[1px] w-8 bg-cyan-500/50" />
        </div>
      </header>

      <main className="z-10 w-full flex flex-col xl:flex-row items-center xl:items-start justify-center gap-12 lg:gap-24 max-w-7xl">
         
         {/* Center/Left: Game */}
         <div className="w-full flex-1 flex justify-center xl:justify-end xl:pr-12">
            <SnakeGame />
         </div>

         {/* Bottom/Right: Music Player Container */}
         <div className="w-full xl:w-[350px] flex flex-col items-center xl:items-start xl:pt-16">
            
            <div className="mb-4 flex items-center gap-3 bg-gray-900/50 px-4 py-2 rounded-full border border-pink-500/30">
               <div className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-pulse shadow-[0_0_8px_#ec4899]" />
               <h2 className="text-pink-400 font-bold tracking-widest text-sm drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">
                  NOW PLAYING
               </h2>
            </div>
            
            <MusicPlayer />

            {/* Aesthetic fluff logs */}
            <div className="mt-16 opacity-30 flex-col gap-2.5 items-end xl:items-start hidden sm:flex text-[10px] sm:text-xs font-mono text-cyan-300 xl:text-left text-right w-full tracking-widest">
              <p>[OS]: SYS.BOOT.SEQ().......................<span className="text-green-400">OK</span></p>
              <p>[AUDIO]: SYNTH.CORE.INITIALIZE()...........<span className="text-green-400">READY</span></p>
              <p>[GAME]: SNAKE.ENGINE.V2....................<span className="text-green-400">LOADED</span></p>
              <p>[GRID]: DIMENSIONS.SYNC....................<span className="text-green-400">20x20</span></p>
              <p className="mt-4 animate-pulse opacity-80">&gt; _ AWAITING_USER_INPUT</p>
            </div>

         </div>
      </main>
      
      {/* Scanlines overlay across the whole screen for aesthetic */}
      <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] mix-blend-overlay z-50"></div>
    </div>
  );
}
