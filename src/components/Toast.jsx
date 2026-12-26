import { CheckCircle2, Info, X } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Toast() {
  const { toast, setToast } = useStore();

  if (!toast) return null;

  return (
    <div
      className="animate-toast-in fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-3 border border-[#E6D2CC] bg-[#381E27] px-4 py-3 text-[13px] text-[#FFF9F8] shadow-xl"
      role="status"
      aria-live="polite"
    >
      {toast.type === 'info' ? (
        <Info className="h-4 w-4 shrink-0 text-[#E6BFC6]" />
      ) : (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6BFC6]" />
      )}
      <span className="leading-snug">{toast.message}</span>
      <button
        type="button"
        onClick={() => setToast(null)}
        aria-label="Dismiss notification"
        className="ml-1 p-0.5 text-[#D5B5BE] transition-colors hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
