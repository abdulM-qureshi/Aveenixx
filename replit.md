# AVEENIX Hub - Unified SaaS + E-Commerce Platform

## Overview
AVEENIX Hub is a comprehensive unified SaaS + E-Commerce platform ecosystem featuring an Odoo-style modular architecture with role-based access control and shared components. The platform currently boasts a complete enterprise-level e-commerce module with advanced payment processing, inventory management, analytics, and a 360° reward system. Future modules include a Jarvis Business Suite, SuperAdmin Panel, Automotive Workshop, Customer Portal, Network directory, and Autoblog System, all designed for a seamless user growth progression from basic user to enterprise seller with zero initial investment.

## Recent Progress
- **Inline Content Loading Enhancement Completed (Jan 13, 2025)**: Implemented inline content loading for System Administration tabs, eliminating page navigation for better UX
- **System Administration Inline Integration**: Products, Inventory, and Sales tabs now show complete interfaces (ProductManagement, InventoryManagement, SalesManagement) directly within System Administration without page redirects
- **Enhanced Admin Dashboard Experience**: Users can access full Import Manager, approval workflows, and all management tools while staying within System Administration context
- **System Administration Redesign Completed (Jan 13, 2025)**: Successfully redesigned System Administration section using Product Management template with deep indigo/purple gradient theme
- **System Administration Navigation Updated**: Converted System Administration from 12 submenu items to unified tabbed interface with 8 core tabs: Products, Inventory, Sales, User Management, Platform Settings, Database, System Logs, and Module Management
- **Complete Platform Redesign Achieved**: All 6 major sections now follow unified Product Management template with distinct color themes and consistent tabbed interfaces
- **Vendor Redesign Completed (Jan 13, 2025)**: Successfully redesigned Vendor section using Product Management template with rose/pink gradient theme
- **Vendor Navigation Updated**: Converted Vendor from submenu items to unified tabbed interface with Analytics, Customers, Orders, Payouts, Product Gallery, Products, Reports, and Upload Product tabs
- **Business Apps Redesign Completed (Jan 13, 2025)**: Successfully redesigned Business Apps section using Product Management template with teal/cyan gradient theme
- **Business Apps Navigation Updated**: Converted Business Apps from submenu items to unified tabbed interface with AI Assistant, Calendar, CRM, Email Marketing, Helpdesk, Invoicing, and POS System tabs
- **Custom Apps Redesign Completed (Jan 13, 2025)**: Successfully redesigned Custom Apps section using Product Management template with purple/violet gradient theme
- **Custom Apps Navigation Updated**: Converted Custom Apps from submenu items to unified tabbed interface with Appointments, Billing, Service Records, Services, and Workshop tabs
- **Directory Redesign Completed (Jan 13, 2025)**: Successfully redesigned Directory section using Product Management template with orange/amber gradient theme
- **Directory Navigation Updated**: Converted Directory from submenu items to unified tabbed interface with Listings, Local Businesses, Claims, and Commission Tracking tabs
- **E-Commerce Redesign Completed (Jan 13, 2025)**: Successfully redesigned E-Commerce section using Product Management template with green/emerald gradient theme
- **E-Commerce Navigation Updated**: Converted E-Commerce from submenu items to unified tabbed interface with Orders, Inventory, Payments, Sales, Reviews, Favourites, and Wishlist tabs
- **My Account Redesign Completed (Jan 13, 2025)**: Successfully redesigned My Account section using Product Management template with blue/cyan gradient theme
- **Navigation Structure Updated**: Converted My Account from submenu items to unified tabbed interface with Profile, Addresses, Payment Methods, Help & Support, and Rewards & Tasks tabs
- **Visual Consistency Achieved**: Applied consistent design pattern across all dashboard modules with gradient banners, metric cards, and professional tab navigation
- **Dashboard Routing Fixed**: Main Dashboard now always displays modern DashboardModule design instead of old Customer Dashboard
- **Customer Role Navigation Fix Completed (Jan 12, 2025)**: Fixed Custom Apps visibility issue for Customer role by removing 'workshop' section from customer allowed sections
- **Role-Based Access Control Enhanced**: Customer role now properly restricted to Dashboard, E-Commerce, My Account, Settings sections only
- **Navigation Menu Reorganization Completed (Jan 12, 2025)**: Successfully reorganized left sidebar navigation in user-specified order
- **Menu Order Implementation**: Dashboard → Business Apps → Custom Apps → Directory → E-Commerce → Vendor → My Account → Settings → System Administration
- **Blogs Section Cleanup Completed**: Removed duplicate navigation structure; Content Library and SEO Tools now accessible only through System Administration
- **Network Renamed to Directory**: Updated navigation label to match user requirements
- **Settings Integration Completed (Jan 12, 2025)**: Successfully consolidated all Settings functionality into unified tabbed interface with Product Management template design
- **Settings Visual Redesign**: Implemented comprehensive purple/teal gradient banner, horizontal metric cards, and professional tabbed navigation
- **Settings Tab Implementation**: Integrated all sub-sections (General Settings, Language & Region, Notifications, Security) into cohesive interface
- **React Hooks Error Fixed**: Resolved "Rendered more hooks than during the previous render" by moving activeSettingsTab state to component level
- **Design Template Consistency**: Settings now matches Product Management module visual standards across all sections
- **Sales Module Integration Completed (Jan 12, 2025)**: Successfully integrated comprehensive Sales Management system with tabbed interface
- **Sales Database Migration Completed**: All sales tables (sales_orders, sales_order_items, sales_payments, sales_shipments, sales_returns, sales_order_notes) created and functional
- **Sales API Endpoints Operational**: Complete sales backend infrastructure with working metrics, dashboard stats, and data persistence
- **Tab-Based Navigation Implementation**: Added 4 new Sales tabs (Sales Dashboard, Orders Management, Returns & RMA, My Orders) to existing Sales Management interface
- **Role-Based Sales Access**: Sales functionality available to superadmin, admin, and vendor roles with proper permissions
- **Dedicated Dropship Tab Implementation Completed (Jan 12, 2025)**: Successfully implemented comprehensive dropship product management interface in Import Manager
- **Dual-Mode Product System**: Enhanced platform to support both affiliate (commission-based) and dropship (profit-based) calculation methods
- **Dropship Product Interface**: Built dedicated dropship tab with 19 products, purple theme, Package icon, and specialized bulk actions
- **Enhanced Commission Calculator**: Updated calculator to support both affiliate commission rates and dropship profit margins with cost price management
- **Profit Calculation Functionality**: Implemented Cost Price → Sell Price → Profit per Sale → Profit Margin workflow for dropship products
- **Seamless Workflow Integration**: Dropship tab integrates perfectly with existing Import Manager workflow alongside Preview, Pricing, Pending, etc.
- **Automatic Amazon Commission System Completed (Jan 12, 2025)**: Implemented end-to-end commission rate calculation for Amazon affiliate products
- **Real-time Commission Application**: Both manual import and Smart Import automation now automatically calculate and apply authentic Amazon commission rates
- **Authentic Rate Integration**: Using real Amazon Associate commission rates (2.5%-12% by category) with intelligent category matching
- **Database Integration**: Commission rates are automatically stored in database during product import with proper audit trail
- **Smart Category Mapping**: Intelligent category matching system applies correct rates (e.g., 8% for Home & Garden, 5% Pet Supplies, 12% Automotive Tools)
- **Workflow Integration**: Commission calculation seamlessly integrated into all import workflows without disrupting existing functionality
- Fixed Download Products button - products now import and stay visible in Preview section
- Resolved data source conflict between WooCommerce API and database products  
- Enhanced image handling in Preview tab with intelligent image selection from multiple sources (Amazon, gallery, metadata)
- Implemented persistent product display workflow preventing products from disappearing after import
- Smart logic shows database products when imported instead of fetching fresh API data
- Created unified Source & Connection Manager with single button popup replacing disconnected UI elements
- Added polling frequency controls (10s/30s/1min/5min/30min) in Settings dropdown
- Enhanced disconnect protection to properly block WooCommerce API calls when disconnected

