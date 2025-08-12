import { SeoAnalysisResult } from '@shared/schema';
import { Link as LinkIcon } from 'lucide-react';
import { FileDown, Code, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface SocialPreviewsProps {
  result: SeoAnalysisResult;
}

export default function SocialPreviews({ result }: SocialPreviewsProps) {
  const { toast } = useToast();

  const handleExport = (type: string) => {
    toast({
      title: "Export Feature",
      description: `${type} export functionality will be implemented soon.`,
    });
  };

  return (
    <>
      {/* Google Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Google Search Preview</h3>
        
        <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm">
              <LinkIcon className="w-4 h-4 text-slate-400" />
              <span className="text-green-700">{result.previews.google.url}</span>
              <svg className="w-3 h-3 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
            <h4 className="text-blue-600 text-lg font-normal hover:underline cursor-pointer">
              {result.previews.google.title}
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              {result.previews.google.description}
            </p>
          </div>
        </div>
        
        <div className="mt-3 text-xs text-slate-500">
          Preview may vary based on user location and search context
        </div>
      </div>

      {/* Facebook Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Facebook Preview</h3>
        
        <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
          <img 
            src={result.previews.facebook.image}
            alt="Preview" 
            className="w-full h-32 sm:h-40 object-cover"
          />
          <div className="p-4">
            <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">{result.previews.facebook.domain}</div>
            <h4 className="font-semibold text-slate-900 mb-2 line-clamp-2">
              {result.previews.facebook.title}
            </h4>
            <p className="text-slate-600 text-sm line-clamp-2">
              {result.previews.facebook.description}
            </p>
          </div>
        </div>
      </div>

      {/* Twitter Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Twitter/X Preview</h3>
        
        <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
          <img 
            src={result.previews.twitter.image}
            alt="Preview" 
            className="w-full h-32 sm:h-40 object-cover"
          />
          <div className="p-4">
            <h4 className="font-semibold text-slate-900 mb-2 line-clamp-2">
              {result.previews.twitter.title}
            </h4>
            <p className="text-slate-600 text-sm line-clamp-2 mb-2">
              {result.previews.twitter.description}
            </p>
            <div className="flex items-center text-xs text-slate-500">
              <LinkIcon className="w-3 h-3 mr-1" />
              <span>{result.previews.twitter.domain}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Export Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Export Analysis</h3>
        
        <div className="space-y-3">
          <Button 
            onClick={() => handleExport('PDF')}
            className="w-full bg-brand-blue hover:bg-blue-700"
          >
            <FileDown className="w-4 h-4 mr-2" />
            Download PDF Report
          </Button>
          
          <Button 
            variant="outline"
            onClick={() => handleExport('JSON')}
            className="w-full"
          >
            <Code className="w-4 h-4 mr-2" />
            Export as JSON
          </Button>
          
          <Button 
            variant="outline"
            onClick={() => handleExport('Share')}
            className="w-full"
          >
            <Share className="w-4 h-4 mr-2" />
            Share Results
          </Button>
        </div>
      </div>
    </>
  );
}
