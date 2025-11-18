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

    return (
        <div
            className={`glass-strong rounded-3xl p-10 w-full max-w-lg mx-auto transition-all duration-500 transform hover-lift ${isActive ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-50 translate-y-4'
                } shadow-2xl`}
        >
            <h2 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">{data.title}</h2>
            <p className="text-gray-300 mb-10 text-base leading-relaxed">{data.description}</p>

            <div className="space-y-5">
                {data.answers.map((answer, idx) => (
                    <div key={idx} className="relative group">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-white font-semibold text-base">{answer.word}</span>
                            <span className="text-purple-300 font-bold text-base">{answer.count}</span>
                        </div>
                        <div className="h-4 bg-gray-800/60 rounded-full overflow-hidden border border-white/5">
                            <div
                                className="h-full bg-gradient-to-r from-purple-500 via-purple-400 to-cyan-500 rounded-full transition-all duration-1000 ease-out progress-glow"
                                style={{
                                    width: isActive ? `${(answer.count / maxCount) * 100}%` : '0%',
                                    transitionDelay: `${idx * 100}ms`
                                }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
