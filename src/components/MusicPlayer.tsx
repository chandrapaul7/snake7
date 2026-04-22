import { useRef, useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'AI-GEN : NEON GRIDS', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'AI-GEN : CYBERNETIC', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 3, title: 'AI-GEN : DEEP BASS', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3' },
];

export function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Auto-play prevented by browser. User interaction needed.", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [currentTrack, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const nextTrack = () => setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
  const prevTrack = () => setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <div className="bg-gray-900/80 p-5 rounded-xl border border-pink-500/50 shadow-[0_0_20px_rgba(236,72,153,0.3)] max-w-[320px] w-full isolate backdrop-blur-md relative overflow-hidden group">
      
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-50"></div>

      <audio ref={audioRef} src={TRACKS[currentTrack].url} onEnded={nextTrack} />
      
      <div className="flex items-center space-x-4 mb-6 relative z-10">
        <div className="relative flex-shrink-0">
          <div className={`absolute inset-0 bg-pink-500 rounded-full blur-md ${isPlaying ? 'opacity-70 animate-pulse' : 'opacity-0'} transition-opacity`}></div>
          <div className="relative bg-gray-950 p-3 rounded-full border border-pink-500/50">
            <Music className={`text-pink-400 w-6 h-6 ${isPlaying ? 'animate-bounce' : ''}`} />
          </div>
        </div>
        <div className="overflow-hidden flex-1">
          <p className="text-pink-400 font-bold text-sm truncate tracking-wider drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">
            {TRACKS[currentTrack].title}
          </p>
          <p className="text-pink-400/60 text-xs mt-1 uppercase tracking-widest font-mono">
            {isPlaying ? '▶ PLAYING' : '■ STOPPED'}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4 relative z-10 px-2">
        <button onClick={prevTrack} className="p-2 hover:bg-pink-500/20 rounded-full text-pink-400 transition-colors">
          <SkipBack className="w-5 h-5 fill-current" />
        </button>
        <button 
          onClick={() => setIsPlaying(!isPlaying)} 
          className="p-4 bg-pink-500 hover:bg-pink-400 rounded-full text-gray-950 transition-all shadow-[0_0_15px_rgba(236,72,153,0.6)] hover:shadow-[0_0_25px_rgba(236,72,153,0.9)] hover:scale-105 active:scale-95"
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </button>
        <button onClick={nextTrack} className="p-2 hover:bg-pink-500/20 rounded-full text-pink-400 transition-colors">
          <SkipForward className="w-5 h-5 fill-current" />
        </button>
      </div>

      <div className="flex items-center gap-3 mt-4 text-pink-400 relative z-10 px-1">
        <button onClick={toggleMute} className="hover:text-pink-300 transition-colors">
          {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
        <input 
          type="range" 
          min="0" max="1" step="0.01" 
          value={isMuted ? 0 : volume} 
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="w-full accent-pink-500 h-1.5 bg-gray-950 rounded-lg appearance-none cursor-pointer border border-pink-500/30"
        />
      </div>
    </div>
  );
}
