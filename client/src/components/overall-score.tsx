import { SeoAnalysisResult } from '@shared/schema';
import { Check, X, AlertTriangle, List } from 'lucide-react';

interface OverallScoreProps {
  result: SeoAnalysisResult;
}

export default function OverallScore({ result }: OverallScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-success/10';
    if (score >= 60) return 'bg-warning/10';
    return 'bg-error/10';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 sm:mb-0">SEO Score</h3>
        <div className="flex items-center justify-center sm:justify-end space-x-3">
          <div className={`w-16 h-16 sm:w-12 sm:h-12 rounded-full ${getScoreBg(result.score)} flex items-center justify-center`}>
            <span className={`${getScoreColor(result.score)} font-bold text-xl sm:text-lg`}>{result.score}</span>
          </div>
          <span className={`${getScoreColor(result.score)} font-medium text-lg sm:text-base`}>{getScoreLabel(result.score)}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
        <div className="text-center">
          <div className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-success mx-auto mb-3 sm:mb-2 flex items-center justify-center">
            <Check className="text-white w-5 h-5 sm:w-4 sm:h-4" />
          </div>
          <div className="text-2xl sm:text-xl font-bold text-slate-900">{result.passed}</div>
          <div className="text-sm sm:text-xs text-slate-600">Passed</div>
        </div>
        <div className="text-center">
          <div className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-warning mx-auto mb-3 sm:mb-2 flex items-center justify-center">
            <AlertTriangle className="text-white w-5 h-5 sm:w-4 sm:h-4" />
          </div>
          <div className="text-2xl sm:text-xl font-bold text-slate-900">{result.warnings}</div>
          <div className="text-sm sm:text-xs text-slate-600">Warnings</div>
        </div>
        <div className="text-center">
          <div className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-error mx-auto mb-3 sm:mb-2 flex items-center justify-center">
            <X className="text-white w-5 h-5 sm:w-4 sm:h-4" />
          </div>
          <div className="text-2xl sm:text-xl font-bold text-slate-900">{result.errors}</div>
          <div className="text-sm sm:text-xs text-slate-600">Errors</div>
        </div>
        <div className="text-center">
          <div className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-slate-100 mx-auto mb-3 sm:mb-2 flex items-center justify-center">
            <List className="text-slate-600 w-5 h-5 sm:w-4 sm:h-4" />
          </div>
          <div className="text-2xl sm:text-xl font-bold text-slate-900">{result.total}</div>
          <div className="text-sm sm:text-xs text-slate-600">Total</div>
        </div>
      </div>
    </div>
  );
}
