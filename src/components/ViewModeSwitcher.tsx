import { useState, useEffect } from 'react';
import { Smartphone, Monitor } from 'lucide-react';

export default function ViewModeSwitcher() {
    const [mode, setMode] = useState('desktop');

    useEffect(() => {
        const root = document.documentElement;
        if (mode === 'mobile') {
            root.classList.add('force-mobile');
            root.style.maxWidth = '400px';
            root.style.margin = '0 auto';
            root.style.borderLeft = '1px solid #333';
            root.style.borderRight = '1px solid #333';
        } else {
            root.classList.remove('force-mobile');
            root.style.maxWidth = 'none';
            root.style.margin = '0';
            root.style.border = 'none';
        }
    }, [mode]);

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex gap-2 p-2 glass-card bg-black/80">
            <button
                onClick={() => setMode('desktop')}
                className={`p-2 rounded-lg transition-colors ${mode === 'desktop' ? 'bg-neon-purple text-white' : 'text-gray-400 hover:text-white'}`}
                title="Desktop View"
            >
                <Monitor size={20} />
            </button>
            <button
                onClick={() => setMode('mobile')}
                className={`p-2 rounded-lg transition-colors ${mode === 'mobile' ? 'bg-neon-purple text-white' : 'text-gray-400 hover:text-white'}`}
                title="Mobile View"
            >
                <Smartphone size={20} />
            </button>
        </div>
    );
}
