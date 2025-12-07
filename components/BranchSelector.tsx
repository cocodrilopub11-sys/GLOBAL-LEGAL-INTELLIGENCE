
import React from 'react';

export type Branch = 'USA' | 'Chile' | 'Mexico' | 'Spain' | 'Immigration';

interface BranchSelectorProps {
  currentBranch: Branch;
  onBranchChange: (branch: Branch) => void;
}

export const BranchSelector: React.FC<BranchSelectorProps> = ({ currentBranch, onBranchChange }) => {
  const getButtonClasses = (branch: Branch) => {
    const baseClasses = "w-full py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500";
    if (branch === currentBranch) {
      return `${baseClasses} bg-blue-600 text-white shadow-lg`;
    }
    return `${baseClasses} bg-gray-700 text-gray-300 hover:bg-gray-600`;
  };

  return (
    <div className="container mx-auto max-w-3xl mt-4 p-2 bg-gray-900 rounded-lg overflow-x-auto">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 min-w-[300px]">
        <button onClick={() => onBranchChange('USA')} className={getButtonClasses('USA')}>
          EE.UU.
        </button>
        <button onClick={() => onBranchChange('Chile')} className={getButtonClasses('Chile')}>
          Chile
        </button>
        <button onClick={() => onBranchChange('Mexico')} className={getButtonClasses('Mexico')}>
          México
        </button>
        <button onClick={() => onBranchChange('Spain')} className={getButtonClasses('Spain')}>
          España
        </button>
        <button onClick={() => onBranchChange('Immigration')} className={`${getButtonClasses('Immigration')} bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white`}>
          Inmigración Global
        </button>
      </div>
    </div>
  );
};
