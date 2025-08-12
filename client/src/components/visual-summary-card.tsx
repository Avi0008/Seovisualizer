import { CheckCircle, AlertCircle, XCircle, TrendingUp, Target } from 'lucide-react';

interface VisualSummaryCardProps {
  title: string;
  description: string;
  current: number;
  total: number;
  status: 'excellent' | 'good' | 'needs-work';
  icon: React.ReactNode;
  tips?: string[];
}

export function VisualSummaryCard({ 
  title, 
  description, 
  current, 
  total, 
  status, 
  icon,
  tips = []
}: VisualSummaryCardProps) {
  const percentage = Math.round((current / total) * 100);
  
  const getStatusConfig = () => {
    switch (status) {
      case 'excellent':
        return {
          color: 'text-green-600',
          bg: 'bg-green-50',
          border: 'border-green-200',
          progressBg: 'bg-green-500',
          icon: <CheckCircle className="w-5 h-5 text-green-600" />,
          label: 'Excellent'
        };
      case 'good':
        return {
          color: 'text-yellow-600',
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          progressBg: 'bg-yellow-500',
          icon: <AlertCircle className="w-5 h-5 text-yellow-600" />,
          label: 'Good'
        };
      default:
        return {
          color: 'text-red-600',
          bg: 'bg-red-50',
          border: 'border-red-200',
          progressBg: 'bg-red-500',
          icon: <XCircle className="w-5 h-5 text-red-600" />,
          label: 'Needs Work'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className={`rounded-xl p-6 ${config.bg} ${config.border} border transition-all hover:shadow-sm`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            {icon}
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-600">{description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {config.icon}
          <span className={`text-sm font-medium ${config.color}`}>
            {config.label}
          </span>
        </div>
      </div>

      {/* Progress and Score */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold text-slate-900">
            {current}/{total}
          </span>
          <span className={`text-lg font-semibold ${config.color}`}>
            {percentage}%
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-white rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full ${config.progressBg} transition-all duration-500 ease-out`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Tips (if any) */}
      {tips.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700">Quick Tips</span>
          </div>
          <ul className="text-sm text-slate-600 space-y-1">
            {tips.slice(0, 2).map((tip, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-slate-400 mt-1">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}