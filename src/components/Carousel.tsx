import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, type ThemeCardData } from './Card';
import { InsightCard } from './InsightCard';

interface CarouselProps {
    data: ThemeCardData[];
    summary: string;
}

export const Carousel: React.FC<CarouselProps> = ({ data, summary }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const totalSlides = data.length + 1; // +1 for Insight Card

    // Calculate total responses by summing all answer counts
    const totalResponses = data.reduce((total, theme) => {
        const themeTotal = theme.answers.reduce((sum, answer) => sum + answer.count, 0);
        return total + themeTotal;
    }, 0);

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
            {/* Navigation Buttons */}
            {!isFirstSlide && (
                <button
                    onClick={prevSlide}
                    className="absolute left-0 md:left-4 z-10 p-4 rounded-full bg-gray-800/40 hover:bg-gray-800/60 backdrop-blur-md border border-gray-700/50 hover:border-violet-500/50 transition-all duration-300 text-gray-300 hover:text-violet-400 shadow-xl"
                >
                    <ChevronLeft className="w-7 h-7" />
                </button>
            )}

            {!isLastSlide && (
                <button
                    onClick={nextSlide}
                    className="absolute right-0 md:right-4 z-10 p-4 rounded-full bg-gray-800/40 hover:bg-gray-800/60 backdrop-blur-md border border-gray-700/50 hover:border-violet-500/50 transition-all duration-300 text-gray-300 hover:text-violet-400 shadow-xl"
                >
                    <ChevronRight className="w-7 h-7" />
                </button>
            )}

            {/* Cards Container */}
            <div
                key={activeIndex}
                className="w-full flex justify-center items-center"
            >
                {activeIndex < data.length ? (
                    <Card data={data[activeIndex]} isActive={true} />
                ) : (
                    <InsightCard isActive={true} summary={summary} totalResponses={totalResponses} />
                )}
            </div>

            {/* Pagination Indicators */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-3 pb-4">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2.5 rounded-full transition-all duration-500 ${idx === activeIndex
                            ? 'bg-violet-500 w-10 shadow-lg shadow-violet-500/30'
                            : 'bg-gray-600/50 hover:bg-gray-500/70 w-2.5'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};
