import React from 'react';
import { CheckCircle, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toast } = useStore();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slideUp">
      <div className="bg-[#202124] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-gray-700 text-xs font-semibold">
        {toast.type === 'info' ? (
          <Info className="w-4 h-4 text-blue-400" />
        ) : (
          <CheckCircle className="w-4 h-4 text-[#34A853]" />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
