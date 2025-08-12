import { SeoAnalysisResult, MetaTag } from '@shared/schema';
import { Check, X, AlertTriangle } from 'lucide-react';

interface MetaTagsAnalysisProps {
  result: SeoAnalysisResult;
}

function MetaTagItem({ tag }: { tag: MetaTag }) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <Check className="text-white w-3 h-3" />;
      case 'warning':
        return <AlertTriangle className="text-white w-3 h-3" />;
      case 'error':
      case 'missing':
        return <X className="text-white w-3 h-3" />;
      default:
        return <X className="text-white w-3 h-3" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-success';
      case 'warning':
        return 'bg-warning';
      case 'error':
      case 'missing':
        return 'bg-error';
      default:
        return 'bg-error';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-success/10 text-success';
      case 'warning':
        return 'bg-warning/10 text-warning';
      case 'error':
      case 'missing':
        return 'bg-error/10 text-error';
      default:
        return 'bg-error/10 text-error';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'good':
        return 'Good';
      case 'warning':
        return 'Warning';
      case 'error':
        return 'Error';
      case 'missing':
        return 'Missing';
      default:
        return 'Error';
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
        <div className="flex items-center space-x-3 mb-2 sm:mb-0">
          <div className={`w-6 h-6 rounded-full ${getStatusColor(tag.status)} flex items-center justify-center`}>
            {getStatusIcon(tag.status)}
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-slate-900">{tag.name}</h4>
            <p className="text-sm text-slate-600">
              {tag.name === 'Title Tag' && 'Primary title for search results'}
              {tag.name === 'Meta Description' && 'Description shown in search results'}
              {tag.name === 'Viewport Meta Tag' && 'Mobile responsiveness configuration'}
              {tag.name === 'Meta Keywords' && 'Keywords for search engines'}
            </p>
          </div>
        </div>
        <span className={`px-2 py-1 ${getStatusBadge(tag.status)} text-xs font-medium rounded whitespace-nowrap`}>
          {getStatusText(tag.status)}
        </span>
      </div>
      
      {tag.content ? (
        <div className="bg-slate-50 rounded-lg p-4 mb-3">
          <code className="text-sm text-slate-800">{tag.content}</code>
        </div>
      ) : (
        <div className="bg-red-50 rounded-lg p-4 mb-3">
          <p className="text-sm text-red-700">This meta tag is missing. Consider adding it to improve SEO.</p>
        </div>
      )}

      {tag.length && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600">Length: <span className="font-medium">{tag.length}</span> characters</span>
          <span className={`${
            tag.status === 'good' ? 'text-success' : 
            tag.status === 'warning' ? 'text-warning' : 'text-error'
          }`}>
            {tag.status === 'good' && '✓ Optimal length'}
            {tag.status === 'warning' && `⚠ ${tag.message}`}
            {tag.status === 'error' && `✗ ${tag.message}`}
            {tag.optimalLength && ` (${tag.optimalLength})`}
          </span>
        </div>
      )}
    </div>
  );
}

export default function MetaTagsAnalysis({ result }: MetaTagsAnalysisProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200">
      <div className="p-4 sm:p-6 border-b border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900">Meta Tags Analysis</h3>
      </div>
      
      <div className="divide-y divide-slate-200">
        <MetaTagItem tag={result.title} />
        <MetaTagItem tag={result.description} />
        <MetaTagItem tag={result.viewport} />
        <MetaTagItem tag={result.keywords} />
      </div>
    </div>
  );
}
