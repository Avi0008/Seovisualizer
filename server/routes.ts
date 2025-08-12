import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { urlAnalysisSchema, type SeoAnalysisResult, type MetaTag, type Recommendation } from "@shared/schema";
import { z } from "zod";
import * as cheerio from "cheerio";
import axios from "axios";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/analyze", async (req, res) => {
    try {
      const { url } = urlAnalysisSchema.parse(req.body);
      
      // Check if analysis already exists
      const existing = await storage.getAnalysisByUrl(url);
      if (existing) {
        return res.json(existing.result);
      }

      // Fetch the website HTML
      const response = await axios.get(url, {
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; SEO-Analyzer/1.0)',
        },
      });

      const html = response.data;
      const $ = cheerio.load(html);

      // Extract meta tags
      const title = extractTitle($);
      const description = extractDescription($);
      const viewport = extractViewport($);
      const keywords = extractKeywords($);
      
      // Extract Open Graph tags
      const openGraph = extractOpenGraph($);
      
      // Extract Twitter Card tags
      const twitter = extractTwitter($);

      // Calculate scores
      const allTags = [title, description, viewport, keywords, 
                     openGraph.title, openGraph.description, openGraph.image, openGraph.url,
                     twitter.card, twitter.title, twitter.description, twitter.image];
      
      const passed = allTags.filter(tag => tag.status === 'good').length;
      const warnings = allTags.filter(tag => tag.status === 'warning').length;
      const errors = allTags.filter(tag => tag.status === 'error' || tag.status === 'missing').length;
      const total = allTags.length;
      
      const score = Math.round((passed + warnings * 0.5) / total * 100);

      // Generate recommendations
      const recommendations = generateRecommendations(allTags);

      // Generate previews
      const previews = generatePreviews(title, description, openGraph, url);

      const result: SeoAnalysisResult = {
        url,
        title,
        description,
        viewport,
        keywords,
        openGraph,
        twitter,
        score,
        passed,
        warnings,
        errors,
        total,
        recommendations,
        previews,
      };

      // Save analysis
      await storage.createAnalysis({ url, result });

      res.json(result);
    } catch (error) {
      console.error('Analysis error:', error);
      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND') {
          return res.status(400).json({ message: 'Unable to reach the website. Please check the URL and try again.' });
        }
        if (error.response?.status === 404) {
          return res.status(400).json({ message: 'Website not found (404). Please check the URL.' });
        }
        if (error.code === 'ECONNABORTED') {
          return res.status(400).json({ message: 'Request timeout. The website took too long to respond.' });
        }
      }
      res.status(500).json({ message: 'An error occurred while analyzing the website.' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function extractTitle($: cheerio.CheerioAPI): MetaTag {
  const title = $('title').text().trim();
  
  if (!title) {
    return {
      name: 'Title Tag',
      content: '',
      status: 'missing',
      message: 'Title tag is missing',
    };
  }

  const length = title.length;
  let status: 'good' | 'warning' | 'error' = 'good';
  let message = 'Optimal length';

  if (length < 30) {
    status = 'warning';
    message = 'Too short (recommended: 30-60 chars)';
  } else if (length > 60) {
    status = 'warning';
    message = 'Too long (recommended: 30-60 chars)';
  }

  return {
    name: 'Title Tag',
    content: title,
    status,
    message,
    length,
    optimalLength: '30-60 chars',
  };
}

function extractDescription($: cheerio.CheerioAPI): MetaTag {
  const description = $('meta[name="description"]').attr('content')?.trim() || '';
  
  if (!description) {
    return {
      name: 'Meta Description',
      content: '',
      status: 'missing',
      message: 'Meta description is missing',
    };
  }

  const length = description.length;
  let status: 'good' | 'warning' | 'error' = 'good';
  let message = 'Optimal length';

  if (length < 120) {
    status = 'warning';
    message = 'Too short (recommended: 120-160 chars)';
  } else if (length > 160) {
    status = 'warning';
    message = 'Too long (recommended: 120-160 chars)';
  }

  return {
    name: 'Meta Description',
    content: description,
    status,
    message,
    length,
    optimalLength: '120-160 chars',
  };
}

function extractViewport($: cheerio.CheerioAPI): MetaTag {
  const viewport = $('meta[name="viewport"]').attr('content')?.trim() || '';
  
  if (!viewport) {
    return {
      name: 'Viewport Meta Tag',
      content: '',
      status: 'missing',
      message: 'Viewport meta tag is missing',
    };
  }

  return {
    name: 'Viewport Meta Tag',
    content: viewport,
    status: 'good',
    message: 'Present',
  };
}

function extractKeywords($: cheerio.CheerioAPI): MetaTag {
  const keywords = $('meta[name="keywords"]').attr('content')?.trim() || '';
  
  if (!keywords) {
    return {
      name: 'Meta Keywords',
      content: '',
      status: 'missing',
      message: 'Meta keywords tag is missing',
    };
  }

  return {
    name: 'Meta Keywords',
    content: keywords,
    status: 'good',
    message: 'Present',
  };
}

function extractOpenGraph($: cheerio.CheerioAPI) {
  const ogTitle = $('meta[property="og:title"]').attr('content')?.trim() || '';
  const ogDescription = $('meta[property="og:description"]').attr('content')?.trim() || '';
  const ogImage = $('meta[property="og:image"]').attr('content')?.trim() || '';
  const ogUrl = $('meta[property="og:url"]').attr('content')?.trim() || '';

  return {
    title: {
      name: 'og:title',
      content: ogTitle,
      status: ogTitle ? 'good' : 'missing',
      message: ogTitle ? 'Present' : 'Missing',
    } as MetaTag,
    description: {
      name: 'og:description',
      content: ogDescription,
      status: ogDescription ? 'good' : 'missing',
      message: ogDescription ? 'Present' : 'Missing',
    } as MetaTag,
    image: {
      name: 'og:image',
      content: ogImage,
      status: ogImage ? 'good' : 'missing',
      message: ogImage ? 'Present' : 'Missing',
    } as MetaTag,
    url: {
      name: 'og:url',
      content: ogUrl,
      status: ogUrl ? 'good' : 'missing',
      message: ogUrl ? 'Present' : 'Missing',
    } as MetaTag,
  };
}

function extractTwitter($: cheerio.CheerioAPI) {
  const twitterCard = $('meta[name="twitter:card"]').attr('content')?.trim() || '';
  const twitterTitle = $('meta[name="twitter:title"]').attr('content')?.trim() || '';
  const twitterDescription = $('meta[name="twitter:description"]').attr('content')?.trim() || '';
  const twitterImage = $('meta[name="twitter:image"]').attr('content')?.trim() || '';

  return {
    card: {
      name: 'twitter:card',
      content: twitterCard,
      status: twitterCard ? 'good' : 'missing',
      message: twitterCard ? 'Present' : 'Missing',
    } as MetaTag,
    title: {
      name: 'twitter:title',
      content: twitterTitle,
      status: twitterTitle ? 'good' : 'missing',
      message: twitterTitle ? 'Present' : 'Missing',
    } as MetaTag,
    description: {
      name: 'twitter:description',
      content: twitterDescription,
      status: twitterDescription ? 'good' : 'missing',
      message: twitterDescription ? 'Present' : 'Missing',
    } as MetaTag,
    image: {
      name: 'twitter:image',
      content: twitterImage,
      status: twitterImage ? 'good' : 'missing',
      message: twitterImage ? 'Present' : 'Missing',
    } as MetaTag,
  };
}

function generateRecommendations(tags: MetaTag[]): Recommendation[] {
  const recommendations: Recommendation[] = [];

  // Check for long description
  const description = tags.find(tag => tag.name === 'Meta Description');
  if (description && description.length && description.length > 160) {
    recommendations.push({
      type: 'warning',
      title: 'Optimize Description Length',
      description: 'Shorten meta description to 120-160 characters for better display in search results.',
      icon: 'fas fa-lightbulb',
    });
  }

  // Check for missing keywords
  const keywords = tags.find(tag => tag.name === 'Meta Keywords');
  if (keywords && keywords.status === 'missing') {
    recommendations.push({
      type: 'error',
      title: 'Add Missing Meta Keywords',
      description: 'Include relevant keywords in meta keywords tag to improve SEO.',
      icon: 'fas fa-exclamation-triangle',
    });
  }

  // General structured data recommendation
  recommendations.push({
    type: 'info',
    title: 'Add Structured Data',
    description: 'Consider adding JSON-LD structured data for enhanced search results.',
    icon: 'fas fa-info-circle',
  });

  return recommendations;
}

function generatePreviews(title: MetaTag, description: MetaTag, openGraph: any, url: string) {
  const domain = new URL(url).hostname;
  
  // Truncate for Google preview
  const googleTitle = title.content.length > 60 ? title.content.substring(0, 57) + '...' : title.content;
  const googleDescription = description.content.length > 160 ? description.content.substring(0, 157) + '...' : description.content;

  return {
    google: {
      title: googleTitle,
      description: googleDescription,
      url: url,
    },
    facebook: {
      title: openGraph.title.content || title.content,
      description: openGraph.description.content || description.content,
      image: openGraph.image.content || 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=315',
      domain: domain.toUpperCase(),
    },
    twitter: {
      title: openGraph.title.content || title.content,
      description: openGraph.description.content || description.content,
      image: openGraph.image.content || 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=315',
      domain: domain,
    },
  };
}
