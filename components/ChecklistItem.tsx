
import React from 'react';

interface ChecklistItemProps {
  label: string;
  value: boolean | null;
  onValueChange: (value: boolean) => void;
}

const ChecklistItem: React.FC<ChecklistItemProps> = ({ label, value, onValueChange }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-3 border-b border-slate-200">
      <span className="text-slate-700 font-medium mb-2 sm:mb-0">{label}</span>
      <div className="flex space-x-2">
        <button
          type="button"
          onClick={() => onValueChange(true)}
          className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors ${
            value === true ? 'bg-green-500 text-white shadow' : 'bg-slate-200 text-slate-700 hover:bg-green-200'
          }`}
        >
          Validado
        </button>
        <button
          type="button"
          onClick={() => onValueChange(false)}
          className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors ${
            value === false ? 'bg-red-500 text-white shadow' : 'bg-slate-200 text-slate-700 hover:bg-red-200'
          }`}
        >
          No Validado
        </button>
      </div>
    </div>
  );
};

export default ChecklistItem;
