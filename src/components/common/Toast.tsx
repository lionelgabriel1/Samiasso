import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';

export const Toast: React.FC = () => {
  const { toast } = useApp();

  if (!toast) return null;

  const toneClasses =
    toast.type === 'success'
      ? 'bg-[#10385F] border-emerald-400/50 text-white'
      : toast.type === 'error'
      ? 'bg-[#7f1d1d] border-rose-400/50 text-white'
      : 'bg-[#1456A0] border-sky-300/50 text-white';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border backdrop-blur-md animate-fade-in-up text-xs sm:text-sm font-medium max-w-sm ${toneClasses}`}
    >
      {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />}
      {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />}
      {toast.type === 'info' && <Info className="w-4 h-4 text-sky-200 shrink-0" />}
      <span className="leading-snug">{toast.message}</span>
    </div>
  );
};
