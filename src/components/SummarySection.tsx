import React from 'react';

interface SummarySectionProps {
    summary: string;
}

export const SummarySection: React.FC<SummarySectionProps> = ({ summary }) => {
    return (
        <div className="w-full max-w-4xl mx-auto px-4 py-20">
            <div className="glass-strong rounded-3xl p-10 border border-white/10 shadow-2xl animate-fade-in">
                <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    Overall Analysis
                </h2>
                <div className="text-gray-300 leading-relaxed space-y-4">
                    {summary.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="text-base">
                            {paragraph}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
};
