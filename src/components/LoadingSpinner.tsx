import React from 'react';

export const LoadingSpinner: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            {/* Background effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-violet-500/5 rounded-full blur-[150px]"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-violet-400/5 rounded-full blur-[150px]"></div>
            </div>

            {/* Spinner */}
            <div className="relative">
                <div className="w-20 h-20 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-violet-400/50 rounded-full animate-spin" style={{ animationDuration: '1.5s' }}></div>
            </div>

            {/* Loading text */}
            <p className="mt-8 text-xl text-gray-400 animate-pulse">
                Analyzing data...
            </p>
        </div>
    );
};
