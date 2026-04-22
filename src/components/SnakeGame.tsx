import { useState, useEffect, useRef } from 'react';
import { Trophy, RefreshCw } from 'lucide-react';
import { useInterval } from '../hooks/useInterval';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIR = { x: 0, y: -1 };
const SPEED = 120; // ms per tick

const generateFood = (snake: {x:number, y:number}[]) => {
  let newFood;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
}

export function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIR);
  // Using an initial value far from the snake
  const [food, setFood] = useState({ x: 15, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Store the last processed direction to prevent double-move self-collision
  const lastDirectionRef = useRef(direction);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIR);
    lastDirectionRef.current = INITIAL_DIR;
    setScore(0);
    setGameOver(false);
    setHasStarted(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  const startGame = () => {
    if (gameOver) resetGame();
    setHasStarted(true);
    setIsPaused(false);
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling for navigation keys inside the game area
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
         e.preventDefault();
      }

      if (e.key === ' ') {
        if (gameOver) {
          resetGame();
          startGame();
          return;
        }
        if (!hasStarted) {
          startGame();
          return;
        }
        setIsPaused(p => !p);
        return;
      }

      if (!hasStarted || isPaused || gameOver) return;

      const lastDir = lastDirectionRef.current;
      switch (e.key) {
        case 'ArrowUp': case 'w': case 'W':
          if (lastDir.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown': case 's': case 'S':
          if (lastDir.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft': case 'a': case 'A':
          if (lastDir.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight': case 'd': case 'D':
          if (lastDir.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, isPaused, gameOver]);

  useInterval(() => {
    if (!hasStarted || isPaused || gameOver) return;

    const newHead = {
      x: snake[0].x + direction.x,
      y: snake[0].y + direction.y
    };

    // Wall collision
    if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
      handleGameOver();
      return;
    }

    // Self collision
    if (snake.some((s, index) => index !== snake.length - 1 && s.x === newHead.x && s.y === newHead.y)) {
      handleGameOver();
      return;
    }

    const newSnake = [newHead, ...snake];

    // Food eating logic
    if (newHead.x === food.x && newHead.y === food.y) {
      setScore(s => s + 10);
      setFood(generateFood(newSnake));
    } else {
      newSnake.pop(); // Remove tail if no food eaten
    }

    setSnake(newSnake);
    lastDirectionRef.current = direction; // Update processed direction
  }, SPEED);

  const handleGameOver = () => {
    setGameOver(true);
    if (score > highScore) setHighScore(score);
  };

  const handleMobileInput = (newDir: {x:number, y:number}) => {
    const lastDir = lastDirectionRef.current;
    if (newDir.x !== 0 && lastDir.x === 0) setDirection(newDir);
    if (newDir.y !== 0 && lastDir.y === 0) setDirection(newDir);
  }

  return (
    <div className="flex flex-col items-center w-full max-w-[440px]">
       {/* Score Board */}
       <div className="flex justify-between w-full mb-4 text-cyan-400 font-bold p-3 bg-gray-900/80 rounded-xl border border-cyan-500/30 backdrop-blur-sm shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          <div className="flex items-center gap-2 text-xl drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] tracking-wider">
            SCORE: {score}
          </div>
          <div className="flex items-center gap-2 text-pink-500 drop-shadow-[0_0_8px_rgba(236,72,153,0.8)] text-xl tracking-wider">
            <Trophy className="w-5 h-5 fill-current" />
            {highScore}
          </div>
       </div>

       {/* Game Board Container */}
       <div className="relative w-full aspect-square bg-[#050510] border-[3px] border-cyan-500 shadow-[0_0_35px_rgba(6,182,212,0.4)] rounded-xl overflow-hidden isolate ring-4 ring-pink-500/20">
         
         {/* Grid background styling */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.08)_1px,transparent_1px)] bg-[size:5%_5%]" />

         {/* Overlays */}
         {!hasStarted && !gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-20">
               <button onClick={startGame} className="px-8 py-4 bg-cyan-500 text-gray-950 font-black rounded-xl hover:bg-cyan-400 transition-all shadow-[0_0_25px_rgba(6,182,212,0.8)] hover:shadow-[0_0_35px_rgba(6,182,212,1)] hover:scale-105 active:scale-95 uppercase tracking-widest text-lg">
                  Start Game<br/><span className="text-xs opacity-70 block mt-1">(Space)</span>
               </button>
            </div>
         )}

         {isPaused && hasStarted && !gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-20">
               <div className="text-4xl font-black text-cyan-400 tracking-[0.2em] drop-shadow-[0_0_15px_rgba(6,182,212,0.8)] animate-pulse">PAUSED</div>
            </div>
         )}

         {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md z-20">
               <div className="text-5xl font-black text-pink-500 mb-2 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)] tracking-wider">GAME OVER</div>
               <div className="text-cyan-400 mb-8 font-bold text-xl drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">FINAL SCORE: {score}</div>
               <button onClick={() => { resetGame(); startGame(); }} className="flex items-center gap-2 px-8 py-4 bg-pink-500 text-gray-950 font-black rounded-xl hover:bg-pink-400 transition-all shadow-[0_0_25px_rgba(236,72,153,0.8)] hover:shadow-[0_0_35px_rgba(236,72,153,1)] hover:scale-105 active:scale-95 uppercase tracking-widest">
                  <RefreshCw className="w-5 h-5" /> Play Again
               </button>
            </div>
         )}

         {/* Food */}
         <div
           className="absolute bg-yellow-400 rounded-full animate-pulse z-10"
           style={{
             left: `${food.x * 5}%`,
             top: `${food.y * 5}%`,
             width: '5%',
             height: '5%',
             boxShadow: '0 0 15px #facc15, 0 0 25px #facc15'
           }}
         />

         {/* Snake Rendering */}
         {snake.map((segment, index) => {
           const isHead = index === 0;
           return (
             <div
               key={index}
               className={`absolute rounded-sm transition-all duration-[60ms] z-10 ${
                 isHead ? 'bg-white' : 'bg-cyan-400'
               }`}
               style={{
                 left: `${segment.x * 5}%`,
                 top: `${segment.y * 5}%`,
                 width: '5%',
                 height: '5%',
                 boxShadow: isHead ? '0 0 20px #fff, 0 0 15px #22d3ee' : '0 0 12px #22d3ee',
                 transform: 'scale(1)' // keeping scale 1 to make snake blocks connected
               }}
             >
                {/* Add a tiny darker core to the snake body blocks to look more textured */}
                {!isHead && <div className="absolute inset-[2px] bg-cyan-500/80 rounded-[1px]" />}
             </div>
           );
         })}
       </div>

       {/* Mobile Controls Hint */}
       <div className="mt-8 text-cyan-500/50 text-sm hidden sm:block tracking-widest uppercase text-center w-full relative z-10 font-mono">
          [ <span className="text-cyan-300 font-bold">W A S D</span> / <span className="text-cyan-300 font-bold">ARROWS</span> : MOVE ] &nbsp; [ <span className="text-cyan-300 font-bold">SPACE</span> : PAUSE/START ]
       </div>
       
       {/* Mobile On-Screen Controls */}
       <div className="grid grid-cols-3 gap-3 mt-6 sm:hidden w-full max-w-[220px] relative z-10">
         <div />
         <button onClick={(e) => { e.preventDefault(); handleMobileInput({x:0, y:-1}); }} className="bg-gray-900/80 p-5 rounded-xl active:bg-cyan-600/50 border-2 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)] flex justify-center text-cyan-300 backdrop-blur-sm">&#x25B2;</button>
         <div />
         <button onClick={(e) => { e.preventDefault(); handleMobileInput({x:-1, y:0}); }} className="bg-gray-900/80 p-5 rounded-xl active:bg-cyan-600/50 border-2 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)] flex justify-center text-cyan-300 backdrop-blur-sm">&#x25C0;</button>
         <button onClick={(e) => { e.preventDefault(); handleMobileInput({x:0, y:1}); }} className="bg-gray-900/80 p-5 rounded-xl active:bg-cyan-600/50 border-2 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)] flex justify-center text-cyan-300 backdrop-blur-sm">&#x25BC;</button>
         <button onClick={(e) => { e.preventDefault(); handleMobileInput({x:1, y:0}); }} className="bg-gray-900/80 p-5 rounded-xl active:bg-cyan-600/50 border-2 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)] flex justify-center text-cyan-300 backdrop-blur-sm">&#x25B6;</button>
       </div>
    </div>
  );
}
