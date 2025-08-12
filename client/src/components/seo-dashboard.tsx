import { SeoAnalysisResult } from '../../../shared/schema';
import { CategorySummary } from './category-summary';
import { VisualSummaryCard } from './visual-summary-card';
import { FileText, Share2, Search, Globe, Target, TrendingUp, CheckCircle } from 'lucide-react';

interface SeoDashboardProps {
  result: SeoAnalysisResult;
}

export function SeoDashboard({ result }: SeoDashboardProps) {
  // Group meta tags by category
  const basicSeoTags = [result.title, result.description, result.viewport];
  const openGraphTags = Object.values(result.openGraph);
  const twitterTags = Object.values(result.twitter);
  
  // Calculate category scores for quick overview
  const getOverallScore = () => {
    const allTags = [...basicSeoTags, ...openGraphTags, ...twitterTags, result.keywords];
    const goodTags = allTags.filter(tag => tag.status === 'good').length;
    return Math.round((goodTags / allTags.length) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Overall Score - Prominent Display */}
      <div className="text-center mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Overall SEO Score</h2>
          <div className="flex items-center justify-center gap-4">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center ${
              getOverallScore() >= 80 ? 'bg-green-100' : 
              getOverallScore() >= 60 ? 'bg-yellow-100' : 'bg-red-100'
            }`}>
              <span className={`text-3xl font-bold ${
                getOverallScore() >= 80 ? 'text-green-600' : 
                getOverallScore() >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {getOverallScore()}
              </span>
            </div>
            <div className="text-left">
              <div className={`text-xl font-semibold ${
                getOverallScore() >= 80 ? 'text-green-600' : 
                getOverallScore() >= 60 ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {getOverallScore() >= 80 ? 'Excellent' : 
                 getOverallScore() >= 60 ? 'Good' : 'Needs Improvement'}
              </div>
              <p className="text-slate-600">
                {getOverallScore() >= 80 ? 'Great SEO optimization!' : 
                 getOverallScore() >= 60 ? 'Good foundation, some improvements possible' : 
                 'Several areas need attention'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <VisualSummaryCard
          title="Basic SEO"
          description="Essential search engine optimization"
          current={basicSeoTags.filter(tag => tag.status === 'good').length}
          total={basicSeoTags.length}
          status={basicSeoTags.filter(tag => tag.status === 'good').length >= 2 ? 'excellent' : 
                  basicSeoTags.filter(tag => tag.status === 'good').length >= 1 ? 'good' : 'needs-work'}
          icon={<Search className="w-5 h-5 text-blue-600" />}
          tips={[
            "Title should be 50-60 characters",
            "Meta description should be 150-160 characters",
            "Always include viewport meta tag"
          ]}
        />
        
        <VisualSummaryCard
          title="Social Media"
          description="Facebook & social sharing optimization"
          current={openGraphTags.filter(tag => tag.status === 'good').length}
          total={openGraphTags.length}
          status={openGraphTags.filter(tag => tag.status === 'good').length >= 3 ? 'excellent' : 
                  openGraphTags.filter(tag => tag.status === 'good').length >= 2 ? 'good' : 'needs-work'}
          icon={<Share2 className="w-5 h-5 text-green-600" />}
          tips={[
            "Use compelling og:title and og:description",
            "Include high-quality og:image (1200x630px)",
            "Set proper og:url for canonical links"
          ]}
        />
        
        <VisualSummaryCard
          title="Twitter Cards"
          description="Twitter/X sharing optimization"
          current={twitterTags.filter(tag => tag.status === 'good').length}
          total={twitterTags.length}
          status={twitterTags.filter(tag => tag.status === 'good').length >= 3 ? 'excellent' : 
                  twitterTags.filter(tag => tag.status === 'good').length >= 2 ? 'good' : 'needs-work'}
          icon={<Globe className="w-5 h-5 text-purple-600" />}
          tips={[
            "Use 'summary_large_image' for better engagement",
            "Twitter image should be 1200x675px",
            "Keep Twitter descriptions under 200 characters"
          ]}
        />
      </div>

      {/* Action Items Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-600" />
          Priority Actions
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Most Important Issues */}
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-red-500" />
              Fix First
            </h4>
            <div className="space-y-2">
              {[...basicSeoTags, ...openGraphTags, ...twitterTags, result.keywords]
                .filter(tag => tag.status === 'error' || tag.status === 'missing')
                .slice(0, 3)
                .map((tag, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-slate-700">{tag.name}</span>
                  </div>
                ))}
              {[...basicSeoTags, ...openGraphTags, ...twitterTags, result.keywords]
                .filter(tag => tag.status === 'error' || tag.status === 'missing').length === 0 && (
                <div className="text-sm text-green-600 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  No critical issues found!
                </div>
              )}
            </div>
          </div>
          
          {/* Optimization Opportunities */}
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-yellow-500" />
              Optimize Next
            </h4>
            <div className="space-y-2">
              {[...basicSeoTags, ...openGraphTags, ...twitterTags, result.keywords]
                .filter(tag => tag.status === 'warning')
                .slice(0, 3)
                .map((tag, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-slate-700">{tag.name}</span>
                  </div>
                ))}
              {[...basicSeoTags, ...openGraphTags, ...twitterTags, result.keywords]
                .filter(tag => tag.status === 'warning').length === 0 && (
                <div className="text-sm text-green-600 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  All optimizations complete!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}