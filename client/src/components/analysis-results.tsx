
import { SeoAnalysisResult } from '@shared/schema';
import OverallScore from './overall-score';
import MetaTagsAnalysis from './meta-tags-analysis';
import SocialPreviews from './social-previews';
import RecommendationsPanel from './recommendations-panel';
import { SeoDashboard } from './seo-dashboard';
import { useState } from 'react';
import { Eye, List, BarChart3, PanelLeftOpen, PanelRightOpen } from 'lucide-react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from './ui/resizable';

interface AnalysisResultsProps {
  result: SeoAnalysisResult;
}

export default function AnalysisResults({ result }: AnalysisResultsProps) {
  const [viewMode, setViewMode] = useState<'horizontal' | 'summary' | 'detailed'>('horizontal');

  return (
    <div className="space-y-6">
      {/* View Mode Toggle */}
      <div className="flex justify-center">
        <div className="bg-white rounded-lg p-1 shadow-sm border border-slate-200">
          <button
            onClick={() => setViewMode('horizontal')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'horizontal'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PanelLeftOpen className="w-4 h-4" />
            Side by Side
          </button>
          <button
            onClick={() => setViewMode('summary')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'summary'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Summary View
          </button>
          <button
            onClick={() => setViewMode('detailed')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'detailed'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <List className="w-4 h-4" />
            Detailed View
          </button>
        </div>
      </div>

      {/* Content based on view mode */}
      {viewMode === 'horizontal' ? (
        <ResizablePanelGroup direction="horizontal" className="min-h-[600px] rounded-lg border">
          {/* Summary Panel */}
          <ResizablePanel defaultSize={50} minSize={30}>
            <div className="h-full p-4 overflow-auto">
              <div className="mb-4 pb-2 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Summary View
                </h2>
              </div>
              <SeoDashboard result={result} />
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Detailed Panel */}
          <ResizablePanel defaultSize={50} minSize={30}>
            <div className="h-full p-4 overflow-auto">
              <div className="mb-4 pb-2 border-b border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <List className="w-5 h-5" />
                  Detailed View
                </h2>
              </div>
              <div className="space-y-6">
                {/* Overall Score */}
                <OverallScore result={result} />

                {/* Meta Tags Analysis */}
                <MetaTagsAnalysis result={result} />

                {/* Open Graph Analysis */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                  <div className="p-4 sm:p-6 border-b border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-900">Open Graph Tags</h3>
                    <p className="text-sm text-slate-600">Controls how content appears when shared on social media</p>
                  </div>
                  
                  <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm font-medium text-slate-700">og:title</span>
                        <span className={`px-2 py-1 text-xs rounded ${
                          result.openGraph.title.status === 'good' 
                            ? 'bg-success/10 text-success' 
                            : 'bg-error/10 text-error'
                        }`}>
                          {result.openGraph.title.status === 'good' ? '✓' : '✗'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm font-medium text-slate-700">og:description</span>
                        <span className={`px-2 py-1 text-xs rounded ${
                          result.openGraph.description.status === 'good' 
                            ? 'bg-success/10 text-success' 
                            : 'bg-error/10 text-error'
                        }`}>
                          {result.openGraph.description.status === 'good' ? '✓' : '✗'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm font-medium text-slate-700">og:image</span>
                        <span className={`px-2 py-1 text-xs rounded ${
                          result.openGraph.image.status === 'good' 
                            ? 'bg-success/10 text-success' 
                            : 'bg-error/10 text-error'
                        }`}>
                          {result.openGraph.image.status === 'good' ? '✓' : '✗'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm font-medium text-slate-700">og:url</span>
                        <span className={`px-2 py-1 text-xs rounded ${
                          result.openGraph.url.status === 'good' 
                            ? 'bg-success/10 text-success' 
                            : 'bg-error/10 text-error'
                        }`}>
                          {result.openGraph.url.status === 'good' ? '✓' : '✗'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Twitter Card Analysis */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                  <div className="p-4 sm:p-6 border-b border-slate-200">
                    <h3 className="text-lg font-semibold text-slate-900">Twitter Card Tags</h3>
                    <p className="text-sm text-slate-600">Optimizes appearance on Twitter/X platform</p>
                  </div>
                  
                  <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm font-medium text-slate-700">twitter:card</span>
                        <span className={`px-2 py-1 text-xs rounded ${
                          result.twitter.card.status === 'good' 
                            ? 'bg-success/10 text-success' 
                            : 'bg-error/10 text-error'
                        }`}>
                          {result.twitter.card.status === 'good' ? '✓' : '✗'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm font-medium text-slate-700">twitter:title</span>
                        <span className={`px-2 py-1 text-xs rounded ${
                          result.twitter.title.status === 'good' 
                            ? 'bg-success/10 text-success' 
                            : result.twitter.title.status === 'warning'
                            ? 'bg-warning/10 text-warning'
                            : 'bg-error/10 text-error'
                        }`}>
                          {result.twitter.title.status === 'good' ? '✓' : result.twitter.title.status === 'warning' ? '~' : '✗'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm font-medium text-slate-700">twitter:description</span>
                        <span className={`px-2 py-1 text-xs rounded ${
                          result.twitter.description.status === 'good' 
                            ? 'bg-success/10 text-success' 
                            : 'bg-error/10 text-error'
                        }`}>
                          {result.twitter.description.status === 'good' ? '✓' : '✗'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm font-medium text-slate-700">twitter:image</span>
                        <span className={`px-2 py-1 text-xs rounded ${
                          result.twitter.image.status === 'good' 
                            ? 'bg-success/10 text-success' 
                            : 'bg-error/10 text-error'
                        }`}>
                          {result.twitter.image.status === 'good' ? '✓' : '✗'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Previews and Recommendations */}
                <div className="space-y-6">
                  <SocialPreviews result={result} />
                  <RecommendationsPanel result={result} />
                </div>
              </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      ) : viewMode === 'summary' ? (
        <SeoDashboard result={result} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Column: Analysis Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overall Score */}
            <OverallScore result={result} />

            {/* Meta Tags Analysis */}
            <MetaTagsAnalysis result={result} />

            {/* Open Graph Analysis */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-4 sm:p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">Open Graph Tags</h3>
                <p className="text-sm text-slate-600">Controls how content appears when shared on social media</p>
              </div>
              
              <div className="p-4 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-700">og:title</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      result.openGraph.title.status === 'good' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-error/10 text-error'
                    }`}>
                      {result.openGraph.title.status === 'good' ? '✓' : '✗'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-700">og:description</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      result.openGraph.description.status === 'good' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-error/10 text-error'
                    }`}>
                      {result.openGraph.description.status === 'good' ? '✓' : '✗'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-700">og:image</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      result.openGraph.image.status === 'good' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-error/10 text-error'
                    }`}>
                      {result.openGraph.image.status === 'good' ? '✓' : '✗'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-700">og:url</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      result.openGraph.url.status === 'good' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-error/10 text-error'
                    }`}>
                      {result.openGraph.url.status === 'good' ? '✓' : '✗'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Twitter Card Analysis */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-4 sm:p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">Twitter Card Tags</h3>
                <p className="text-sm text-slate-600">Optimizes appearance on Twitter/X platform</p>
              </div>
              
              <div className="p-4 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-700">twitter:card</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      result.twitter.card.status === 'good' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-error/10 text-error'
                    }`}>
                      {result.twitter.card.status === 'good' ? '✓' : '✗'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-700">twitter:title</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      result.twitter.title.status === 'good' 
                        ? 'bg-success/10 text-success' 
                        : result.twitter.title.status === 'warning'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-error/10 text-error'
                    }`}>
                      {result.twitter.title.status === 'good' ? '✓' : result.twitter.title.status === 'warning' ? '~' : '✗'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-700">twitter:description</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      result.twitter.description.status === 'good' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-error/10 text-error'
                    }`}>
                      {result.twitter.description.status === 'good' ? '✓' : '✗'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-700">twitter:image</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      result.twitter.image.status === 'good' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-error/10 text-error'
                    }`}>
                      {result.twitter.image.status === 'good' ? '✓' : '✗'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Previews */}
          <div className="space-y-6">
            <SocialPreviews result={result} />
            <RecommendationsPanel result={result} />
          </div>
        </div>
      )}
    </div>
  );
}
