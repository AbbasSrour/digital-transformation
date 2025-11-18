import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
    onGetData: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetData }) => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl -z-10"></div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 animate-fade-in">
                Digital Transformation <br /> Barriers in Lebanon
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                We asked the community to identify the single biggest obstacle. <br />
                Here is what the data says.
            </p>

            <button
                onClick={onGetData}
                className="group relative px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all duration-300 backdrop-blur-sm border border-white/10 animate-fade-in flex items-center gap-2"
                style={{ animationDelay: '0.4s' }}
            >
                Explore Data
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </button>
        </section>
    );
};
