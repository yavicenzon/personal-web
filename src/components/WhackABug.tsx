import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bug } from 'lucide-react';

export default function WhackABug() {
    const [score, setScore] = useState(0);
    const [activeHole, setActiveHole] = useState<number | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameTime, setGameTime] = useState(30);

    const holes = Array.from({ length: 9 }, (_, i) => i);

    useEffect(() => {
        let interval: any;
        let timer: any;

        if (isPlaying && gameTime > 0) {
            interval = setInterval(() => {
                const randomHole = Math.floor(Math.random() * 9);
                setActiveHole(randomHole);
            }, 700);

            timer = setInterval(() => {
                setGameTime((prev) => prev - 1);
            }, 1000);
        } else if (gameTime === 0) {
            setIsPlaying(false);
            setActiveHole(null);
        }

        return () => {
            clearInterval(interval);
            clearInterval(timer);
        };
    }, [isPlaying, gameTime]);

    const handleWhack = (index: number) => {
        if (index === activeHole && isPlaying) {
            setScore((prev) => prev + 1);
            setActiveHole(null); // Hide immediately
        }
    };

    const startGame = () => {
        setScore(0);
        setGameTime(30);
        setIsPlaying(true);
    };

    return (
        // Added specific padding adjustments for mobile
        <div className="w-full max-w-lg mx-auto p-4 md:p-6 glass-card text-center">
            <h3 className="text-xl md:text-2xl font-bold mb-2 text-neon-pink">DEBUGGING SIMULATOR</h3>
            <p className="text-gray-400 text-xs md:text-sm mb-4">Whack the bugs before they crash production!</p>

            <div className="flex justify-between items-center mb-6 text-lg md:text-xl font-mono">
                <div className="bg-black/40 px-3 py-1.5 md:px-4 md:py-2 rounded-lg border border-neon-purple/30">
                    SCORE: <span className="text-neon-purple">{score}</span>
                </div>
                <div className="bg-black/40 px-3 py-1.5 md:px-4 md:py-2 rounded-lg border border-neon-pink/30">
                    TIME: <span className={gameTime < 10 ? "text-red-500" : "text-neon-pink"}>{gameTime}s</span>
                </div>
            </div>

            {/* Grid responsive adjustments: smaller gap on mobile, dynamic aspect ratio */}
            <div className="grid grid-cols-3 gap-2 md:gap-4 mb-6 md:mb-8">
                {holes.map((index) => (
                    <div
                        key={index}
                        className="aspect-square bg-white/5 rounded-lg md:rounded-xl relative overflow-hidden border border-white/10 cursor-pointer active:scale-95 transition-transform touch-manipulation"
                        onClick={() => handleWhack(index)}
                    >
                        <AnimatePresence>
                            {activeHole === index && (
                                <motion.div
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: 50, opacity: 0 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    className="absolute inset-0 flex items-center justify-center"
                                >
                                    {/* Smaller icon size for mobile */}
                                    <Bug className="w-8 h-8 md:w-12 md:h-12 text-neon-pink drop-shadow-[0_0_10px_rgba(255,0,191,0.5)]" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>

            {!isPlaying && (
                <button
                    onClick={startGame}
                    className="w-full md:w-auto bg-neon-purple hover:bg-neon-pink text-white font-bold py-2 md:py-3 px-6 md:px-8 rounded-full transition-all hover:shadow-[0_0_20px_rgba(191,0,255,0.5)] active:scale-95 text-sm md:text-base"
                >
                    {gameTime === 0 ? "PLAY AGAIN" : "START DEBUGGING"}
                </button>
            )}
        </div>
    );
}
