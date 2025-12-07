
import React from 'react';
import { BotIcon } from './BotIcon';

export const TypingIndicator: React.FC = () => {
    return (
        <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center border-2 border-blue-400">
                <BotIcon className="w-6 h-6 text-blue-300" />
            </div>
            <div className="flex items-center space-x-2 bg-gray-700 px-5 py-4 rounded-2xl rounded-bl-none shadow-md">
                <div className="w-2.5 h-2.5 bg-blue-300 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                <div className="w-2.5 h-2.5 bg-blue-300 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                <div className="w-2.5 h-2.5 bg-blue-300 rounded-full animate-pulse"></div>
            </div>
        </div>
    );
};
