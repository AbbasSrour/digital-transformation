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

    return (
        <div className="relative w-full max-w-4xl mx-auto py-12 px-4 min-h-[600px] flex items-center justify-center">
            {/* Navigation Buttons */}
            <button
                onClick={prevSlide}
                className="absolute left-0 md:left-4 z-10 p-3 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 transition-all text-white"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-0 md:right-4 z-10 p-3 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 transition-all text-white"
            >
                <ChevronRight className="w-6 h-6" />
            </button>

            {/* Cards Container */}
            <div className="w-full flex justify-center items-center perspective-1000">
                {activeIndex < data.length ? (
                    <Card data={data[activeIndex]} isActive={true} />
                ) : (
                    <InsightCard isActive={true} />
                )}
            </div>

            {/* Pagination Indicators */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 pb-4">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === activeIndex ? 'bg-purple-500 w-6' : 'bg-gray-600 hover:bg-gray-500'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};
