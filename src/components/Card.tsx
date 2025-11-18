import React from 'react';

export interface ThemeAnswer {
    word: string;
    count: number;
}

export interface ThemeCardData {
    title: string;
    description: string;
    answers: ThemeAnswer[];
}

interface CardProps {
    data: ThemeCardData;
    isActive: boolean;
}

export const Card: React.FC<CardProps> = ({ data, isActive }) => {
    const maxCount = Math.max(...data.answers.map(a => a.count));

    // Show top 8 answers, sorted by count
    const topAnswers = [...data.answers]
        .sort((a, b) => b.count - a.count)
        .slice(0, 8);

    return (
        <div
            className={`glass-strong rounded-3xl p-10 w-full max-w-lg mx-auto transition-all duration-500 transform hover-lift ${isActive ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-50 translate-y-4'
                } shadow-2xl border border-white/10`}
        >
            <div className={`transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                <h2 className="text-4xl font-bold mb-3 text-gray-100">{data.title}</h2>
                <p className="text-gray-400 mb-6 text-base leading-relaxed">{data.description}</p>

                {/* Scrollable container for answers */}
                <div className="max-h-[400px] overflow-y-auto pr-2 space-y-4 scrollbar-thin">
                    {topAnswers.map((answer, idx) => (
                        <div key={idx} className="relative group">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-200 font-medium text-base">{answer.word}</span>
                                <span className="text-violet-400 font-semibold text-base">{answer.count}</span>
                            </div>
                            <div className="h-3 bg-gray-800/40 rounded-full overflow-hidden border border-gray-700/50">
                                <div
                                    className="h-full bg-gradient-to-r from-violet-500 to-violet-400 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-violet-500/20"
                                    style={{
                                        width: isActive ? `${(answer.count / maxCount) * 100}%` : '0%',
                                        transitionDelay: `${idx * 80}ms`
                                    }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Show indicator if there are more answers */}
                {data.answers.length > 8 && (
                    <p className="text-gray-500 text-sm mt-4 text-center">
                        Showing top 8 of {data.answers.length} responses
                    </p>
                )}
            </div>
        </div>
    );
};