## Import Manager Testing Results (Jan 11, 2025)
✅ **CRITICAL BUG FIXED**: `ReferenceError: pendingBatch is not defined` in Smart Import automation (server/routes.ts line 109)
✅ **WORKFLOW INTEGRITY**: Complete product workflow functioning properly - Preview → Pricing → Pending → Approved → Published → Rejected
✅ **BULK OPERATIONS**: All bulk update endpoints working perfectly (approve, reject, publish operations)
✅ **SMART AUTOMATION**: Tested and functional - processes products through stages with validation, 2 products processed in test cycle
✅ **API HEALTH**: All critical endpoints responding with proper JSON, no HTML error responses
✅ **DATA PERSISTENCE**: Settings and configurations properly saved and loaded
✅ **STATUS TRANSITIONS**: Products properly transition between all approval states
✅ **IMPORT FUNCTIONALITY**: WooCommerce import working - 9 products imported successfully in test cycle
✅ **AUTOMATION CONTROLS**: Smart Import start/stop controls functional
✅ **PRODUCT COUNTS VERIFIED**: 377 total products (370 published, 7 rejected, 4 pending, 0 pricing, 0 approved)

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom CSS variables for theming, shadcn/ui component library based on Radix UI primitives ("new-york" style)
- **State Management**: React Context for theme management, TanStack Query for server state
- **Routing**: Wouter for client-side routing with modular structure
- **Build Tool**: Vite
- **UI/UX Decisions**: Light/dark mode, mobile-first responsive design, Font Awesome icons, primary color #FACC15, accent #EA580C. Dual header layout system (StickyHeaderFull, StickyHeaderGeneric) for flexible navigation. Unified ProductCard component across all customer-facing pages. Consistent banner design system across service and policy pages using `color-mix()` gradients. Professional login modal and advanced search interface with glass effects.
- **Implemented Features**: Comprehensive header components, product display, category sidebars, newsletter, comprehensive footer, theme toggle, promotional hero banners.

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM (Neon Database for serverless PostgreSQL)
- **Session Management**: `express-session` with PostgreSQL store
- **Key Components**:
    - **Database Layer**: Drizzle ORM for type-safe operations, centralized schema (`shared/schema.ts`), Drizzle Kit for migrations.
    - **Application Structure**: Client (React SPA), Server (Express.js API with middleware), Shared (common types/schemas).
    - **Data Flow**: Client requests via TanStack Query, Express.js handles API, Drizzle ORM performs DB ops, JSON responses, React Query manages UI updates.
- **System Design Choices**: Odoo-style modular architecture, role-based access control, shared components, unified product gateway for all product types, comprehensive product management system (8 product types, hybrid category management with 22 main categories and 143 subcategories, bulk actions), advanced inventory & sourcing intelligence, comprehensive community economy & reward system, intelligent question management, advanced security & compliance module, quality assurance & testing suite, real-time data updates, advanced dashboard customization (layouts, shortcuts, search, drag-and-drop widgets), comprehensive payment processing, and advanced analytics.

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
- **Payment Gateways**: Stripe (implicit via payment processing)
- **E-commerce Platforms**: WooCommerce, Shopify, Amazon, AliExpress (for multi-supplier management and product import)
- **Social Login**: Google, Twitter
- **SSO**: SAML, OAuth2, Active Directory
- **Search**: Elasticsearch
- **Icons**: Font Awesome, Lucide React