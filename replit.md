# Aveenix E-Commerce Platform

## Overview

Aveenix is a modern, full-stack e-commerce platform built with React, TypeScript, and Express.js. The application features a responsive design with dark mode support, product management, and a comprehensive component library built with Radix UI and Tailwind CSS.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: React Context for theme management, TanStack Query for server state
- **Routing**: Wouter for client-side routing
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: express-session with PostgreSQL store
- **Development**: Hot module replacement with Vite integration

## Key Components

### Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Centralized schema definition in `shared/schema.ts`
- **Tables**: Users, Products, Categories with proper relationships
- **Migrations**: Managed through Drizzle Kit with PostgreSQL dialect

### UI Component System
- **Design System**: Based on shadcn/ui with "new-york" style
- **Theme Support**: Light/dark mode with CSS custom properties
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Icons**: Font Awesome integration for consistent iconography

### Application Structure
- **Client**: React SPA with modular component architecture
- **Server**: Express.js API with middleware for logging and error handling
- **Shared**: Common types and schemas shared between client and server
- **Asset Management**: Centralized assets in `attached_assets` directory

## Data Flow

1. **Client Requests**: React components make API calls using TanStack Query
2. **Server Processing**: Express.js routes handle API requests
3. **Database Operations**: Drizzle ORM performs type-safe database queries
4. **Response Handling**: JSON responses with proper error handling
5. **Client Updates**: React Query manages cache invalidation and UI updates

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/react-\***: Accessible UI primitives
- **drizzle-orm**: Type-safe database ORM
- **express**: Web application framework
- **wouter**: Lightweight client-side routing

### Development Dependencies
- **@replit/vite-plugin-\***: Replit-specific development tools
- **vite**: Build tool and development server
- **typescript**: Type checking and compilation
- **tailwindcss**: Utility-first CSS framework

## Deployment Strategy

### Development Environment
- **Hot Reload**: Vite HMR for instant development feedback
- **Type Checking**: TypeScript compilation and checking
- **Database**: Neon Database for development and production
- **Environment Variables**: DATABASE_URL for database connection

### Production Build
- **Client Build**: Vite builds React application to `dist/public`
- **Server Build**: esbuild compiles Express.js server to `dist/index.js`
- **Static Assets**: Served through Express.js static middleware
- **Database Migration**: Drizzle Kit handles schema migrations

### Replit-Specific Features
- **Runtime Error Overlay**: Development error modal for debugging
- **Cartographer**: Code mapping for Replit environment
- **Development Banner**: Replit branding for external access

## User Preferences

Preferred communication style: Simple, everyday language.

## Changelog

Changelog:
- July 02, 2025. Initial setup