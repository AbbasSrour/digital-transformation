import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, type ThemeCardData } from './Card';
import { InsightCard } from './InsightCard';

interface CarouselProps {
    data: ThemeCardData[];
}

export const Carousel: React.FC<CarouselProps> = ({ data }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const totalSlides = data.length + 1; // +1 for Insight Card

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % totalSlides);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    const isFirstSlide = activeIndex === 0;
    const isLastSlide = activeIndex === totalSlides - 1;

    return (
        <div className="relative w-full max-w-5xl mx-auto py-12 px-4 min-h-[700px] flex items-center justify-center">
            {/* Enhanced Navigation Buttons */}
            {!isFirstSlide && (
                <button
                    onClick={prevSlide}
                    className="absolute left-0 md:left-4 z-10 p-4 rounded-full bg-gradient-to-r from-purple-600/20 to-purple-500/20 hover:from-purple-600/40 hover:to-purple-500/40 backdrop-blur-md border border-white/20 transition-all duration-300 text-white glow-on-hover shadow-xl"
                >
                    <ChevronLeft className="w-7 h-7" />
                </button>
            )}

            {!isLastSlide && (
                <button
                    onClick={nextSlide}
                    className="absolute right-0 md:right-4 z-10 p-4 rounded-full bg-gradient-to-r from-cyan-600/20 to-cyan-500/20 hover:from-cyan-600/40 hover:to-cyan-500/40 backdrop-blur-md border border-white/20 transition-all duration-300 text-white glow-on-hover shadow-xl"
                >
                    <ChevronRight className="w-7 h-7" />
                </button>
            )}

            {/* Cards Container */}
            <div className="w-full flex justify-center items-center perspective-1000">
                {activeIndex < data.length ? (
                    <Card data={data[activeIndex]} isActive={true} />
                ) : (
                    <InsightCard isActive={true} />
                )}
            </div>

            {/* Enhanced Pagination Indicators */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-3 pb-4">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2.5 rounded-full transition-all duration-500 ${idx === activeIndex
                            ? 'bg-gradient-to-r from-purple-500 to-cyan-500 w-10 shadow-lg shadow-purple-500/50'
                            : 'bg-gray-600/50 hover:bg-gray-500/70 w-2.5'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};
