# Cloud Security Assessment Report Application

## Overview

This is a full-stack TypeScript web application that renders a comprehensive Cloud Security Assessment Report for Radius Synergy. The application features a responsive React frontend with a Node.js/Express backend, utilizing modern web technologies and a PostgreSQL database for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: Zustand for global state management
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Animation**: Framer Motion for smooth transitions and scroll animations
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Development Server**: Custom Vite middleware integration for SSR-like experience
- **API Design**: RESTful API with structured error handling

### Database Schema
The application uses PostgreSQL with the following main tables:
- **reports**: Stores report metadata and JSON data for executive narratives, pillar scores, clauses, quick wins, risk costs, and methodology
- **evidence**: Stores evidence file metadata with S3 key references
- **users**: Basic user management (scaffolded but not fully implemented)

## Key Components

### Report Structure
The application renders a ten-section cloud security assessment report:
1. Executive Narrative - High-level security posture summary
2. 4-Pillar Radar - Maturity scoring across security domains
3. Clause Heat-Map - Compliance status visualization
4. Top-10 Quick Wins - Prioritized security improvements
5. Risk & Cost Commentary - Financial impact analysis
6. Methodology & Assurance - Technical implementation details

### UI Components
- **ReportWrapper**: Main container with navigation and content sections
- **SideNav**: Collapsible navigation with deep-linking capabilities
- **Section**: Animated content sections with scroll-based activation
- **RadialGauge**: Interactive maturity level visualization
- **HeatMapGrid**: Compliance status grid with evidence integration
- **EvidenceDrawer**: Modal for evidence file management

### State Management
- **useReportStore**: Zustand store managing report data, navigation state, and UI interactions
- **React Query**: Handles API requests, caching, and server state synchronization

## Data Flow

1. **Initial Load**: Application fetches report data from `/api/report/1` endpoint
2. **Report Rendering**: Data flows through Zustand store to individual components
3. **Evidence Access**: Users can click on clauses to open evidence drawer
4. **File Downloads**: Evidence files are accessed via signed URL generation
5. **Navigation**: Side navigation updates active section based on scroll position

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database adapter for serverless environments
- **@radix-ui/***: Headless UI components for accessibility and functionality
- **@tanstack/react-query**: Data fetching and caching library
- **drizzle-orm**: Type-safe database ORM
- **framer-motion**: Animation library for smooth transitions
- **wouter**: Lightweight routing library

### Development Dependencies
- **Vite**: Build tool and development server
- **TypeScript**: Type safety and developer experience
- **Tailwind CSS**: Utility-first CSS framework
- **@replit/vite-plugin-***: Replit-specific development tools

## Deployment Strategy

### Development Environment
- **Local Development**: `npm run dev` starts both frontend and backend with hot reloading
- **Database Management**: `npm run db:push` synchronizes schema changes
- **Type Checking**: `npm run check` validates TypeScript across the codebase

### Production Build
- **Frontend**: Vite builds optimized client bundle to `dist/public`
- **Backend**: esbuild compiles server code to `dist/index.js`
- **Deployment**: Single Node.js process serves both static files and API endpoints

### Database Configuration
- **Connection**: Uses `DATABASE_URL` environment variable for PostgreSQL connection
- **Migrations**: Drizzle manages schema changes in `./migrations` directory
- **Data Storage**: JSON columns store complex report data structures

### Key Architectural Decisions

1. **Monorepo Structure**: Single repository with shared types and utilities reduces complexity
2. **JSON Data Storage**: Complex report structures stored as JSON for flexibility
3. **In-Memory Development Storage**: Fallback storage implementation for rapid prototyping
4. **Component-Based Architecture**: Modular React components for maintainability
5. **Type Safety**: Full TypeScript coverage from database to UI components
6. **Mobile-First Design**: Responsive layout with collapsible navigation
7. **Performance Optimization**: React Query caching and lazy loading strategies