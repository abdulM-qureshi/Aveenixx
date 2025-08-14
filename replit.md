# AVEENIX Hub - Unified SaaS + E-Commerce Platform

## Overview
AVEENIX Hub is a comprehensive unified SaaS + E-Commerce platform ecosystem designed with an Odoo-style modular architecture, featuring role-based access control and shared components. The platform currently includes a complete enterprise-level e-commerce module with advanced payment processing, inventory management, analytics, and a 360° reward system. Future modules include a Jarvis Business Suite, SuperAdmin Panel, Automotive Workshop, Customer Portal, Network directory, and Autoblog System, aiming for seamless user growth from basic user to enterprise seller with zero initial investment.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom CSS variables, shadcn/ui component library (based on Radix UI primitives, "new-york" style)
- **State Management**: React Context for theme management, TanStack Query for server state
- **Routing**: Wouter for client-side routing with modular structure
- **Build Tool**: Vite
- **UI/UX Decisions**: Light/dark mode, mobile-first responsive design, Font Awesome icons, primary color #FACC15, accent #EA580C. Features a dual header layout system (StickyHeaderFull, StickyHeaderGeneric) for flexible navigation, a unified ProductCard component across customer-facing pages, and a consistent banner design system using `color-mix()` gradients. Includes a professional login modal and an advanced search interface with glass effects.
- **Implemented Features**: Comprehensive header components, product display, category sidebars, newsletter, comprehensive footer, theme toggle, promotional hero banners. All major sections (System Administration, Vendor, Business Apps, Custom Apps, Directory, E-Commerce, My Account, Settings) follow a unified Product Management template with distinct color themes and consistent tabbed interfaces, providing visual consistency and improved UX with inline content loading. **Categories page optimized**: Refactored 1000+ line monolithic file into modular components (CategorySidebar, ProductGrid, MobileFilters), applied consistent orange brand colors (#FACC15, #EA580C), removed 180+ lines of hard-coded icon mappings to trust backend data, and implemented simplified mobile-first filter experience.

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM (Neon Database for serverless PostgreSQL)
- **Session Management**: `express-session` with PostgreSQL store
- **Key Components**:
    - **Database Layer**: Drizzle ORM for type-safe operations, centralized schema (`shared/schema.ts`), Drizzle Kit for migrations.
    - **Application Structure**: Client (React SPA), Server (Express.js API with middleware), Shared (common types/schemas).
    - **Data Flow**: Client requests via TanStack Query, Express.js handles API, Drizzle ORM performs DB ops, JSON responses, React Query manages UI updates.
- **System Design Choices**: Odoo-style modular architecture, role-based access control, shared components, unified product gateway supporting 8 product types, hybrid category management (22 main categories, 143 subcategories), bulk actions, advanced inventory & sourcing intelligence, comprehensive community economy & reward system, intelligent question management, advanced security & compliance module, quality assurance & testing suite, real-time data updates, advanced dashboard customization (layouts, shortcuts, search, drag-and-drop widgets), comprehensive payment processing, and advanced analytics. Includes a comprehensive Sales Management system with tabbed interface and database integration, and a dual-mode product system supporting both affiliate (commission-based) and dropship (profit-based) calculation methods, with automatic Amazon commission system integration.

## External Dependencies

### Core
- `@neondatabase/serverless`: Serverless PostgreSQL database connection
- `@tanstack/react-query`: Server state management and caching
- `@radix-ui/react-*`: Accessible UI primitives
- `drizzle-orm`: Type-safe database ORM
- `express`: Web application framework
- `wouter`: Lightweight client-side routing

### Development
- `@replit/vite-plugin-*`: Replit-specific development tools
- `vite`: Build tool and development server
- `typescript`: Type checking and compilation
- `tailwindcss`: Utility-first CSS framework

### Integrations
- **Payment Gateways**: Stripe
- **E-commerce Platforms**: WooCommerce, Shopify, Amazon, AliExpress (for multi-supplier management and product import)
- **Social Login**: Google, Twitter
- **SSO**: SAML, OAuth2, Active Directory
- **Search**: Elasticsearch
- **Icons**: Font Awesome, Lucide React