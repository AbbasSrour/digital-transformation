import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
    onGetData: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetData }) => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
            {/* Elegant subtle background */}
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-[150px] -z-10"></div>
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-violet-400/5 rounded-full blur-[150px] -z-10"></div>

            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-gray-100 animate-fade-in leading-tight tracking-tight">
                Digital Transformation <br /> Barriers in Lebanon
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mb-16 animate-fade-in font-normal leading-relaxed" style={{ animationDelay: '0.2s' }}>
                We asked the community to identify the single biggest obstacle. <br />
                Here is what the data says.
            </p>

            <button
                onClick={onGetData}
                className="group relative px-8 py-4 bg-violet-500/10 hover:bg-violet-500/20 text-gray-100 rounded-full transition-all duration-300 backdrop-blur-md border border-violet-500/30 hover:border-violet-400/50 animate-fade-in flex items-center gap-2 text-lg font-medium shadow-lg"
                style={{ animationDelay: '0.4s' }}
            >
                Explore Data
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </button>
        </section>
    );
};
