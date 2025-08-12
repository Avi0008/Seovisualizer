import { z } from "zod";

export const urlAnalysisSchema = z.object({
  url: z.string()
    .min(1, "Please enter a URL")
    .transform((val) => {
      // Add https:// if no protocol is specified
      if (!val.startsWith('http://') && !val.startsWith('https://')) {
        return `https://${val}`;
      }
      return val;
    })
    .pipe(z.string().url("Please enter a valid URL")),
});

export type UrlAnalysisRequest = z.infer<typeof urlAnalysisSchema>;

export interface MetaTag {
  name: string;
  content: string;
  status: 'good' | 'warning' | 'error' | 'missing';
  message: string;
  length?: number;
  optimalLength?: string;
}

export interface SeoAnalysisResult {
  url: string;
  title: MetaTag;
  description: MetaTag;
  viewport: MetaTag;
  keywords: MetaTag;
  openGraph: {
    title: MetaTag;
    description: MetaTag;
    image: MetaTag;
    url: MetaTag;
  };
  twitter: {
    card: MetaTag;
    title: MetaTag;
    description: MetaTag;
    image: MetaTag;
  };
  score: number;
  passed: number;
  warnings: number;
  errors: number;
  total: number;
  recommendations: Recommendation[];
  previews: {
    google: {
      title: string;
      description: string;
      url: string;
    };
    facebook: {
      title: string;
      description: string;
      image: string;
      domain: string;
    };
    twitter: {
      title: string;
      description: string;
      image: string;
      domain: string;
    };
  };
}

export interface Recommendation {
  type: 'warning' | 'error' | 'info';
  title: string;
  description: string;
  icon: string;
}

export type InsertAnalysis = {
  url: string;
  result: SeoAnalysisResult;
};

export type Analysis = InsertAnalysis & {
  id: string;
  createdAt: Date;
};
