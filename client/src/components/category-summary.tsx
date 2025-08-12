import { CheckCircle, AlertCircle, XCircle, Info } from 'lucide-react';
import { MetaTag } from '../../../shared/schema';

interface CategorySummaryProps {
  title: string;
  description: string;
  tags: MetaTag[];
  icon?: React.ReactNode;
}

export function CategorySummary({ title, description, tags, icon }: CategorySummaryProps) {
  const goodCount = tags.filter(tag => tag.status === 'good').length;
  const warningCount = tags.filter(tag => tag.status === 'warning').length;
  const errorCount = tags.filter(tag => tag.status === 'error').length;
  const missingCount = tags.filter(tag => tag.status === 'missing').length;
  
  const totalCount = tags.length;
  const score = Math.round((goodCount / totalCount) * 100);
  
  const getStatusColor = () => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  const getStatusIcon = () => {
    if (score >= 80) return <CheckCircle className="w-6 h-6 text-green-600" />;
    if (score >= 60) return <AlertCircle className="w-6 h-6 text-yellow-600" />;
    return <XCircle className="w-6 h-6 text-red-600" />;
  };
  
  const getStatusText = () => {
    if (score >= 80) return 'Great';
    if (score >= 60) return 'Good';
    return 'Needs Work';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {icon && <div className="text-slate-600">{icon}</div>}
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-600 mt-1">{description}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-2 mb-2">
            {getStatusIcon()}
            <span className={`text-lg font-bold ${getStatusColor()}`}>
              {score}%
            </span>
          </div>
          <div className={`text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-sm">
        {goodCount > 0 && (
          <div className="flex items-center gap-1 text-green-600">
            <CheckCircle className="w-4 h-4" />
            <span>{goodCount} good</span>
          </div>
        )}
        {warningCount > 0 && (
          <div className="flex items-center gap-1 text-yellow-600">
            <AlertCircle className="w-4 h-4" />
            <span>{warningCount} warnings</span>
          </div>
        )}
        {(errorCount > 0 || missingCount > 0) && (
          <div className="flex items-center gap-1 text-red-600">
            <XCircle className="w-4 h-4" />
            <span>{errorCount + missingCount} issues</span>
          </div>
        )}
      </div>
    </div>
  );
}