import { useState } from 'react';
import { Search, Globe, Clock, Download, Menu, X } from 'lucide-react';
import UrlAnalysisForm from '@/components/url-analysis-form';
import LoadingState from '@/components/loading-state';
import AnalysisResults from '@/components/analysis-results';
import { SeoAnalysisResult } from '@shared/schema';

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<SeoAnalysisResult | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAnalysisStart = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
  };

  const handleAnalysisComplete = (result: SeoAnalysisResult) => {
    setIsAnalyzing(false);
    setAnalysisResult(result);
  };

  const handleAnalysisError = () => {
    setIsAnalyzing(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen font-inter">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                <Search className="text-white w-4 h-4" />
              </div>
              <h1 className="text-xl font-semibold text-slate-900">SEO Analyzer</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">Features</a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">Documentation</a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">API</a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-slate-200">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#" className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-md">Features</a>
                <a href="#" className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-md">Documentation</a>
                <a href="#" className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-md">API</a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        
        {/* URL Analysis Form */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-2">Analyze Website SEO</h2>
            <p className="text-sm sm:text-base text-slate-600">Enter any website URL to get comprehensive SEO meta tag analysis and social media previews.</p>
          </div>
          
          <UrlAnalysisForm 
            onAnalysisStart={handleAnalysisStart}
            onAnalysisComplete={handleAnalysisComplete}
            onAnalysisError={handleAnalysisError}
          />
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0 text-sm text-slate-500 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 text-success flex items-center justify-center">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M10 1L5.5 6.5h1.8c.4 0 .7.6.7 1s-.3 1-.7 1H5.5L10 19l4.5-10.5h-1.8c-.4 0-.7-.6-.7-1s.3-1 .7-1h1.8L10 1z" clipRule="evenodd" />
                </svg>
              </div>
              <span>HTTPS supported</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Real-time analysis</span>
            </div>
            <div className="flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export reports</span>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isAnalyzing && <LoadingState />}

        {/* Analysis Results */}
        {analysisResult && <AnalysisResults result={analysisResult} />}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 sm:mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="sm:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                  <Search className="text-white w-4 h-4" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">SEO Analyzer</h3>
              </div>
              <p className="text-slate-600 mb-4 text-sm sm:text-base">Comprehensive SEO analysis tool for optimizing your website's search engine performance and social media presence.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Features</h4>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li><a href="#" className="hover:text-slate-900 transition-colors">Meta Tag Analysis</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Social Previews</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">SEO Recommendations</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Export Reports</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Support</h4>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li><a href="#" className="hover:text-slate-900 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-slate-900 transition-colors">Status Page</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-200 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-slate-600">
            <p className="text-sm">&copy; 2024 SEO Analyzer. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
