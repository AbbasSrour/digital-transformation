import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
    onGetData: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetData }) => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
            {/* Enhanced Background decorative elements */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px] -z-10 animate-pulse-glow"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/30 rounded-full blur-[120px] -z-10 animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] -z-10"></div>

            <h1 className="text-6xl md:text-8xl font-extrabold mb-8 gradient-text animate-fade-in leading-tight">
                Digital Transformation <br /> Barriers in Lebanon
            </h1>

            <p className="text-xl md:text-3xl text-gray-200 max-w-3xl mb-16 animate-fade-in font-light leading-relaxed" style={{ animationDelay: '0.2s' }}>
                We asked the community to identify the single biggest obstacle. <br />
                <span className="text-purple-300 font-medium">Here is what the data says.</span>
            </p>

            <button
                onClick={onGetData}
                className="group relative px-10 py-5 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 hover:from-purple-600/40 hover:to-cyan-600/40 text-white rounded-full transition-all duration-500 backdrop-blur-md border border-white/20 animate-fade-in flex items-center gap-3 text-lg font-semibold glow-on-hover button-glow shadow-2xl"
                style={{ animationDelay: '0.4s' }}
            >
                Explore Data
                <ArrowDown className="w-6 h-6 group-hover:translate-y-2 transition-transform duration-300" />
            </button>
        </section>
    );
};
