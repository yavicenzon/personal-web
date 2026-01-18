import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WelcomeProps {
    onComplete: () => void;
}

export default function Welcome({ onComplete }: WelcomeProps) {
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowButton(true);
        }, 1500); // Wait for initial text animations
        return () => clearTimeout(timer);
    }, []);

    return (
        <motion.div
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center text-center p-4"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
        >
            <div className="space-y-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl md:text-6xl font-bold tracking-widest text-white mb-2">
                        SYSTEM<span className="text-neon-purple">_</span>READY
                    </h1>
                    <div className="h-1 w-24 bg-neon-purple mx-auto rounded-full"></div>
                </motion.div>

                <AnimatePresence>
                    {showButton && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(191,0,255,0.4)" }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onComplete}
                            className="group relative px-12 py-4 bg-transparent overflow-hidden rounded-full border border-neon-purple text-white font-bold tracking-[0.2em] text-xl transition-colors hover:bg-neon-purple/10"
                        >
                            <span className="relative z-10">ENTER_SYSTEM</span>
                            <div className="absolute inset-0 bg-neon-purple/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

            <motion.div
                className="absolute bottom-10 text-gray-500 text-sm font-mono"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                delay={2}
            >
                SECURE CONNECTION ESTABLISHED
            </motion.div>
        </motion.div>
    );
}
