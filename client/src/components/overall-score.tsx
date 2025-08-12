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
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">SEO Score</h3>
        <div className="flex items-center space-x-2">
          <div className={`w-12 h-12 rounded-full ${getScoreBg(result.score)} flex items-center justify-center`}>
            <span className={`${getScoreColor(result.score)} font-bold text-lg`}>{result.score}</span>
          </div>
          <span className={`${getScoreColor(result.score)} font-medium`}>{getScoreLabel(result.score)}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="w-8 h-8 rounded-full bg-success mx-auto mb-2 flex items-center justify-center">
            <Check className="text-white w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{result.passed}</div>
          <div className="text-xs text-slate-600">Passed</div>
        </div>
        <div className="text-center">
          <div className="w-8 h-8 rounded-full bg-warning mx-auto mb-2 flex items-center justify-center">
            <AlertTriangle className="text-white w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{result.warnings}</div>
          <div className="text-xs text-slate-600">Warnings</div>
        </div>
        <div className="text-center">
          <div className="w-8 h-8 rounded-full bg-error mx-auto mb-2 flex items-center justify-center">
            <X className="text-white w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{result.errors}</div>
          <div className="text-xs text-slate-600">Errors</div>
        </div>
        <div className="text-center">
          <div className="w-8 h-8 rounded-full bg-slate-100 mx-auto mb-2 flex items-center justify-center">
            <List className="text-slate-600 w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{result.total}</div>
          <div className="text-xs text-slate-600">Total</div>
        </div>
      </div>
    </div>
  );
}
