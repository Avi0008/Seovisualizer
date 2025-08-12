import { SeoAnalysisResult } from '@shared/schema';
import { Lightbulb, AlertTriangle, Info } from 'lucide-react';

interface RecommendationsPanelProps {
  result: SeoAnalysisResult;
}

export default function RecommendationsPanel({ result }: RecommendationsPanelProps) {
  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <Lightbulb className="text-warning w-4 h-4 mt-1" />;
      case 'error':
        return <AlertTriangle className="text-error w-4 h-4 mt-1" />;
      case 'info':
        return <Info className="text-blue-600 w-4 h-4 mt-1" />;
      default:
        return <Info className="text-blue-600 w-4 h-4 mt-1" />;
    }
  };

  const getRecommendationStyle = (type: string) => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Recommendations</h3>
      
      <div className="space-y-4">
        {result.recommendations.map((recommendation, index) => (
          <div 
            key={index}
            className={`flex items-start space-x-3 p-3 rounded-lg border ${getRecommendationStyle(recommendation.type)}`}
          >
            {getRecommendationIcon(recommendation.type)}
            <div>
              <h4 className="font-medium text-slate-900 text-sm">{recommendation.title}</h4>
              <p className="text-xs text-slate-600 mt-1">{recommendation.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
