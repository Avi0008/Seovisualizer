
import { SeoAnalysisResult } from '@shared/schema';
import { Link as LinkIcon } from 'lucide-react';
import { FileDown, Code, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface SocialPreviewsProps {
  result: SeoAnalysisResult;
}

export default function SocialPreviews({ result }: SocialPreviewsProps) {
  const { toast } = useToast();

  const generatePDFReport = async () => {
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      let yPosition = 20;
      
      // Title
      pdf.setFontSize(20);
      pdf.setFont('helvetica', 'bold');
      pdf.text('SEO Analysis Report', pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 15;
      
      // URL
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Website: ${result.url}`, 20, yPosition);
      yPosition += 10;
      
      // Overall Score
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`Overall SEO Score: ${result.score}/100`, 20, yPosition);
      yPosition += 15;
      
      // Summary
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Summary:', 20, yPosition);
      yPosition += 8;
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`✓ Passed: ${result.passed} checks`, 20, yPosition);
      yPosition += 6;
      pdf.text(`⚠ Warnings: ${result.warnings} items`, 20, yPosition);
      yPosition += 6;
      pdf.text(`✗ Errors: ${result.errors} issues`, 20, yPosition);
      yPosition += 15;
      
      // Meta Tags Section
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Meta Tags Analysis:', 20, yPosition);
      yPosition += 10;
      
      const metaTags = [
        { name: 'Title', tag: result.title },
        { name: 'Description', tag: result.description },
        { name: 'Viewport', tag: result.viewport },
        { name: 'Keywords', tag: result.keywords }
      ];
      
      metaTags.forEach(({ name, tag }) => {
        if (yPosition > pageHeight - 30) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${name}:`, 20, yPosition);
        
        const statusColor = tag.status === 'good' ? [0, 128, 0] : 
                           tag.status === 'warning' ? [255, 165, 0] : [255, 0, 0];
        pdf.setTextColor(...statusColor);
        pdf.text(`[${tag.status.toUpperCase()}]`, 60, yPosition);
        pdf.setTextColor(0, 0, 0);
        
        yPosition += 6;
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        const content = tag.content || 'Not found';
        const lines = pdf.splitTextToSize(content, pageWidth - 40);
        pdf.text(lines, 25, yPosition);
        yPosition += lines.length * 4 + 5;
      });
      
      // Open Graph Section
      if (yPosition > pageHeight - 50) {
        pdf.addPage();
        yPosition = 20;
      }
      
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Open Graph Tags:', 20, yPosition);
      yPosition += 10;
      
      Object.entries(result.openGraph).forEach(([key, tag]) => {
        if (yPosition > pageHeight - 20) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`og:${key}:`, 20, yPosition);
        
        const statusColor = tag.status === 'good' ? [0, 128, 0] : [255, 0, 0];
        pdf.setTextColor(...statusColor);
        pdf.text(`[${tag.status.toUpperCase()}]`, 60, yPosition);
        pdf.setTextColor(0, 0, 0);
        
        yPosition += 5;
        pdf.setFontSize(9);
        pdf.setFont('helvetica', 'normal');
        const content = tag.content || 'Not found';
        const lines = pdf.splitTextToSize(content, pageWidth - 40);
        pdf.text(lines, 25, yPosition);
        yPosition += lines.length * 3 + 5;
      });
      
      // Recommendations
      if (result.recommendations && result.recommendations.length > 0) {
        if (yPosition > pageHeight - 50) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Recommendations:', 20, yPosition);
        yPosition += 10;
        
        result.recommendations.forEach((rec, index) => {
          if (yPosition > pageHeight - 25) {
            pdf.addPage();
            yPosition = 20;
          }
          
          pdf.setFontSize(11);
          pdf.setFont('helvetica', 'bold');
          pdf.text(`${index + 1}. ${rec.title}`, 20, yPosition);
          yPosition += 6;
          
          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'normal');
          const lines = pdf.splitTextToSize(rec.description, pageWidth - 40);
          pdf.text(lines, 25, yPosition);
          yPosition += lines.length * 4 + 8;
        });
      }
      
      // Save the PDF
      const fileName = `seo-analysis-${new URL(result.url).hostname}-${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      
      toast({
        title: "PDF Downloaded",
        description: "Your SEO analysis report has been downloaded successfully.",
      });
      
    } catch (error) {
      console.error('PDF generation error:', error);
      toast({
        title: "Export Failed",
        description: "There was an error generating the PDF report.",
        variant: "destructive",
      });
    }
  };

  const exportAsJSON = () => {
    try {
      // Create a high-level summary view
      const summaryData = {
        url: result.url,
        analysisDate: new Date().toISOString(),
        overallScore: result.score,
        summary: {
          passed: result.passed,
          warnings: result.warnings,
          errors: result.errors,
          total: result.total
        },
        basicSEO: {
          title: {
            status: result.title.status,
            length: result.title.length,
            content: result.title.content
          },
          description: {
            status: result.description.status,
            length: result.description.length,
            content: result.description.content
          },
          viewport: {
            status: result.viewport.status,
            present: result.viewport.status === 'good'
          }
        },
        socialMedia: {
          openGraph: {
            title: result.openGraph.title.status,
            description: result.openGraph.description.status,
            image: result.openGraph.image.status,
            url: result.openGraph.url.status
          },
          twitter: {
            card: result.twitter.card.status,
            title: result.twitter.title.status,
            description: result.twitter.description.status,
            image: result.twitter.image.status
          }
        },
        recommendations: result.recommendations?.map(rec => ({
          type: rec.type,
          title: rec.title,
          description: rec.description
        })) || [],
        grade: result.score >= 80 ? 'Excellent' : 
               result.score >= 60 ? 'Good' : 
               result.score >= 40 ? 'Fair' : 'Poor'
      };
      
      const jsonString = JSON.stringify(summaryData, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `seo-summary-${new URL(result.url).hostname}-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast({
        title: "JSON Exported",
        description: "Your SEO summary has been exported as JSON.",
      });
      
    } catch (error) {
      console.error('JSON export error:', error);
      toast({
        title: "Export Failed",
        description: "There was an error exporting the JSON data.",
        variant: "destructive",
      });
    }
  };

  const shareResults = async () => {
    try {
      // Create shareable summary data
      const shareData = {
        url: result.url,
        score: result.score,
        grade: result.score >= 80 ? 'Excellent' : 
               result.score >= 60 ? 'Good' : 
               result.score >= 40 ? 'Fair' : 'Poor',
        summary: {
          passed: result.passed,
          warnings: result.warnings,
          errors: result.errors
        },
        topIssues: result.recommendations?.slice(0, 3).map(rec => rec.title) || []
      };
      
      const shareText = `SEO Analysis Results for ${result.url}
Score: ${shareData.score}/100 (${shareData.grade})
✓ ${shareData.summary.passed} passed | ⚠ ${shareData.summary.warnings} warnings | ✗ ${shareData.summary.errors} errors

Analyzed with SEO Analyzer`;
      
      // Try to use Web Share API if available
      if (navigator.share) {
        await navigator.share({
          title: `SEO Analysis - ${new URL(result.url).hostname}`,
          text: shareText,
          url: window.location.href
        });
        
        toast({
          title: "Shared Successfully",
          description: "SEO analysis has been shared.",
        });
      } else {
        // Fallback: Copy to clipboard
        await navigator.clipboard.writeText(shareText);
        
        toast({
          title: "Copied to Clipboard",
          description: "SEO analysis summary has been copied to your clipboard.",
        });
      }
      
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Share error:', error);
        toast({
          title: "Share Failed",
          description: "There was an error sharing the results.",
          variant: "destructive",
        });
      }
    }
  };

  const handleExport = (type: string) => {
    switch (type) {
      case 'PDF':
        generatePDFReport();
        break;
      case 'JSON':
        exportAsJSON();
        break;
      case 'Share':
        shareResults();
        break;
      default:
        toast({
          title: "Export Feature",
          description: `${type} export functionality is not implemented.`,
          variant: "destructive",
        });
    }
  };

  return (
    <>
      {/* Social Media Previews */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="p-4 sm:p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Social Media Previews</h3>
          <p className="text-sm text-slate-600">How your content will appear when shared</p>
        </div>
        
        <div className="p-4 sm:p-6 space-y-6">
          {/* Google Search Preview */}
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              Google Search Results
            </h4>
            <div className="border rounded-lg p-4 bg-slate-50">
              <div className="space-y-1">
                <div className="text-blue-600 text-lg hover:underline cursor-pointer">
                  {result.previews.google.title}
                </div>
                <div className="text-green-700 text-sm">
                  {result.previews.google.url}
                </div>
                <div className="text-slate-600 text-sm">
                  {result.previews.google.description}
                </div>
              </div>
            </div>
          </div>

          {/* Facebook Preview */}
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-600"></div>
              Facebook Share
            </h4>
            <div className="border rounded-lg overflow-hidden bg-white max-w-lg">
              <img 
                src={result.previews.facebook.image} 
                alt="Preview" 
                className="w-full h-48 object-cover bg-slate-200"
                onError={(e) => {
                  e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjMxNSIgdmlld0JveD0iMCAwIDYwMCAzMTUiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iMzE1IiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjI2NSIgeT0iMTI3LjUiIHdpZHRoPSI3MCIgaGVpZ2h0PSI2MCIgcng9IjQiIGZpbGw9IiNEMUQ1REIiLz4KPC9zdmc+';
                }}
              />
              <div className="p-3">
                <div className="text-xs text-slate-500 uppercase mb-1">
                  {result.previews.facebook.domain}
                </div>
                <div className="font-semibold text-slate-900 text-sm mb-1">
                  {result.previews.facebook.title}
                </div>
                <div className="text-slate-600 text-sm">
                  {result.previews.facebook.description}
                </div>
              </div>
            </div>
          </div>

          {/* Twitter Preview */}
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-black"></div>
              Twitter/X Card
            </h4>
            <div className="border rounded-xl overflow-hidden bg-white max-w-lg">
              <img 
                src={result.previews.twitter.image} 
                alt="Preview" 
                className="w-full h-48 object-cover bg-slate-200"
                onError={(e) => {
                  e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjMxNSIgdmlld0JveD0iMCAwIDYwMCAzMTUiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iMzE1IiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjI2NSIgeT0iMTI3LjUiIHdpZHRoPSI3MCIgaGVpZ2h0PSI2MCIgcng9IjQiIGZpbGw9IiNEMUQ1REIiLz4KPC9zdmc+';
                }}
              />
              <div className="p-3">
                <div className="font-semibold text-slate-900 text-sm mb-1">
                  {result.previews.twitter.title}
                </div>
                <div className="text-slate-600 text-sm mb-2">
                  {result.previews.twitter.description}
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-xs">
                  <LinkIcon className="w-3 h-3" />
                  {result.previews.twitter.domain}
                </div>
              </div>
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
