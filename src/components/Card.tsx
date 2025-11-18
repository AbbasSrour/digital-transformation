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
            className={`glass-panel rounded-3xl p-8 w-full max-w-md mx-auto transition-all duration-500 transform ${isActive ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-50 translate-y-4'
                }`}
        >
            <h2 className="text-3xl font-bold mb-2 text-white">{data.title}</h2>
            <p className="text-gray-400 mb-8 text-sm">{data.description}</p>

            <div className="space-y-4">
                {data.answers.map((answer, idx) => (
                    <div key={idx} className="relative">
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-200 font-medium">{answer.word}</span>
                            <span className="text-gray-400">{answer.count}</span>
                        </div>
                        <div className="h-3 bg-gray-700/50 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: isActive ? `${(answer.count / maxCount) * 100}%` : '0%' }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
