import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { urlAnalysisSchema, type UrlAnalysisRequest, type SeoAnalysisResult } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';

interface UrlAnalysisFormProps {
  onAnalysisStart: () => void;
  onAnalysisComplete: (result: SeoAnalysisResult) => void;
  onAnalysisError: () => void;
}

export default function UrlAnalysisForm({ onAnalysisStart, onAnalysisComplete, onAnalysisError }: UrlAnalysisFormProps) {
  const { toast } = useToast();
  
  const form = useForm<UrlAnalysisRequest>({
    resolver: zodResolver(urlAnalysisSchema),
    defaultValues: {
      url: '',
    },
  });

  const analysisMutation = useMutation({
    mutationFn: async (data: UrlAnalysisRequest) => {
      const response = await apiRequest('POST', '/api/analyze', data);
      return response.json() as Promise<SeoAnalysisResult>;
    },
    onMutate: () => {
      onAnalysisStart();
    },
    onSuccess: (result) => {
      onAnalysisComplete(result);
      toast({
        title: "Analysis Complete",
        description: `Website analyzed successfully with SEO score: ${result.score}`,
      });
    },
    onError: (error: any) => {
      onAnalysisError();
      toast({
        title: "Analysis Failed", 
        description: error.message || "Failed to analyze website. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: UrlAnalysisRequest) => {
    analysisMutation.mutate(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium">Website URL</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="example.com or https://example.com"
                      {...field}
                      className="px-4 py-3 text-base"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="flex items-end">
            <Button 
              type="submit" 
              disabled={analysisMutation.isPending}
              className="w-full sm:w-auto px-6 py-3 h-12 bg-brand-blue hover:bg-blue-700 focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 text-white font-medium"
            >
              <Search className="w-4 h-4 mr-2" />
              {analysisMutation.isPending ? 'Analyzing...' : 'Analyze'}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
