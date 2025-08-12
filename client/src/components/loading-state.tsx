import { Loader2 } from 'lucide-react';

export default function LoadingState() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8 mb-6 sm:mb-8">
      <div className="flex items-center justify-center space-x-3">
        <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
        <span className="text-slate-600">Analyzing website...</span>
      </div>
    </div>
  );
}
