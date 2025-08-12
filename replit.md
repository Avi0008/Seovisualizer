# SEO Analyzer Web Application

## Overview

This is a full-stack SEO analysis web application built with React, Express, and TypeScript. The application allows users to analyze websites by entering URLs and provides comprehensive SEO insights including meta tags analysis, Open Graph tags, Twitter cards, and social media previews. Users receive detailed recommendations and can view how their content would appear on Google search results, Facebook, and Twitter.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Component Structure**: Modular component architecture with reusable UI components

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Request Handling**: Express middleware for parsing JSON and URL-encoded data
- **Error Handling**: Centralized error handling middleware
- **Logging**: Custom request/response logging with performance metrics

### Data Storage Solutions
- **Primary Storage**: In-memory storage using Map data structure (MemStorage class)
- **Database Configuration**: Drizzle ORM configured for PostgreSQL (ready for production deployment)
- **Schema Management**: Shared TypeScript schemas for type safety across client and server
- **Data Models**: Analysis results stored with URL, metadata, scores, and recommendations

### External Dependencies
- **Web Scraping**: Axios for HTTP requests to target websites
- **HTML Parsing**: Cheerio for server-side DOM manipulation and meta tag extraction
- **Database**: Neon Database serverless PostgreSQL (configured but not actively used)
- **Session Management**: connect-pg-simple for PostgreSQL session storage (configured)

### Key Features
- **SEO Analysis Engine**: Extracts and analyzes title tags, meta descriptions, viewport settings, keywords, Open Graph tags, and Twitter card metadata
- **Scoring System**: Calculates overall SEO scores based on tag presence and optimization
- **Social Previews**: Generates previews showing how content appears on Google, Facebook, and Twitter
- **Recommendations System**: Provides actionable SEO improvement suggestions
- **Responsive Design**: Fully mobile-optimized interface with responsive breakpoints, mobile navigation menu, and touch-friendly interactions
- **Real-time Analysis**: Instant feedback with loading states and error handling

### Development Tools
- **Build System**: Vite with React plugin and TypeScript compilation
- **Code Quality**: ESBuild for production builds
- **Development Experience**: Hot module replacement and runtime error overlay
- **Deployment**: Configured for both development and production environments

The application follows a clean separation of concerns with shared TypeScript types between frontend and backend, ensuring type safety throughout the stack. The modular component architecture allows for easy maintenance and extension of features.