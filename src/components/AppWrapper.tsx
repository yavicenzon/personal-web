import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Welcome from './Welcome';

export default function AppWrapper({ children }: { children: React.ReactNode }) {
    const [entered, setEntered] = useState(false);

    return (
        <>
            <AnimatePresence mode="wait">
                {!entered && (
                    <Welcome onComplete={() => setEntered(true)} />
                )}
            </AnimatePresence>

            {entered && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    {children}
                </motion.div>
            )}
        </>
    );
}
