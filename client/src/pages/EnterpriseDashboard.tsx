import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Bot, 
  Wrench, 
  User, 
  Settings,
  Building,
  FileText,
  Shield,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  Star,
  Users,
  BarChart3,
  Database,
  Globe,
  Activity,
  Zap,
  TrendingUp,
  Calendar,
  MessageSquare,
  DollarSign,
  Target,
  Briefcase,
  Home,
  Search,
  Filter,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Grid3X3,
  List,
  PieChart,
  LineChart,
  Eye,
  Maximize2,
  Menu,
  X,
  ChevronLeft,
  ChevronDown,
  Moon,
  Sun,
  Palette,
  Truck,
  RefreshCw,
  Download,
  Upload,
  Archive,
  ArrowLeft,
  MessageCircle,
  Plus,
  Wallet,
  Send,
  Paperclip,
  Phone,
  Mail,
  Video,
  Book,
  History,
  HelpCircle,
  LogOut,
  Monitor,
  Smartphone,
  Lock,
  ChevronUp,
  Grid3x3,
  MoreHorizontal,
  Store
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useTheme } from '@/components/providers/ThemeProvider';

export default function EnterpriseDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userRole, setUserRole] = useState<'superadmin' | 'admin' | 'vendor' | 'customer' | 'business'>('admin');
  const [expandedSections, setExpandedSections] = useState<string[]>(['main', 'ecommerce', 'vendor']);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showHeaderDropdown, setShowHeaderDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [dashboardLayout, setDashboardLayout] = useState('default');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(30000);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [filterBy, setFilterBy] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [widgetOrder, setWidgetOrder] = useState(['stats', 'charts', 'activity', 'notifications']);
  const [bulkActionType, setBulkActionType] = useState<'delete' | 'archive' | 'export' | null>(null);
  const [lazyLoadedData, setLazyLoadedData] = useState<Map<string, any>>(new Map());
  const [loadingStates, setLoadingStates] = useState<Map<string, boolean>>(new Map());
  const [apiEndpoints, setApiEndpoints] = useState({
    webhooks: '/api/webhooks',
    export: '/api/export',
    import: '/api/import',
    analytics: '/api/analytics',
    notifications: '/api/notifications'
  });
  const [dashboardData, setDashboardData] = useState<any>({
    stats: [],
    recentActivity: []
  });
  const [dataCache, setDataCache] = useState<Map<string, any>>(new Map());
  const [dataError, setDataError] = useState<string | null>(null);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [performanceMetrics, setPerformanceMetrics] = useState<{
    loadTime: number;
    renderTime: number;
    memoryUsage: number;
  }>({
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0
  });
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme();

  // Layout classes based on selected layout
  const getLayoutClasses = () => {
    switch (dashboardLayout) {
      case 'compact':
        return {
          container: 'space-y-3',
          card: 'p-3',
          header: 'pb-2',
          content: 'space-y-2',
          text: 'text-sm',
          grid: 'grid-cols-2 md:grid-cols-4 gap-3',
          chart: 'h-48',
          stats: 'p-2',
          statsText: 'text-xs',
          statsValue: 'text-lg'
        };
      case 'expanded':
        return {
          container: 'space-y-8',
          card: 'p-8',
          header: 'pb-6',
          content: 'space-y-6',
          text: 'text-base',
          grid: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
          chart: 'h-96',
          stats: 'p-6',
          statsText: 'text-base',
          statsValue: 'text-3xl'
        };
      case 'minimal':
        return {
          container: 'space-y-2',
          card: 'p-2',
          header: 'pb-1',
          content: 'space-y-1',
          text: 'text-xs',
          grid: 'grid-cols-4 md:grid-cols-6 gap-2',
          chart: 'h-32',
          stats: 'p-1',
          statsText: 'text-xs',
          statsValue: 'text-sm'
        };
      default:
        return {
          container: 'space-y-6',
          card: 'p-6',
          header: 'pb-4',
          content: 'space-y-4',
          text: 'text-sm',
          grid: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
          chart: 'h-64',
          stats: 'p-4',
          statsText: 'text-sm',
          statsValue: 'text-2xl'
        };
    }
  };

  const layoutClasses = getLayoutClasses();

  // Color theme options
  const popularColors = [
    { name: 'Yellow', value: 'yellow', color: 'bg-yellow-500' },
    { name: 'Blue', value: 'blue', color: 'bg-blue-500' },
    { name: 'Green', value: 'emerald', color: 'bg-emerald-500' },
    { name: 'Purple', value: 'purple', color: 'bg-purple-500' },
    { name: 'Red', value: 'red', color: 'bg-red-500' },
    { name: 'Orange', value: 'orange', color: 'bg-orange-500' }
  ];

  const extendedColors = [
    { name: 'Teal', value: 'teal', color: 'bg-teal-500' },
    { name: 'Indigo', value: 'indigo', color: 'bg-indigo-500' },
    { name: 'Pink', value: 'pink', color: 'bg-pink-500' },
    { name: 'Lime', value: 'lime', color: 'bg-lime-500' },
    { name: 'Cyan', value: 'cyan', color: 'bg-cyan-500' },
    { name: 'Amber', value: 'amber', color: 'bg-amber-500' },
    { name: 'Emerald', value: 'emerald', color: 'bg-emerald-500' },
    { name: 'Violet', value: 'violet', color: 'bg-violet-500' },
    { name: 'Rose', value: 'rose', color: 'bg-rose-500' },
    { name: 'Sky', value: 'sky', color: 'bg-sky-500' },
    { name: 'Fuchsia', value: 'fuchsia', color: 'bg-fuchsia-500' },
    { name: 'Slate', value: 'slate', color: 'bg-slate-500' }
  ];

  // Keyboard shortcuts and event handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Close dropdowns with Escape
      if (e.key === 'Escape') {
        setShowColorPicker(false);
        setShowUserDropdown(false);
        setShowHeaderDropdown(false);
        setShowNotifications(false);
      }
      
      // Keyboard shortcuts (Ctrl/Cmd + key)
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'k':
            e.preventDefault();
            // Focus navigation search
            const searchInput = document.querySelector('.navigation-search') as HTMLInputElement;
            if (searchInput) searchInput.focus();
            break;
          case 'n':
            e.preventDefault();
            setShowNotifications(!showNotifications);
            break;
          case 'r':
            e.preventDefault();
            // Refresh dashboard data
            window.location.reload();
            break;
          case 'b':
            e.preventDefault();
            setSidebarCollapsed(!sidebarCollapsed);
            break;
          case '1':
            e.preventDefault();
            setActiveTab('overview');
            break;
          case '2':
            e.preventDefault();
            setActiveTab('analytics');
            break;
          case '3':
            e.preventDefault();
            setActiveTab('performance');
            break;
          case '?':
            e.preventDefault();
            setShowShortcuts(true);
            break;
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showColorPicker, showUserDropdown, showNotifications, sidebarCollapsed]);

  // Initialize dashboard data based on user role
  useEffect(() => {
    setDashboardData(getDashboardData());
  }, [userRole]);

  // Real-time data updates with customizable intervals
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      // Update dashboard data at customizable intervals
      setDashboardData(prev => ({
        ...prev,
        stats: prev.stats.map(stat => ({
          ...stat,
          value: stat.title === 'Active Users' ? 
            `${(Math.random() * 1000 + 12000).toFixed(0)}` : 
            stat.title === 'Total Revenue' ?
            `$${(Math.random() * 10000 + 50000).toFixed(0)}` :
            stat.value
        }))
      }));
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showUserDropdown && !(event.target as Element).closest('.user-dropdown')) {
        setShowUserDropdown(false);
      }
      if (showHeaderDropdown && !(event.target as Element).closest('.header-dropdown')) {
        setShowHeaderDropdown(false);
      }
      if (showNotifications && !(event.target as Element).closest('.notification-dropdown')) {
        setShowNotifications(false);
      }
      if (showBulkActions && !(event.target as Element).closest('.bulk-actions')) {
        setShowBulkActions(false);
      }
      if (showSearchResults && !(event.target as Element).closest('.search-container')) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserDropdown, showHeaderDropdown, showBulkActions, showSearchResults]);

  // Comprehensive navigation structure for AVEENIX platform
  const getNavigationSections = () => {
    const sections = [
      // First Section: Main Platform Modules
      {
        id: 'main',
        label: 'Dashboard',
        icon: LayoutDashboard,
        items: [
          { icon: Home, label: 'Overview', key: 'overview', roles: ['superadmin', 'admin', 'vendor', 'business', 'customer'] },
          { icon: BarChart3, label: 'Analytics', key: 'analytics', roles: ['superadmin', 'admin', 'vendor', 'business', 'customer'] },
          { icon: TrendingUp, label: 'Performance', key: 'performance', roles: ['superadmin', 'admin', 'vendor', 'business', 'customer'] }
        ]
      },
      {
        id: 'content',
        label: 'Auto Blogs',
        icon: FileText,
        items: [
          { icon: FileText, label: 'Autoblog', key: 'autoblog', roles: ['superadmin', 'admin'] },
          { icon: Globe, label: 'SEO Tools', key: 'seo', roles: ['superadmin', 'admin'] },
          { icon: MessageSquare, label: 'Content Library', key: 'content-library', roles: ['superadmin', 'admin'] }
        ]
      },
      {
        id: 'jarvis',
        label: 'Business Apps',
        icon: Bot,
        items: [
          { icon: Bot, label: 'AI Assistant', key: 'ai-assistant', roles: ['all'] },
          { icon: Users, label: 'CRM', key: 'crm', roles: ['superadmin', 'admin', 'business'] },
          { icon: FileText, label: 'Invoicing', key: 'invoicing', roles: ['superadmin', 'admin', 'business'] },
          { icon: Calendar, label: 'Calendar', key: 'calendar', roles: ['all'] },
          { icon: MessageSquare, label: 'Email Marketing', key: 'email-marketing', roles: ['superadmin', 'admin'] },
          { icon: Target, label: 'POS System', key: 'pos', roles: ['superadmin', 'admin'] }
        ]
      },
      {
        id: 'workshop',
        label: 'Custom Apps',
        icon: Wrench,
        items: [
          { icon: Wrench, label: 'Workshop', key: 'workshop', roles: ['superadmin', 'admin', 'business'] },
          { icon: Wrench, label: 'Services', key: 'services', roles: ['superadmin', 'admin', 'business'] },
          { icon: Calendar, label: 'Appointments', key: 'appointments', roles: ['superadmin', 'admin', 'business', 'customer'] },
          { icon: FileText, label: 'Service Records', key: 'service-records', roles: ['superadmin', 'admin', 'business', 'customer'] },
          { icon: DollarSign, label: 'Billing', key: 'billing', roles: ['superadmin', 'admin', 'business'] }
        ]
      },
      {
        id: 'ecommerce',
        label: 'E-Commerce',
        icon: ShoppingCart,
        items: [
          { icon: ShoppingCart, label: 'Orders', key: 'orders', roles: ['superadmin', 'admin', 'customer'] },
          { icon: Heart, label: 'Wishlist', key: 'wishlist', roles: ['superadmin', 'admin', 'customer'] },
          { icon: Star, label: 'Reviews', key: 'reviews', roles: ['all'] },
          { icon: CreditCard, label: 'Payments', key: 'payments', roles: ['superadmin', 'admin', 'customer'] }
        ]
      },
      {
        id: 'directory',
        label: 'Network',
        icon: Building,
        items: [
          { icon: Building, label: 'Listings', key: 'listings', roles: ['superadmin', 'admin', 'vendor', 'business'] },
          { icon: MapPin, label: 'Local Businesses', key: 'local-business', roles: ['all'] },
          { icon: Star, label: 'Claims', key: 'claims', roles: ['superadmin', 'admin', 'vendor', 'business'] },
          { icon: TrendingUp, label: 'Commission Tracking', key: 'commission', roles: ['superadmin', 'admin', 'vendor', 'business'] }
        ]
      },
      {
        id: 'vendor',
        label: 'Vendor',
        icon: Store,
        items: [
          { icon: ShoppingCart, label: 'Orders', key: 'vendor-orders', roles: ['superadmin', 'admin', 'vendor'] },
          { icon: Package, label: 'Products', key: 'products', roles: ['superadmin', 'admin', 'vendor'] },
          { icon: Upload, label: 'Upload Product', key: 'upload-product', roles: ['superadmin', 'admin', 'vendor'] },
          { icon: Grid3X3, label: 'Product Gallery', key: 'product-gallery', roles: ['superadmin', 'admin', 'vendor'] },
          { icon: Users, label: 'Customers', key: 'customers', roles: ['superadmin', 'admin', 'vendor'] },
          { icon: BarChart3, label: 'Analytics', key: 'vendor-analytics', roles: ['superadmin', 'admin', 'vendor'] },
          { icon: DollarSign, label: 'Payouts', key: 'payouts', roles: ['superadmin', 'admin', 'vendor'] },
          { icon: FileText, label: 'Reports', key: 'reports', roles: ['superadmin', 'admin', 'vendor'] }
        ]
      },
      
      // Second Section: Account & System
      {
        id: 'account',
        label: 'My Account',
        icon: User,
        items: [
          { icon: User, label: 'Profile', key: 'profile', roles: ['all'] },
          { icon: MapPin, label: 'Addresses', key: 'addresses', roles: ['superadmin', 'admin', 'customer'] },
          { icon: CreditCard, label: 'Payment Methods', key: 'payment-methods', roles: ['superadmin', 'admin', 'customer'] },
          { icon: HelpCircle, label: 'Help & Support', key: 'help-support', roles: ['all'] },
          { icon: Monitor, label: 'Session Management', key: 'session-management', roles: ['all'] }
        ]
      },
      {
        id: 'settings',
        label: 'Settings',
        icon: Settings,
        items: [
          { icon: Settings, label: 'General Settings', key: 'general-settings', roles: ['all'] },
          { icon: Globe, label: 'Language & Region', key: 'language', roles: ['all'] },
          { icon: Bell, label: 'Notifications', key: 'notifications', roles: ['all'] },
          { icon: Shield, label: 'Security', key: 'security', roles: ['all'] }
        ]
      },
      {
        id: 'admin',
        label: 'System Administration',
        icon: Shield,
        items: [
          { icon: Shield, label: 'System Admin', key: 'system-admin', roles: ['superadmin'] },
          { icon: Database, label: 'Database', key: 'database', roles: ['superadmin'] },
          { icon: Users, label: 'User Management', key: 'user-management', roles: ['superadmin', 'admin'] },
          { icon: Building, label: 'Module Management', key: 'module-management', roles: ['superadmin'] },
          { icon: Activity, label: 'System Logs', key: 'system-logs', roles: ['superadmin', 'admin'] },
          { icon: Settings, label: 'Platform Settings', key: 'platform-settings', roles: ['superadmin'] }
        ]
      }
    ];

    // Filter sections and items based on user role
    return sections.filter(section => {
      const filteredItems = section.items.filter(item => 
        item.roles.includes('all') || item.roles.includes(userRole)
      );
      
      // Only show section if user has access to at least one item
      if (filteredItems.length === 0) return false;
      
      // Additional section-level filtering based on user role
      switch (userRole) {
        case 'superadmin':
          return true; // SuperAdmin sees all sections
        case 'admin':
          return true; // Admin sees all sections except superadmin-only features
        case 'vendor':
          return ['main', 'ecommerce', 'directory', 'vendor', 'account', 'settings'].includes(section.id);
        case 'customer':
          return ['main', 'ecommerce', 'workshop', 'account', 'settings'].includes(section.id);
        case 'business':
          return ['main', 'content', 'jarvis', 'workshop', 'ecommerce', 'directory', 'account', 'settings'].includes(section.id);
        default:
          return true;
      }
    }).map(section => ({
      ...section,
      items: section.items.filter(item => 
        item.roles.includes('all') || item.roles.includes(userRole)
      )
    }));
  };

  const navigationSections = getNavigationSections();

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const getRoleWelcomeMessage = () => {
    switch (userRole) {
      case 'superadmin':
        return 'System-wide control and monitoring. Manage all platform modules, users, and system configurations.';
      case 'admin':
        return 'Full administrative access to e-commerce operations, user management, and business analytics.';
      case 'vendor':
        return 'Manage your store, products, orders, and track your sales performance and payouts.';
      case 'customer':
        return 'Track your orders, manage your account, wishlist, and explore personalized recommendations.';
      case 'business':
        return 'Manage your business operations, services, appointments, customer records, and use our SaaS tools.';
      default:
        return 'Welcome back! Here\'s your dashboard overview.';
    }
  };

  // Performance monitoring
  useEffect(() => {
    const startTime = performance.now();
    
    const measurePerformance = () => {
      const endTime = performance.now();
      const loadTime = endTime - startTime;
      
      const memoryInfo = (performance as any).memory;
      const memoryUsage = memoryInfo ? memoryInfo.usedJSHeapSize / 1024 / 1024 : 0;
      
      setPerformanceMetrics({
        loadTime: Math.round(loadTime),
        renderTime: Math.round(performance.now() - startTime),
        memoryUsage: Math.round(memoryUsage)
      });
    };
    
    // Measure performance after component mounts
    setTimeout(measurePerformance, 100);
  }, [userRole]);

  // Initialize dashboard data on component mount with caching and error handling
  useEffect(() => {
    const cacheKey = `dashboard_${userRole}`;
    const cachedData = dataCache.get(cacheKey);
    
    // Check if we have cached data that's less than 5 minutes old
    if (cachedData && Date.now() - cachedData.timestamp < 5 * 60 * 1000) {
      setDashboardData(cachedData.data);
      setDataError(null);
    } else {
      // Fetch fresh data with error handling
      try {
        setIsDataLoading(true);
        setDataError(null);
        
        const freshData = getDashboardData();
        setDashboardData(freshData);
        
        // Update cache
        const newCache = new Map(dataCache);
        newCache.set(cacheKey, {
          data: freshData,
          timestamp: Date.now()
        });
        setDataCache(newCache);
      } catch (error) {
        setDataError('Failed to load dashboard data. Please try again.');
        console.error('Dashboard data error:', error);
      } finally {
        setIsDataLoading(false);
      }
    }
  }, [userRole]);

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    // Search through dashboard data, menu items, and other content
    const results = [];
    
    // Search menu items
    menuItems.forEach(item => {
      if (item.name.toLowerCase().includes(query.toLowerCase())) {
        results.push({
          type: 'menu',
          title: item.name,
          description: `Navigate to ${item.name}`,
          action: () => setActiveSection(item.name)
        });
      }
    });

    // Search dashboard stats
    dashboardData.stats.forEach(stat => {
      if (stat.title.toLowerCase().includes(query.toLowerCase())) {
        results.push({
          type: 'stat',
          title: stat.title,
          description: `${stat.value} (${stat.change})`,
          action: () => setActiveSection('Dashboard')
        });
      }
    });

    // Search recent activity
    dashboardData.recentActivity.forEach(activity => {
      if (activity.action.toLowerCase().includes(query.toLowerCase())) {
        results.push({
          type: 'activity',
          title: activity.action,
          description: `${activity.time} by ${activity.user}`,
          action: () => setActiveSection('Dashboard')
        });
      }
    });

    setSearchResults(results);
    setShowSearchResults(true);
  };

  // Advanced filtering and sorting
  const applyFiltersAndSort = (data: any[]) => {
    let filtered = data;
    
    // Apply filters
    if (filterBy !== 'all') {
      filtered = data.filter(item => {
        switch(filterBy) {
          case 'recent':
            return new Date(item.date || item.time || Date.now()) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
          case 'high-priority':
            return item.priority === 'high' || item.status === 'urgent';
          case 'completed':
            return item.status === 'completed' || item.status === 'success';
          case 'pending':
            return item.status === 'pending' || item.status === 'processing';
          default:
            return true;
        }
      });
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch(sortBy) {
        case 'date':
          aValue = new Date(a.date || a.time || Date.now()).getTime();
          bValue = new Date(b.date || b.time || Date.now()).getTime();
          break;
        case 'name':
          aValue = (a.name || a.title || a.action || '').toLowerCase();
          bValue = (b.name || b.title || b.action || '').toLowerCase();
          break;
        case 'status':
          aValue = (a.status || '').toLowerCase();
          bValue = (b.status || '').toLowerCase();
          break;
        case 'priority':
          const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
          aValue = priorityOrder[a.priority] || 0;
          bValue = priorityOrder[b.priority] || 0;
          break;
        default:
          return 0;
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
    
    return filtered;
  };

  // Responsive chart configuration
  const getChartConfig = () => {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    
    return {
      responsive: true,
      maintainAspectRatio: false,
      height: isMobile ? 200 : isTablet ? 250 : 300,
      fontSize: isMobile ? 10 : 12,
      showLegend: !isMobile,
      gridLines: !isMobile,
      tooltips: {
        enabled: true,
        mode: isMobile ? 'index' : 'point',
        intersect: false
      },
      scales: {
        x: {
          display: true,
          grid: {
            display: !isMobile
          },
          ticks: {
            maxRotation: isMobile ? 45 : 0,
            font: {
              size: isMobile ? 10 : 12
            }
          }
        },
        y: {
          display: true,
          grid: {
            display: !isMobile
          },
          ticks: {
            font: {
              size: isMobile ? 10 : 12
            }
          }
        }
      }
    };
  };

  // Mobile navigation patterns
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [mobileNavCollapsed, setMobileNavCollapsed] = useState(true);
  
  const toggleMobileNav = () => {
    setShowMobileNav(!showMobileNav);
    setMobileNavCollapsed(!mobileNavCollapsed);
  };

  // Mobile swipe navigation
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe && !sidebarCollapsed) {
      setSidebarCollapsed(true);
    }
    if (isRightSwipe && sidebarCollapsed) {
      setSidebarCollapsed(false);
    }
  };

  // Drag and drop functionality
  const handleDragStart = (e: React.DragEvent, item: string) => {
    setIsDragging(true);
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetItem: string) => {
    e.preventDefault();
    if (!draggedItem) return;

    const currentOrder = [...widgetOrder];
    const draggedIndex = currentOrder.indexOf(draggedItem);
    const targetIndex = currentOrder.indexOf(targetItem);

    // Reorder widgets
    currentOrder.splice(draggedIndex, 1);
    currentOrder.splice(targetIndex, 0, draggedItem);

    setWidgetOrder(currentOrder);
    setIsDragging(false);
    setDraggedItem(null);
  };

  // Bulk actions functionality
  const handleBulkAction = (action: 'delete' | 'archive' | 'export') => {
    setBulkActionType(action);
    
    switch(action) {
      case 'delete':
        // Handle bulk delete
        setSelectedItems([]);
        setShowBulkActions(false);
        break;
      case 'archive':
        // Handle bulk archive
        setSelectedItems([]);
        setShowBulkActions(false);
        break;
      case 'export':
        // Handle bulk export
        const exportData = {
          selectedItems,
          dashboardData,
          timestamp: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dashboard-export-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        setSelectedItems([]);
        setShowBulkActions(false);
        break;
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
          case 'k':
            e.preventDefault();
            // Focus search
            const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
            if (searchInput) searchInput.focus();
            break;
          case 'n':
            e.preventDefault();
            // Open notifications
            setShowNotifications(true);
            break;
          case 'r':
            e.preventDefault();
            // Refresh dashboard
            window.location.reload();
            break;
          case 'b':
            e.preventDefault();
            // Toggle sidebar
            setSidebarCollapsed(!sidebarCollapsed);
            break;
          case 'e':
            e.preventDefault();
            // Export data
            handleBulkAction('export');
            break;
          case '?':
            e.preventDefault();
            // Show shortcuts help
            setShowShortcuts(true);
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sidebarCollapsed]);

  // Lazy loading functionality
  const lazyLoadData = async (dataType: string, params: any = {}) => {
    const cacheKey = `${dataType}_${JSON.stringify(params)}`;
    
    // Check if data is already loaded
    if (lazyLoadedData.has(cacheKey)) {
      return lazyLoadedData.get(cacheKey);
    }
    
    // Set loading state
    setLoadingStates(prev => new Map(prev).set(cacheKey, true));
    
    try {
      // Simulate API call with delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate mock data based on type
      let data;
      switch(dataType) {
        case 'analytics':
          data = {
            pageViews: Math.floor(Math.random() * 10000),
            sessions: Math.floor(Math.random() * 5000),
            bounceRate: (Math.random() * 0.5 + 0.2).toFixed(2),
            avgSessionTime: '2:45'
          };
          break;
        case 'reports':
          data = Array.from({length: 50}, (_, i) => ({
            id: i + 1,
            title: `Report ${i + 1}`,
            date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
            status: ['completed', 'pending', 'failed'][Math.floor(Math.random() * 3)]
          }));
          break;
        default:
          data = { message: 'Data loaded successfully' };
      }
      
      // Cache the data
      setLazyLoadedData(prev => new Map(prev).set(cacheKey, data));
      return data;
    } catch (error) {
      console.error(`Error loading ${dataType}:`, error);
      return null;
    } finally {
      setLoadingStates(prev => new Map(prev).set(cacheKey, false));
    }
  };

  // API integration functions
  const callExternalAPI = async (endpoint: string, data: any = {}) => {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify(data)
      });
      
      if (!response.ok) {
        throw new Error(`API call failed: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API call error:', error);
      return { error: error.message };
    }
  };

  // Webhook support
  const registerWebhook = async (url: string, events: string[]) => {
    return await callExternalAPI(apiEndpoints.webhooks, {
      action: 'register',
      url,
      events
    });
  };

  // Data export functionality
  const exportDashboardData = async (format: 'json' | 'csv' | 'pdf' = 'json') => {
    const exportData = {
      dashboardData,
      userRole,
      timestamp: new Date().toISOString(),
      format
    };
    
    return await callExternalAPI(apiEndpoints.export, exportData);
  };

  // Data import functionality
  const importDashboardData = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await fetch(apiEndpoints.import, {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) {
        throw new Error('Import failed');
      }
      
      const result = await response.json();
      // Refresh dashboard after import
      setDashboardData(prev => ({ ...prev, ...result.data }));
      return result;
    } catch (error) {
      console.error('Import error:', error);
      return { error: error.message };
    }
  };

  // Role-based access control
  const hasPermission = (action: string, resource: string) => {
    const permissions = {
      superadmin: ['*'],
      admin: ['read', 'write', 'export', 'analytics', 'user_management'],
      vendor: ['read', 'write', 'export', 'own_data'],
      customer: ['read', 'own_data'],
      business: ['read', 'write', 'analytics', 'own_data']
    };

    const userPermissions = permissions[userRole] || [];
    return userPermissions.includes('*') || userPermissions.includes(action) || 
           (action === 'read' && resource === 'own_data');
  };

  // Audit logging functionality
  const logUserAction = (action: string, details: any = {}) => {
    const logEntry = {
      timestamp: new Date().toISOString(),
      userId: 'current_user_id',
      userRole,
      action,
      details,
      sessionId: localStorage.getItem('session_id') || 'unknown',
      ipAddress: 'client_ip',
      userAgent: navigator.userAgent
    };

    // Store in local storage for demo (in production, send to server)
    const existingLogs = JSON.parse(localStorage.getItem('audit_logs') || '[]');
    existingLogs.push(logEntry);
    
    // Keep only last 100 entries
    if (existingLogs.length > 100) {
      existingLogs.splice(0, existingLogs.length - 100);
    }
    
    localStorage.setItem('audit_logs', JSON.stringify(existingLogs));
    
    // Also send to server in production
    // callExternalAPI('/api/audit-log', logEntry);
  };

  // Session management
  const extendSession = () => {
    const sessionData = {
      lastActivity: new Date().toISOString(),
      userRole,
      extendedAt: new Date().toISOString()
    };
    
    localStorage.setItem('session_data', JSON.stringify(sessionData));
    logUserAction('session_extended', sessionData);
  };

  // Auto-extend session on activity
  useEffect(() => {
    const handleActivity = () => {
      extendSession();
    };

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, handleActivity);
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity);
      });
    };
  }, [userRole]);

  // Role-based dashboard data
  const getDashboardData = () => {
    switch (userRole) {
      case 'superadmin':
        return {
          stats: [
            { title: 'Total Users', value: '12,345', change: '+8%', icon: Users, color: 'blue' },
            { title: 'Active Modules', value: '8', change: '+2', icon: Building, color: 'green' },
            { title: 'System Uptime', value: '99.9%', change: '+0.1%', icon: Activity, color: 'purple' },
            { title: 'Database Size', value: '2.4 GB', change: '+15%', icon: Database, color: 'orange' }
          ],
          recentActivity: [
            { action: 'New module deployed', time: '5 minutes ago', user: 'System', status: 'success' },
            { action: 'Database backup completed', time: '1 hour ago', user: 'System', status: 'success' },
            { action: 'User admin-001 created', time: '2 hours ago', user: 'SuperAdmin', status: 'info' }
          ]
        };
      case 'admin':
        return {
          stats: [
            { title: 'Total Revenue', value: '$12,450', change: '+18%', icon: DollarSign, color: 'green' },
            { title: 'Active Users', value: '2,341', change: '+12%', icon: Users, color: 'blue' },
            { title: 'Orders', value: '89', change: '+5%', icon: ShoppingCart, color: 'purple' },
            { title: 'Conversion', value: '3.2%', change: '+0.8%', icon: TrendingUp, color: 'orange' }
          ],
          recentActivity: [
            { action: 'New order received', time: '2 minutes ago', user: 'John Doe', status: 'success' },
            { action: 'Product updated', time: '15 minutes ago', user: 'Jane Smith', status: 'info' },
            { action: 'Payment processed', time: '1 hour ago', user: 'Mike Johnson', status: 'success' }
          ]
        };
      case 'vendor':
        return {
          stats: [
            { title: 'My Revenue', value: '$3,240', change: '+22%', icon: DollarSign, color: 'green' },
            { title: 'Products Sold', value: '156', change: '+8%', icon: Package, color: 'blue' },
            { title: 'Pending Orders', value: '12', change: '+3', icon: ShoppingCart, color: 'orange' },
            { title: 'Store Rating', value: '4.8', change: '+0.2', icon: Star, color: 'purple' }
          ],
          recentActivity: [
            { action: 'Product "Wireless Headphones" sold', time: '5 minutes ago', user: 'Customer', status: 'success' },
            { action: 'Inventory updated', time: '30 minutes ago', user: 'You', status: 'info' },
            { action: 'New review received', time: '1 hour ago', user: 'Sarah Wilson', status: 'success' }
          ]
        };
      case 'customer':
        return {
          stats: [
            { title: 'Orders This Month', value: '8', change: '+2', icon: ShoppingCart, color: 'blue' },
            { title: 'Total Spent', value: '$1,234', change: '+15%', icon: DollarSign, color: 'green' },
            { title: 'Wishlist Items', value: '24', change: '+6', icon: Heart, color: 'purple' },
            { title: 'Loyalty Points', value: '1,850', change: '+150', icon: Star, color: 'orange' }
          ],
          recentActivity: [
            { action: 'Order #ORD-123 shipped', time: '1 hour ago', user: 'AVEENIX', status: 'success' },
            { action: 'Added item to wishlist', time: '3 hours ago', user: 'You', status: 'info' },
            { action: 'Payment successful', time: '1 day ago', user: 'You', status: 'success' }
          ]
        };
      case 'workshop':
        return {
          stats: [
            { title: 'Appointments Today', value: '12', change: '+3', icon: Calendar, color: 'blue' },
            { title: 'Revenue This Week', value: '$2,850', change: '+12%', icon: DollarSign, color: 'green' },
            { title: 'Active Customers', value: '89', change: '+5', icon: Users, color: 'purple' },
            { title: 'Service Rating', value: '4.9', change: '+0.1', icon: Star, color: 'orange' }
          ],
          recentActivity: [
            { action: 'Appointment completed', time: '30 minutes ago', user: 'John Smith', status: 'success' },
            { action: 'New booking received', time: '1 hour ago', user: 'Sarah Johnson', status: 'info' },
            { action: 'Invoice sent', time: '2 hours ago', user: 'Mike Wilson', status: 'success' }
          ]
        };
      default:
        return { stats: [], recentActivity: [] };
    }
  };



  const renderOverview = () => {
    const [timeRange, setTimeRange] = useState('7d');
    const [refreshing, setRefreshing] = useState(false);

    const handleRefresh = () => {
      setRefreshing(true);
      setTimeout(() => {
        setRefreshing(false);
      }, 1000);
    };

    return (
      <div className={layoutClasses.container}>
        {/* Real-time Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h2>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Live</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm"
            >
              <option value="1h">Last Hour</option>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                if (selectedItems.length === dashboardData.stats.length) {
                  setSelectedItems([]);
                } else {
                  setSelectedItems(dashboardData.stats.map(stat => stat.title));
                }
              }}
              className="flex items-center"
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              {selectedItems.length === dashboardData.stats.length ? 'Deselect All' : 'Select All'}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center"
            >
              <RefreshCw className={`w-4 h-4 mr-1 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Enhanced Stats Cards */}
        <div className={layoutClasses.grid}>
          {dashboardData.stats.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className={layoutClasses.stats}>
                <div className="flex items-center justify-between">
                  <div className={`flex items-center ${dashboardLayout === 'minimal' ? 'space-x-1' : 'space-x-3'}`}>
                    {dashboardLayout !== 'minimal' && (
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(stat.title)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedItems([...selectedItems, stat.title]);
                          } else {
                            setSelectedItems(selectedItems.filter(item => item !== stat.title));
                          }
                        }}
                        className="w-4 h-4 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500"
                      />
                    )}
                    <div>
                      <p className={`${layoutClasses.statsText} font-medium text-gray-600 dark:text-gray-400`}>{stat.title}</p>
                      <p className={`${layoutClasses.statsValue} font-bold text-gray-900 dark:text-white`}>{stat.value}</p>
                      {dashboardLayout !== 'minimal' && (
                        <p className={`${layoutClasses.statsText} text-green-600 flex items-center mt-1`}>
                          <ArrowUp className={`${dashboardLayout === 'minimal' ? 'w-3 h-3' : 'w-4 h-4'} mr-1`} />
                          {stat.change}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className={`${dashboardLayout === 'minimal' ? 'w-8 h-8' : dashboardLayout === 'expanded' ? 'w-16 h-16' : 'w-12 h-12'} rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/20 flex items-center justify-center`}>
                    <stat.icon className={`${dashboardLayout === 'minimal' ? 'w-4 h-4' : dashboardLayout === 'expanded' ? 'w-8 h-8' : 'w-6 h-6'} text-${stat.color}-600`} />
                  </div>
                </div>
                {dashboardLayout !== 'minimal' && (
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-${stat.color}-200 dark:bg-${stat.color}-900`}>
                    <div className={`h-full bg-${stat.color}-600 w-${['3/4', '4/5', '2/3', '5/6'][index]} rounded-r`}></div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader className={layoutClasses.header}>
            <CardTitle className={`flex items-center ${layoutClasses.text}`}>
              <Zap className={`${dashboardLayout === 'minimal' ? 'w-4 h-4' : 'w-5 h-5'} mr-2`} />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className={layoutClasses.content}>
            <div className={`grid grid-cols-2 md:grid-cols-4 ${layoutClasses.container.includes('space-y-8') ? 'gap-8' : layoutClasses.container.includes('space-y-3') ? 'gap-3' : layoutClasses.container.includes('space-y-2') ? 'gap-2' : 'gap-4'}`}>
              {userRole === 'superadmin' && (
                <>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Users className="w-6 h-6" />
                    <span className="text-sm">Manage Users</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Settings className="w-6 h-6" />
                    <span className="text-sm">System Settings</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Database className="w-6 h-6" />
                    <span className="text-sm">Database</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <FileText className="w-6 h-6" />
                    <span className="text-sm">View Logs</span>
                  </Button>
                </>
              )}
              {userRole === 'admin' && (
                <>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Package className="w-6 h-6" />
                    <span className="text-sm">Manage Products</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <ShoppingCart className="w-6 h-6" />
                    <span className="text-sm">View Orders</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Users className="w-6 h-6" />
                    <span className="text-sm">User Management</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <BarChart3 className="w-6 h-6" />
                    <span className="text-sm">Analytics</span>
                  </Button>
                </>
              )}
              {userRole === 'vendor' && (
                <>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Upload className="w-6 h-6" />
                    <span className="text-sm">Add Product</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <ShoppingCart className="w-6 h-6" />
                    <span className="text-sm">View Orders</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <BarChart3 className="w-6 h-6" />
                    <span className="text-sm">Analytics</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <DollarSign className="w-6 h-6" />
                    <span className="text-sm">Payouts</span>
                  </Button>
                </>
              )}
              {userRole === 'business' && (
                <>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Calendar className="w-6 h-6" />
                    <span className="text-sm">Schedule</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Users className="w-6 h-6" />
                    <span className="text-sm">Manage Clients</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <FileText className="w-6 h-6" />
                    <span className="text-sm">Create Invoice</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <BarChart3 className="w-6 h-6" />
                    <span className="text-sm">View Reports</span>
                  </Button>
                </>
              )}
              {userRole === 'customer' && (
                <>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <ShoppingCart className="w-6 h-6" />
                    <span className="text-sm">Track Orders</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Heart className="w-6 h-6" />
                    <span className="text-sm">View Wishlist</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <Star className="w-6 h-6" />
                    <span className="text-sm">Write Review</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                    <CreditCard className="w-6 h-6" />
                    <span className="text-sm">Payment Methods</span>
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Interactive Charts */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 ${layoutClasses.container.includes('space-y-8') ? 'gap-8' : layoutClasses.container.includes('space-y-3') ? 'gap-3' : layoutClasses.container.includes('space-y-2') ? 'gap-2' : 'gap-6'}`}>
          <Card>
            <CardHeader className={layoutClasses.header}>
              <CardTitle className={`flex items-center justify-between ${layoutClasses.text}`}>
                <div className="flex items-center">
                  <LineChart className={`${dashboardLayout === 'minimal' ? 'w-4 h-4' : 'w-5 h-5'} mr-2`} />
                  Performance Trends
                </div>
                {dashboardLayout !== 'minimal' && (
                  <div className="flex items-center space-x-2">
                    <select className={`px-2 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded ${layoutClasses.text}`}>
                      <option>Revenue</option>
                      <option>Orders</option>
                      <option>Users</option>
                      <option>Traffic</option>
                    </select>
                    <Button variant="outline" size="sm">
                      <Maximize2 className="w-4 h-4 mr-1" />
                      Expand
                    </Button>
                  </div>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className={layoutClasses.content}>
              <div className={`${layoutClasses.chart} bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-4 relative overflow-hidden`}>
                {/* Simulated Line Chart */}
                <div className="absolute inset-4">
                  <div className="h-full w-full relative">
                    {/* Chart Grid */}
                    <div className="absolute inset-0 grid grid-cols-7 grid-rows-5 gap-1 opacity-20">
                      {Array.from({ length: 35 }).map((_, i) => (
                        <div key={i} className="border-r border-b border-gray-400 dark:border-gray-600" />
                      ))}
                    </div>
                    
                    {/* Chart Line */}
                    <svg className="absolute inset-0 w-full h-full">
                      <polyline
                        points="0,180 40,150 80,120 120,100 160,80 200,60 240,40"
                        fill="none"
                        stroke="var(--primary-color)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="drop-shadow-sm"
                      />
                      {/* Data Points */}
                      {[0, 40, 80, 120, 160, 200, 240].map((x, i) => (
                        <circle
                          key={i}
                          cx={x}
                          cy={[180, 150, 120, 100, 80, 60, 40][i]}
                          r="4"
                          fill="var(--primary-color)"
                          className="drop-shadow-sm"
                        />
                      ))}
                    </svg>
                    
                    {/* Chart Labels */}
                    <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-600 dark:text-gray-400">
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                      <span>Sun</span>
                    </div>
                  </div>
                </div>
                
                {/* Chart Stats */}
                <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 rounded-lg p-2 shadow-sm">
                  <div className="text-xs text-gray-600 dark:text-gray-400">This Week</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">+23.5%</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <PieChart className="w-5 h-5 mr-2" />
                  Distribution Overview
                </div>
                <div className="flex items-center space-x-2">
                  <select className="px-2 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded text-sm">
                    <option>By Category</option>
                    <option>By Region</option>
                    <option>By Device</option>
                    <option>By Source</option>
                  </select>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gradient-to-r from-green-100 to-teal-100 dark:from-green-900/20 dark:to-teal-900/20 rounded-lg p-4 relative overflow-hidden">
                {/* Simulated Pie Chart */}
                <div className="absolute inset-4 flex items-center justify-center">
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full transform -rotate-90">
                      {/* Background Circle */}
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="none"
                        stroke="rgba(0,0,0,0.1)"
                        strokeWidth="8"
                      />
                      
                      {/* Pie Segments */}
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="none"
                        stroke="var(--primary-color)"
                        strokeWidth="8"
                        strokeDasharray={`${2 * Math.PI * 60 * 0.45} ${2 * Math.PI * 60}`}
                        strokeDashoffset="0"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="8"
                        strokeDasharray={`${2 * Math.PI * 60 * 0.25} ${2 * Math.PI * 60}`}
                        strokeDashoffset={`-${2 * Math.PI * 60 * 0.45}`}
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="8"
                        strokeDasharray={`${2 * Math.PI * 60 * 0.20} ${2 * Math.PI * 60}`}
                        strokeDashoffset={`-${2 * Math.PI * 60 * 0.70}`}
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="8"
                        strokeDasharray={`${2 * Math.PI * 60 * 0.10} ${2 * Math.PI * 60}`}
                        strokeDashoffset={`-${2 * Math.PI * 60 * 0.90}`}
                      />
                    </svg>
                  </div>
                </div>
                
                {/* Chart Legend */}
                <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                    <span className="text-gray-700 dark:text-gray-300">Electronics (45%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-gray-700 dark:text-gray-300">Clothing (25%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-gray-700 dark:text-gray-300">Books (20%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-gray-700 dark:text-gray-300">Other (10%)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Recent Activity
              </div>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {dashboardData.recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <div className={`w-3 h-3 rounded-full ${activity.status === 'success' ? 'bg-green-500' : activity.status === 'info' ? 'bg-blue-500' : 'bg-yellow-500'} animate-pulse`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{activity.user} • {activity.time}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderAnalytics = () => {
    const getAnalyticsContent = () => {
      switch (userRole) {
        case 'customer':
          return (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Shopping Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">$2,450</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Total Spent</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">24</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Orders Placed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">$102</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Average Order</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Shopping Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 dark:text-blue-300">Favorite Category</h4>
                      <p className="text-blue-700 dark:text-blue-400">Electronics (40%)</p>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-900 dark:text-green-300">Savings</h4>
                      <p className="text-green-700 dark:text-green-400">$324 saved this year</p>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-900 dark:text-purple-300">Loyalty Points</h4>
                      <p className="text-purple-700 dark:text-purple-400">2,450 points earned</p>
                    </div>
                    <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                      <h4 className="font-semibold text-orange-900 dark:text-orange-300">Wishlist Items</h4>
                      <p className="text-orange-700 dark:text-orange-400">12 items saved</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        default:
          return (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Analytics Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">68%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Growth Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">$24K</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Monthly Revenue</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">1.2K</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">New Users</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
      }
    };
    
    return getAnalyticsContent();
  };

  const renderManagement = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Management Tools</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center">
              <Users className="w-6 h-6 mb-2" />
              User Management
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center">
              <Package className="w-6 h-6 mb-2" />
              Product Management
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center">
              <ShoppingCart className="w-6 h-6 mb-2" />
              Order Management
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center">
              <Settings className="w-6 h-6 mb-2" />
              System Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      {/* View Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            View Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Dashboard Layout */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-3">
                Dashboard Layout
              </label>
              <select 
                value={dashboardLayout} 
                onChange={(e) => setDashboardLayout(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
              >
                <option value="default">Default Layout</option>
                <option value="compact">Compact View</option>
                <option value="expanded">Expanded View</option>
                <option value="minimal">Minimal View</option>
              </select>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Choose how your dashboard content is displayed
              </p>
            </div>
            
            {/* Auto-refresh Settings */}
            <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Auto-refresh
                  </label>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Automatically refresh dashboard data
                  </p>
                </div>
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    autoRefresh ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-600'
                  }`}
                  style={autoRefresh ? { backgroundColor: 'var(--primary-color)' } : {}}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      autoRefresh ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              {autoRefresh && (
                <div className="mt-3">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                    Refresh interval
                  </label>
                  <select 
                    value={refreshInterval} 
                    onChange={(e) => setRefreshInterval(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                  >
                    <option value="15000">15 seconds</option>
                    <option value="30000">30 seconds</option>
                    <option value="60000">1 minute</option>
                    <option value="300000">5 minutes</option>
                  </select>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    How often to refresh dashboard data
                  </p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Other Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Account Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Notifications</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Manage your notification preferences</p>
              </div>
              <Button variant="outline" size="sm">Configure</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Security</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Update password and security settings</p>
              </div>
              <Button variant="outline" size="sm">Configure</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">Preferences</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Customize your dashboard experience</p>
              </div>
              <Button variant="outline" size="sm">Configure</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'analytics': return renderAnalytics();
      case 'performance': return renderPerformance();
      case 'orders': return renderOrders();
      case 'products': return renderProducts();
      case 'customers': return renderCustomers();
      case 'wishlist': return renderWishlist();
      case 'reviews': return renderReviews();
      case 'payments': return renderPayments();
      case 'ai-assistant': return renderAIAssistant();
      case 'crm': return renderCRM();
      case 'invoicing': return renderInvoicing();
      case 'calendar': return renderCalendar();
      case 'email-marketing': return renderEmailMarketing();
      case 'pos': return renderPOS();
      case 'services': return renderServices();
      case 'appointments': return renderAppointments();
      case 'service-records': return renderServiceRecords();
      case 'billing': return renderBilling();
      case 'listings': return renderListings();
      case 'local-business': return renderLocalBusiness();
      case 'claims': return renderClaims();
      case 'commission': return renderCommission();
      case 'autoblog': return renderAutoblog();
      case 'seo': return renderSEO();
      case 'content-library': return renderContentLibrary();
      case 'profile': return renderProfile();
      case 'addresses': return renderAddresses();
      case 'payment-methods': return renderPaymentMethods();
      case 'notifications': return renderNotifications();
      case 'security': return renderSecurity();
      case 'system-admin': return renderSystemAdmin();
      case 'database': return renderDatabase();
      case 'user-management': return renderUserManagement();
      case 'module-management': return renderModuleManagement();
      case 'system-logs': return renderSystemLogs();
      case 'platform-settings': return renderPlatformSettings();
      case 'general-settings': return renderGeneralSettings();
      case 'language': return renderLanguage();
      case 'notification-settings': return renderNotificationSettings();
      case 'privacy': return renderPrivacy();
      case 'help-support': return renderHelpSupport();
      case 'session-management': return renderSessionManagement();
      default: return renderOverview();
    }
  };

  // Enhanced render functions for key sections
  const renderPerformance = () => {
    const getPerformanceContent = () => {
      switch (userRole) {
        case 'customer':
          return (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Personal Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">↑25%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Savings Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">4.8★</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Review Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">92%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Satisfaction</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Shopping Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Fast Checkout</span>
                        <span className="text-sm font-medium">95%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Review Activity</span>
                        <span className="text-sm font-medium">78%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Return Rate</span>
                        <span className="text-sm font-medium">5%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '5%' }}></div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Loyalty Score</span>
                        <span className="text-sm font-medium">88%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        default:
          return (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">↑15%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Revenue Growth</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">92%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Customer Satisfaction</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">4.2x</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">ROI Improvement</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
      }
    };
    
    return getPerformanceContent();
  };

  const renderOrders = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Orders</h2>
        <div className="flex items-center space-x-2">
          <select className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm">
            <option>All Orders</option>
            <option>Delivered</option>
            <option>Shipped</option>
            <option>Processing</option>
            <option>Cancelled</option>
          </select>
          <select className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm">
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Last 6 months</option>
            <option>Last year</option>
          </select>
        </div>
      </div>

      {/* Orders Summary */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">12</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Orders</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">8</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">2</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">In Transit</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">2</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Processing</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {[
          { 
            id: '#ORD-2024-001', 
            date: '2024-01-15', 
            items: 2, 
            total: '$299.99', 
            status: 'Delivered',
            statusColor: 'bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400',
            trackingNumber: 'TRK123456789',
            deliveredDate: '2024-01-18',
            products: [
              { name: 'Wireless Headphones', price: '$199.99', qty: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
              { name: 'Phone Case', price: '$29.99', qty: 1, image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=100&h=100&fit=crop' }
            ]
          },
          { 
            id: '#ORD-2024-002', 
            date: '2024-01-12', 
            items: 1, 
            total: '$149.50', 
            status: 'Shipped',
            statusColor: 'bg-blue-100 text-blue-800 dark:bg-blue-800/20 dark:text-blue-400',
            trackingNumber: 'TRK987654321',
            estimatedDelivery: '2024-01-20',
            products: [
              { name: 'Smart Watch', price: '$149.50', qty: 1, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop' }
            ]
          },
          { 
            id: '#ORD-2024-003', 
            date: '2024-01-10', 
            items: 3, 
            total: '$189.97', 
            status: 'Processing',
            statusColor: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800/20 dark:text-yellow-400',
            estimatedShipping: '2024-01-22',
            products: [
              { name: 'Bluetooth Speaker', price: '$79.99', qty: 1, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=100&h=100&fit=crop' },
              { name: 'USB Cable', price: '$19.99', qty: 2, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&h=100&fit=crop' }
            ]
          }
        ].map((order, index) => (
          <Card key={index} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{order.id}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Ordered on {order.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">{order.total}</p>
                  <Badge className={`text-xs ${order.statusColor}`}>{order.status}</Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Order Status Timeline */}
              <div className="flex items-center space-x-2 text-sm">
                {order.status === 'Delivered' && (
                  <p className="text-green-600 dark:text-green-400">
                    <Package className="w-4 h-4 inline mr-1" />
                    Delivered on {order.deliveredDate}
                  </p>
                )}
                {order.status === 'Shipped' && (
                  <p className="text-blue-600 dark:text-blue-400">
                    <Truck className="w-4 h-4 inline mr-1" />
                    Estimated delivery: {order.estimatedDelivery}
                  </p>
                )}
                {order.status === 'Processing' && (
                  <p className="text-yellow-600 dark:text-yellow-400">
                    <Clock className="w-4 h-4 inline mr-1" />
                    Estimated shipping: {order.estimatedShipping}
                  </p>
                )}
              </div>

              {/* Products */}
              <div className="space-y-2">
                {order.products.map((product, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Qty: {product.qty}</p>
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white">{product.price}</p>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-2">
                {order.trackingNumber && (
                  <Button variant="outline" size="sm" className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    Track Package
                  </Button>
                )}
                <Button variant="outline" size="sm" className="flex items-center">
                  <FileText className="w-4 h-4 mr-1" />
                  View Invoice
                </Button>
                <Button variant="outline" size="sm" className="flex items-center">
                  <RefreshCw className="w-4 h-4 mr-1" />
                  Reorder
                </Button>
                {order.status === 'Delivered' && (
                  <Button variant="outline" size="sm" className="flex items-center">
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Return Items
                  </Button>
                )}
                <Button variant="outline" size="sm" className="flex items-center">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  Get Help
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline" className="w-full">
          Load More Orders
        </Button>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Package className="w-5 h-5 mr-2" />
            Product Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Wireless Headphones', price: '$89.99', stock: 45, sales: 156 },
              { name: 'Smart Watch', price: '$299.99', stock: 23, sales: 89 },
              { name: 'Bluetooth Speaker', price: '$59.99', stock: 67, sales: 234 }
            ].map((product, index) => (
              <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h3 className="font-medium text-gray-900 dark:text-white">{product.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{product.price}</p>
                <div className="flex justify-between text-xs">
                  <span>Stock: {product.stock}</span>
                  <span>Sales: {product.sales}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAIAssistant = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bot className="w-5 h-5 mr-2" />
            Jarvis AI Assistant
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                👋 Hello! I'm Jarvis, your AI business assistant. I can help you with analytics, customer insights, inventory management, and more.
              </p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">📊 Sales Analysis</Button>
              <Button variant="outline" size="sm">👥 Customer Insights</Button>
              <Button variant="outline" size="sm">📦 Inventory Check</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderCRM = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Customer Relationship Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">Recent Leads</h3>
              <div className="space-y-2">
                {['John Smith - Hot Lead', 'Sarah Johnson - Follow Up', 'Mike Wilson - Qualified'].map((lead, index) => (
                  <div key={index} className="p-2 bg-gray-50 dark:bg-gray-800 rounded text-sm">
                    {lead}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">Pipeline Status</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Prospects</span>
                  <span className="font-medium">45</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Qualified</span>
                  <span className="font-medium">23</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Closed</span>
                  <span className="font-medium">12</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Placeholder render functions for other sections
  const renderCustomers = () => <div className="p-8 text-center text-gray-500">Customer management interface</div>;
  const renderWishlist = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Wishlist</h2>
        <div className="flex items-center space-x-2">
          <select className="px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm">
            <option>All Items</option>
            <option>In Stock</option>
            <option>Out of Stock</option>
            <option>On Sale</option>
          </select>
          <Button variant="outline" size="sm">
            <Grid3X3 className="w-4 h-4 mr-1" />
            Grid View
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            id: 1,
            name: 'Wireless Noise-Cancelling Headphones',
            price: '$199.99',
            originalPrice: '$249.99',
            discount: '20% OFF',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
            rating: 4.5,
            reviews: 1234,
            inStock: true,
            addedDate: '2024-01-10'
          },
          {
            id: 2,
            name: 'Smart Watch Series 8',
            price: '$299.99',
            originalPrice: '$399.99',
            discount: '25% OFF',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
            rating: 4.8,
            reviews: 856,
            inStock: true,
            addedDate: '2024-01-08'
          },
          {
            id: 3,
            name: 'Bluetooth Speaker Pro',
            price: '$79.99',
            originalPrice: '$99.99',
            discount: '20% OFF',
            image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop',
            rating: 4.3,
            reviews: 567,
            inStock: false,
            addedDate: '2024-01-05'
          },
          {
            id: 4,
            name: 'Gaming Mechanical Keyboard',
            price: '$129.99',
            originalPrice: '$159.99',
            discount: '19% OFF',
            image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=300&fit=crop',
            rating: 4.6,
            reviews: 423,
            inStock: true,
            addedDate: '2024-01-03'
          },
          {
            id: 5,
            name: 'Wireless Charging Pad',
            price: '$39.99',
            originalPrice: '$49.99',
            discount: '20% OFF',
            image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=300&fit=crop',
            rating: 4.2,
            reviews: 789,
            inStock: true,
            addedDate: '2024-01-01'
          },
          {
            id: 6,
            name: 'USB-C Hub Multi-Port',
            price: '$49.99',
            originalPrice: '$69.99',
            discount: '29% OFF',
            image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=300&h=300&fit=crop',
            rating: 4.4,
            reviews: 234,
            inStock: true,
            addedDate: '2023-12-28'
          }
        ].map((item) => (
          <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 right-2 flex flex-col space-y-1">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="w-8 h-8 p-0 bg-white/80 hover:bg-white"
                >
                  <X className="w-4 h-4 text-gray-600" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="w-8 h-8 p-0 bg-white/80 hover:bg-white"
                >
                  <Eye className="w-4 h-4 text-gray-600" />
                </Button>
              </div>
              {item.discount && (
                <div className="absolute top-2 left-2">
                  <Badge className="bg-red-500 text-white">
                    {item.discount}
                  </Badge>
                </div>
              )}
              {!item.inStock && (
                <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
                  <Badge variant="secondary" className="text-gray-800">
                    Out of Stock
                  </Badge>
                </div>
              )}
            </div>
            
            <CardContent className="p-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2">
                  {item.name}
                </h3>
                
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(item.rating) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {item.rating} ({item.reviews})
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-lg text-gray-900 dark:text-white">
                    {item.price}
                  </span>
                  {item.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      {item.originalPrice}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>Added {item.addedDate}</span>
                  <div className="flex items-center">
                    <Heart className="w-4 h-4 mr-1" />
                    <span>Saved</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 space-y-2">
                <div className="flex space-x-2">
                  <Button 
                    className="flex-1" 
                    disabled={!item.inStock}
                    style={{
                      backgroundColor: item.inStock ? 'var(--primary-color)' : '',
                      borderColor: item.inStock ? 'var(--primary-color)' : '',
                      opacity: item.inStock ? 1 : 0.5
                    }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled={!item.inStock}
                    className="px-3"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  disabled={!item.inStock}
                >
                  <RefreshCw className="w-4 h-4 mr-1" />
                  Quick Buy
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Wishlist Summary */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Items: <span className="font-semibold">6</span>
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Value: <span className="font-semibold">$799.94</span>
              </p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <ShoppingCart className="w-4 h-4 mr-1" />
                Add All to Cart
              </Button>
              <Button variant="outline" size="sm">
                <X className="w-4 h-4 mr-1" />
                Clear Wishlist
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
  const renderReviews = () => <div className="p-8 text-center text-gray-500">Reviews and ratings</div>;
  const renderPayments = () => <div className="p-8 text-center text-gray-500">Payment processing</div>;
  const renderInvoicing = () => <div className="p-8 text-center text-gray-500">Invoicing system</div>;
  const renderCalendar = () => <div className="p-8 text-center text-gray-500">Calendar and scheduling</div>;
  const renderEmailMarketing = () => <div className="p-8 text-center text-gray-500">Email marketing campaigns</div>;
  const renderPOS = () => <div className="p-8 text-center text-gray-500">Point of Sale system</div>;
  const renderServices = () => <div className="p-8 text-center text-gray-500">Service management</div>;
  const renderAppointments = () => <div className="p-8 text-center text-gray-500">Appointment scheduling</div>;
  const renderServiceRecords = () => <div className="p-8 text-center text-gray-500">Service history records</div>;
  const renderBilling = () => <div className="p-8 text-center text-gray-500">Billing and invoicing</div>;
  const renderListings = () => <div className="p-8 text-center text-gray-500">Business directory listings</div>;
  const renderLocalBusiness = () => <div className="p-8 text-center text-gray-500">Local business directory</div>;
  const renderClaims = () => <div className="p-8 text-center text-gray-500">Business claim management</div>;
  const renderCommission = () => <div className="p-8 text-center text-gray-500">Commission tracking</div>;
  const renderAutoblog = () => <div className="p-8 text-center text-gray-500">Automated blog content</div>;
  const renderSEO = () => <div className="p-8 text-center text-gray-500">SEO tools and analytics</div>;
  const renderContentLibrary = () => <div className="p-8 text-center text-gray-500">Content management library</div>;
  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h2>
        <Button variant="outline" className="flex items-center">
          <Eye className="w-4 h-4 mr-1" />
          Preview Public Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Picture & Basic Info */}
        <Card className="lg:col-span-1">
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <div className="relative inline-block">
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <User className="w-12 h-12 text-gray-400" />
                </div>
                <Button 
                  size="sm" 
                  className="absolute bottom-0 right-0 rounded-full w-8 h-8 p-0"
                  style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">John Doe</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Customer since Jan 2024</p>
                <Badge className="mt-2" style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                  Premium Member
                </Badge>
              </div>
              
              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                <p>📧 john.doe@example.com</p>
                <p>📱 +1 (555) 123-4567</p>
                <p>📍 New York, NY</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  First Name
                </label>
                <input 
                  type="text" 
                  value="John"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Last Name
                </label>
                <input 
                  type="text" 
                  value="Doe"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Address
                </label>
                <input 
                  type="email" 
                  value="john.doe@example.com"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Phone Number
                </label>
                <input 
                  type="tel" 
                  value="+1 (555) 123-4567"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Date of Birth
                </label>
                <input 
                  type="date" 
                  value="1990-01-15"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Gender
                </label>
                <select className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Non-binary</option>
                  <option>Prefer not to say</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Bio
              </label>
              <textarea 
                rows={3}
                placeholder="Tell us about yourself..."
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg"
              />
            </div>
            
            <div className="flex space-x-2">
              <Button style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                <CheckCircle className="w-4 h-4 mr-1" />
                Save Changes
              </Button>
              <Button variant="outline">
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Account Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Account Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">23</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Orders</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">$2,847.99</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Spent</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">156</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Items Purchased</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">4.8</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Avg. Rating Given</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
  const renderAddresses = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Addresses</h2>
        <Button style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
          <MapPin className="w-4 h-4 mr-1" />
          Add New Address
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            id: 1,
            type: 'Home',
            name: 'John Doe',
            address: '123 Main Street',
            city: 'New York',
            state: 'NY',
            zip: '10001',
            country: 'United States',
            phone: '+1 (555) 123-4567',
            isDefault: true
          },
          {
            id: 2,
            type: 'Work',
            name: 'John Doe',
            address: '456 Business Ave, Suite 200',
            city: 'New York',
            state: 'NY',
            zip: '10002',
            country: 'United States',
            phone: '+1 (555) 987-6543',
            isDefault: false
          },
          {
            id: 3,
            type: 'Other',
            name: 'Jane Doe',
            address: '789 Family Street',
            city: 'Brooklyn',
            state: 'NY',
            zip: '11201',
            country: 'United States',
            phone: '+1 (555) 456-7890',
            isDefault: false
          }
        ].map((address) => (
          <Card key={address.id} className="relative">
            {address.isDefault && (
              <div className="absolute top-3 right-3">
                <Badge style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                  Default
                </Badge>
              </div>
            )}
            
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-gray-500" />
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {address.type}
                  </span>
                </div>
                
                <div className="space-y-1 text-sm">
                  <p className="font-medium text-gray-900 dark:text-white">
                    {address.name}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {address.address}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {address.city}, {address.state} {address.zip}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {address.country}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {address.phone}
                  </p>
                </div>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" className="flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                {!address.isDefault && (
                  <Button variant="outline" size="sm" className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Set as Default
                  </Button>
                )}
                <Button variant="outline" size="sm" className="flex items-center text-red-600 hover:text-red-700">
                  <X className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add New Address Form */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Address</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Address Type
              </label>
              <select className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg">
                <option>Home</option>
                <option>Work</option>
                <option>Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Full Name
              </label>
              <input 
                type="text" 
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                placeholder="Enter full name"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Street Address
              </label>
              <input 
                type="text" 
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                placeholder="Enter street address"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                City
              </label>
              <input 
                type="text" 
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                placeholder="Enter city"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                State/Province
              </label>
              <input 
                type="text" 
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                placeholder="Enter state/province"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                ZIP/Postal Code
              </label>
              <input 
                type="text" 
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                placeholder="Enter ZIP code"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Country
              </label>
              <select className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg">
                <option>United States</option>
                <option>Canada</option>
                <option>United Kingdom</option>
                <option>Australia</option>
                <option>Germany</option>
                <option>France</option>
                <option>Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Phone Number
              </label>
              <input 
                type="tel" 
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                placeholder="Enter phone number"
              />
            </div>
            
            <div>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Set as default address
                </span>
              </label>
            </div>
          </div>
          
          <div className="mt-6 flex space-x-2">
            <Button style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
              <CheckCircle className="w-4 h-4 mr-1" />
              Save Address
            </Button>
            <Button variant="outline">
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
  const renderPaymentMethods = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Payment Methods</h2>
        <Button style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
          <Plus className="w-4 h-4 mr-1" />
          Add New Payment Method
        </Button>
      </div>

      {/* Saved Cards */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Saved Cards
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              id: 1,
              type: 'Visa',
              last4: '4242',
              expiry: '12/25',
              name: 'John Doe',
              isDefault: true,
              brand: 'visa'
            },
            {
              id: 2,
              type: 'Mastercard',
              last4: '5555',
              expiry: '08/26',
              name: 'John Doe',
              isDefault: false,
              brand: 'mastercard'
            },
            {
              id: 3,
              type: 'American Express',
              last4: '0005',
              expiry: '03/27',
              name: 'John Doe',
              isDefault: false,
              brand: 'amex'
            }
          ].map((card) => (
            <div key={card.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {card.type} •••• {card.last4}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Expires {card.expiry} • {card.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {card.isDefault && (
                  <Badge style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
                    Default
                  </Badge>
                )}
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                {!card.isDefault && (
                  <Button variant="outline" size="sm">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Set Default
                  </Button>
                )}
                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                  <X className="w-4 h-4 mr-1" />
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* PayPal & Digital Wallets */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Wallet className="w-5 h-5 mr-2" />
            Digital Wallets
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              id: 1,
              type: 'PayPal',
              email: 'john.doe@example.com',
              connected: true,
              isDefault: false
            },
            {
              id: 2,
              type: 'Apple Pay',
              device: 'iPhone 12 Pro',
              connected: true,
              isDefault: false
            },
            {
              id: 3,
              type: 'Google Pay',
              account: 'john.doe@gmail.com',
              connected: false,
              isDefault: false
            }
          ].map((wallet) => (
            <div key={wallet.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {wallet.type}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {wallet.email || wallet.device || wallet.account}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {wallet.connected ? (
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400">
                    Connected
                  </Badge>
                ) : (
                  <Badge variant="secondary">
                    Not Connected
                  </Badge>
                )}
                {wallet.connected && !wallet.isDefault && (
                  <Button variant="outline" size="sm">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Set Default
                  </Button>
                )}
                <Button variant="outline" size="sm">
                  {wallet.connected ? 'Disconnect' : 'Connect'}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Add New Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Payment Method Type
              </label>
              <select className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg">
                <option>Credit/Debit Card</option>
                <option>PayPal</option>
                <option>Bank Account</option>
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Card Number
                </label>
                <input 
                  type="text" 
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Cardholder Name
                </label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Expiry Date
                </label>
                <input 
                  type="text" 
                  placeholder="MM/YY"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  CVV
                </label>
                <input 
                  type="text" 
                  placeholder="123"
                  className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <input type="checkbox" className="rounded" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Set as default payment method
              </span>
            </div>
            
            <div className="flex space-x-2">
              <Button style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                <Plus className="w-4 h-4 mr-1" />
                Add Payment Method
              </Button>
              <Button variant="outline">
                Cancel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Payment Security
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Purchase Protection</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">All transactions are protected by SSL encryption</p>
              </div>
              <Badge className="bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400">
                <Shield className="w-3 h-3 mr-1" />
                Enabled
              </Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Transaction Notifications</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Get notified of all payment activities</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
  const renderNotifications = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Notification Settings</h2>
        <Button variant="outline" className="flex items-center">
          <CheckCircle className="w-4 h-4 mr-1" />
          Save All Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Email Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Email Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { id: 'order-updates', label: 'Order Updates', desc: 'Shipping, delivery, and order status changes', enabled: true },
              { id: 'promotions', label: 'Promotions & Deals', desc: 'Special offers and sales notifications', enabled: true },
              { id: 'new-products', label: 'New Products', desc: 'Notifications about new arrivals', enabled: false },
              { id: 'price-drops', label: 'Price Drops', desc: 'When items in your wishlist go on sale', enabled: true },
              { id: 'restock', label: 'Restock Alerts', desc: 'When out-of-stock items become available', enabled: true },
              { id: 'reviews', label: 'Review Reminders', desc: 'Reminders to review your purchases', enabled: false },
              { id: 'newsletters', label: 'Newsletter', desc: 'Weekly newsletter with tips and updates', enabled: true }
            ].map((notification) => (
              <div key={notification.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{notification.label}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{notification.desc}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    defaultChecked={notification.enabled}
                    className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* SMS Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageSquare className="w-5 h-5 mr-2" />
              SMS Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { id: 'sms-orders', label: 'Order Updates', desc: 'Critical order status changes only', enabled: true },
              { id: 'sms-delivery', label: 'Delivery Notifications', desc: 'When your package is out for delivery', enabled: true },
              { id: 'sms-security', label: 'Security Alerts', desc: 'Account security and login notifications', enabled: true },
              { id: 'sms-promotions', label: 'Flash Sales', desc: 'Time-sensitive deals and promotions', enabled: false }
            ].map((notification) => (
              <div key={notification.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{notification.label}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{notification.desc}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    defaultChecked={notification.enabled}
                    className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Push Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Globe className="w-5 h-5 mr-2" />
            Push Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { id: 'push-orders', label: 'Order Updates', desc: 'Real-time order status changes', enabled: true },
              { id: 'push-chat', label: 'Customer Support', desc: 'Messages from support team', enabled: true },
              { id: 'push-wishlist', label: 'Wishlist Updates', desc: 'Price changes and stock alerts', enabled: false },
              { id: 'push-recommendations', label: 'Product Recommendations', desc: 'Personalized product suggestions', enabled: false }
            ].map((notification) => (
              <div key={notification.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{notification.label}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{notification.desc}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    defaultChecked={notification.enabled}
                    className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notification History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Recent Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { 
                id: 1, 
                type: 'order', 
                title: 'Order #ORD-2024-001 has been delivered', 
                desc: 'Your package was delivered to 123 Main Street', 
                time: '2 hours ago',
                read: false
              },
              { 
                id: 2, 
                type: 'promotion', 
                title: 'Flash Sale: 50% off Electronics', 
                desc: 'Limited time offer on selected electronics items', 
                time: '4 hours ago',
                read: true
              },
              { 
                id: 3, 
                type: 'restock', 
                title: 'Item back in stock: Wireless Headphones', 
                desc: 'An item from your wishlist is now available', 
                time: '1 day ago',
                read: true
              },
              { 
                id: 4, 
                type: 'security', 
                title: 'New login detected', 
                desc: 'Someone signed in to your account from New York', 
                time: '2 days ago',
                read: true
              }
            ].map((notification) => (
              <div key={notification.id} className={`flex items-start space-x-3 p-3 rounded-lg ${
                !notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-gray-50 dark:bg-gray-800'
              }`}>
                <div className={`w-2 h-2 mt-2 rounded-full ${
                  !notification.read ? 'bg-blue-500' : 'bg-gray-300'
                }`} />
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{notification.title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{notification.desc}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{notification.time}</p>
                </div>
                <Button variant="ghost" size="sm">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <Button variant="outline" size="sm">
              View All Notifications
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
  const renderSecurity = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Security Settings</h2>
        <div className="flex items-center space-x-2">
          <Badge className="bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400">
            <Shield className="w-3 h-3 mr-1" />
            Secure
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Password & Authentication */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Password & Authentication
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Password</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Last changed 30 days ago</p>
                </div>
                <Button variant="outline" size="sm">
                  Change Password
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400">
                    Enabled
                  </Badge>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Backup Codes</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Recovery codes for account access</p>
                </div>
                <Button variant="outline" size="sm">
                  View Codes
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="w-5 h-5 mr-2" />
              Account Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Email Verification</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">john.doe@example.com</p>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400">
                  Verified
                </Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Phone Verification</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400">
                  Verified
                </Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Account Recovery</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Recovery email configured</p>
                </div>
                <Button variant="outline" size="sm">
                  Update
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Login Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="w-5 h-5 mr-2" />
            Recent Login Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { 
                id: 1, 
                device: 'Chrome on Windows', 
                location: 'New York, NY', 
                time: '2 hours ago', 
                current: true,
                ip: '192.168.1.100'
              },
              { 
                id: 2, 
                device: 'iPhone Safari', 
                location: 'New York, NY', 
                time: '1 day ago', 
                current: false,
                ip: '192.168.1.101'
              },
              { 
                id: 3, 
                device: 'Chrome on MacOS', 
                location: 'Brooklyn, NY', 
                time: '3 days ago', 
                current: false,
                ip: '192.168.1.102'
              },
              { 
                id: 4, 
                device: 'Firefox on Windows', 
                location: 'Manhattan, NY', 
                time: '1 week ago', 
                current: false,
                ip: '192.168.1.103'
              }
            ].map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    session.current ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {session.device}
                      {session.current && <span className="ml-2 text-xs text-green-600">(Current)</span>}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {session.location} • {session.time}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      IP: {session.ip}
                    </p>
                  </div>
                </div>
                {!session.current && (
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <XCircle className="w-4 h-4 mr-1" />
                    Revoke
                  </Button>
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <Button variant="outline" size="sm">
              View All Sessions
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Eye className="w-5 h-5 mr-2" />
            Privacy Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { 
                id: 'profile-visibility', 
                label: 'Profile Visibility', 
                desc: 'Control who can see your profile information', 
                value: 'Private',
                enabled: false
              },
              { 
                id: 'order-history', 
                label: 'Order History Privacy', 
                desc: 'Keep your purchase history private', 
                value: 'Private',
                enabled: true
              },
              { 
                id: 'activity-tracking', 
                label: 'Activity Tracking', 
                desc: 'Allow tracking for personalized recommendations', 
                value: 'Enabled',
                enabled: true
              },
              { 
                id: 'data-sharing', 
                label: 'Data Sharing', 
                desc: 'Share anonymous data to improve services', 
                value: 'Disabled',
                enabled: false
              }
            ].map((setting) => (
              <div key={setting.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{setting.label}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{setting.desc}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">{setting.value}</span>
                  <input 
                    type="checkbox" 
                    defaultChecked={setting.enabled}
                    className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Account Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center text-red-600">
            <AlertCircle className="w-5 h-5 mr-2" />
            Account Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div>
                <p className="font-medium text-red-900 dark:text-red-400">Download Account Data</p>
                <p className="text-sm text-red-700 dark:text-red-500">Export all your personal data</p>
              </div>
              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                Download
              </Button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div>
                <p className="font-medium text-red-900 dark:text-red-400">Delete Account</p>
                <p className="text-sm text-red-700 dark:text-red-500">Permanently delete your account and all data</p>
              </div>
              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                Delete Account
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
  
  const renderHelpSupport = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Help & Support</h2>
        <Button style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
          <Plus className="w-4 h-4 mr-1" />
          New Support Ticket
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submit Support Ticket */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Submit Support Ticket
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Subject
              </label>
              <input 
                type="text" 
                placeholder="Brief description of your issue"
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category
              </label>
              <select className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg">
                <option>Order Issues</option>
                <option>Payment Problems</option>
                <option>Account Issues</option>
                <option>Technical Support</option>
                <option>Product Questions</option>
                <option>Returns & Refunds</option>
                <option>Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Priority
              </label>
              <select className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea 
                rows={4}
                placeholder="Please describe your issue in detail..."
                className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg"
              />
            </div>
            
            <div className="flex space-x-2">
              <Button style={{ backgroundColor: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}>
                <Send className="w-4 h-4 mr-1" />
                Submit Ticket
              </Button>
              <Button variant="outline">
                <Paperclip className="w-4 h-4 mr-1" />
                Attach Files
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Zap className="w-5 h-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { icon: MessageCircle, label: 'Live Chat', desc: 'Chat with support agent', available: true },
              { icon: Phone, label: 'Phone Support', desc: 'Call us at 1-800-AVEENIX', available: true },
              { icon: Mail, label: 'Email Support', desc: 'Send us an email', available: true },
              { icon: Video, label: 'Video Call', desc: 'Schedule a video call', available: false },
              { icon: Book, label: 'Knowledge Base', desc: 'Browse help articles', available: true }
            ].map((action) => (
              <div key={action.label} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <action.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{action.label}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{action.desc}</p>
                  </div>
                </div>
                <Button 
                  variant={action.available ? "outline" : "ghost"} 
                  size="sm"
                  disabled={!action.available}
                >
                  {action.available ? 'Start' : 'Unavailable'}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Support Ticket History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <History className="w-5 h-5 mr-2" />
            Support Ticket History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                id: 'TKT-2024-001',
                subject: 'Order delivery issue',
                status: 'resolved',
                priority: 'high',
                created: '2024-01-15',
                updated: '2024-01-16',
                category: 'Order Issues'
              },
              {
                id: 'TKT-2024-002',
                subject: 'Payment not processed',
                status: 'in-progress',
                priority: 'medium',
                created: '2024-01-10',
                updated: '2024-01-12',
                category: 'Payment Problems'
              },
              {
                id: 'TKT-2024-003',
                subject: 'Account login problems',
                status: 'pending',
                priority: 'low',
                created: '2024-01-08',
                updated: '2024-01-08',
                category: 'Account Issues'
              }
            ].map((ticket) => (
              <div key={ticket.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-gray-900 dark:text-white">{ticket.id}</span>
                    <Badge 
                      className={`${
                        ticket.status === 'resolved' ? 'bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400' :
                        ticket.status === 'in-progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-800/20 dark:text-blue-400' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-800/20 dark:text-gray-400'
                      }`}
                    >
                      {ticket.status}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {ticket.priority}
                    </Badge>
                  </div>
                  <p className="text-gray-900 dark:text-white font-medium">{ticket.subject}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {ticket.category} • Created: {ticket.created} • Updated: {ticket.updated}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Reply
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <Button variant="outline" size="sm">
              View All Tickets
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <HelpCircle className="w-5 h-5 mr-2" />
            Frequently Asked Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                question: 'How do I track my order?',
                answer: 'You can track your order by going to My Orders section and clicking on the order details.'
              },
              {
                question: 'What is your return policy?',
                answer: 'We accept returns within 30 days of purchase. Items must be in original condition.'
              },
              {
                question: 'How do I change my shipping address?',
                answer: 'You can update your shipping address in the Addresses section of your account.'
              },
              {
                question: 'How do I cancel my order?',
                answer: 'Orders can be cancelled within 2 hours of placement. Contact support for assistance.'
              }
            ].map((faq, index) => (
              <details key={index} className="group">
                <summary className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
                  <span className="font-medium text-gray-900 dark:text-white">{faq.question}</span>
                  <ChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="p-3 text-sm text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-900 rounded-lg mt-1">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <Button variant="outline" size="sm">
              <Book className="w-4 h-4 mr-1" />
              Browse Knowledge Base
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
  
  const renderSystemAdmin = () => <div className="p-8 text-center text-gray-500">System administration</div>;
  const renderDatabase = () => <div className="p-8 text-center text-gray-500">Database management</div>;
  const renderUserManagement = () => <div className="p-8 text-center text-gray-500">User management system</div>;
  const renderModuleManagement = () => <div className="p-8 text-center text-gray-500">Module management</div>;
  const renderSystemLogs = () => <div className="p-8 text-center text-gray-500">System logs and monitoring</div>;
  const renderPlatformSettings = () => <div className="p-8 text-center text-gray-500">Platform configuration</div>;
  const renderGeneralSettings = () => {
    const currentTheme = theme || 'light';
    const currentLayout = dashboardLayout || 'default';
    const currentAutoRefresh = autoRefresh || false;
    const currentRefreshInterval = refreshInterval || 30000;
    
    return (
      <div className="p-8 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">General Settings</h2>
          
          {/* View Settings */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LayoutDashboard className="w-5 h-5" />
                View Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Dashboard Layout */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Dashboard Layout
                  </label>
                  <select
                    value={currentLayout}
                    onChange={(e) => setDashboardLayout && setDashboardLayout(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="default">Default Layout</option>
                    <option value="compact">Compact Layout</option>
                    <option value="expanded">Expanded Layout</option>
                    <option value="minimal">Minimal Layout</option>
                  </select>
                </div>

                {/* Auto-refresh */}
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Auto-refresh Data
                    </label>
                    <button
                      onClick={() => setAutoRefresh && setAutoRefresh(!currentAutoRefresh)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        currentAutoRefresh 
                          ? "bg-blue-600 hover:bg-blue-700" 
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        currentAutoRefresh ? "translate-x-6" : "translate-x-1"
                      }`} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Automatically refresh dashboard data
                  </p>
                </div>

                {/* Refresh Interval */}
                {currentAutoRefresh && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Refresh Interval
                    </label>
                    <select
                      value={currentRefreshInterval}
                      onChange={(e) => setRefreshInterval && setRefreshInterval(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value={15000}>15 seconds</option>
                      <option value={30000}>30 seconds</option>
                      <option value={60000}>1 minute</option>
                      <option value={300000}>5 minutes</option>
                    </select>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Theme Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Theme Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Dark Mode Toggle */}
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Dark Mode
                    </label>
                    <button
                      onClick={() => setTheme && setTheme(currentTheme === "dark" ? "light" : "dark")}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        currentTheme === "dark" 
                          ? "bg-yellow-500 hover:bg-yellow-600" 
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        currentTheme === "dark" ? "translate-x-6" : "translate-x-1"
                      }`} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Toggle between light and dark theme
                  </p>
                </div>

                {/* Color Theme Display */}
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Color Theme
                    </label>
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-6 h-6 rounded-lg flex items-center justify-center shadow-sm"
                        style={{ backgroundColor: 'var(--primary-color)' }}
                      >
                        <Palette className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                        Current Theme
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Color theme is managed through the top navigation
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };
  const renderLanguage = () => <div className="p-8 text-center text-gray-500">Language and region settings</div>;
  const renderNotificationSettings = () => <div className="p-8 text-center text-gray-500">Notification preferences</div>;
  const renderPrivacy = () => <div className="p-8 text-center text-gray-500">Privacy settings</div>;
  
  const renderSessionManagement = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Session & Device Management</h2>
        <Button 
          variant="outline" 
          className="text-red-600 hover:text-red-700"
          onClick={() => {
            // This would handle logout from all devices
            console.log('Logging out from all devices...');
          }}
        >
          <LogOut className="w-4 h-4 mr-1" />
          Logout All Devices
        </Button>
      </div>

      {/* Current Session Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Monitor className="w-5 h-5 mr-2" />
            Current Session
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <div>
                  <p className="font-medium text-green-900 dark:text-green-400">Active Session</p>
                  <p className="text-sm text-green-700 dark:text-green-500">
                    Chrome on Windows • New York, NY • Started 3 hours ago
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400">
                    IP: 192.168.1.100 • Session ID: sess_abc123xyz
                  </p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400">
                Current
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Session Duration</p>
                <p className="font-medium text-gray-900 dark:text-white">3 hours 24 minutes</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Last Activity</p>
                <p className="font-medium text-gray-900 dark:text-white">2 minutes ago</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Auto Logout</p>
                <p className="font-medium text-gray-900 dark:text-white">30 minutes inactive</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* All Active Sessions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Smartphone className="w-5 h-5 mr-2" />
            All Active Sessions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { 
                id: 1, 
                device: 'Chrome on Windows', 
                location: 'New York, NY', 
                time: '3 hours ago', 
                current: true,
                ip: '192.168.1.100',
                sessionId: 'sess_abc123xyz'
              },
              { 
                id: 2, 
                device: 'iPhone Safari', 
                location: 'New York, NY', 
                time: '1 day ago', 
                current: false,
                ip: '192.168.1.101',
                sessionId: 'sess_def456uvw'
              },
              { 
                id: 3, 
                device: 'Chrome on MacOS', 
                location: 'Brooklyn, NY', 
                time: '3 days ago', 
                current: false,
                ip: '192.168.1.102',
                sessionId: 'sess_ghi789rst'
              }
            ].map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    session.current ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {session.device}
                      {session.current && <span className="ml-2 text-xs text-green-600">(This Device)</span>}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {session.location} • Last active: {session.time}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      IP: {session.ip} • Session: {session.sessionId}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {session.current ? (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400">
                      Current
                    </Badge>
                  ) : (
                    <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                      <XCircle className="w-4 h-4 mr-1" />
                      Revoke
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Session Security
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Auto-logout after inactivity</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Automatically log out after 30 minutes of inactivity</p>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300" />
                <select className="px-2 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded text-sm">
                  <option value="15">15 minutes</option>
                  <option value="30" selected>30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="120">2 hours</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Remember this device</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Stay logged in for 30 days on this device</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Concurrent session limit</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Maximum number of active sessions</p>
              </div>
              <select className="px-2 py-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded text-sm">
                <option value="1">1 session</option>
                <option value="3" selected>3 sessions</option>
                <option value="5">5 sessions</option>
                <option value="unlimited">Unlimited</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Session notifications</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Get notified about new login sessions</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Anti-Phishing Code */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Lock className="w-5 h-5 mr-2" />
            Anti-Phishing Code
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center space-x-2 mb-2">
                <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <p className="font-medium text-blue-900 dark:text-blue-400">Your Anti-Phishing Code</p>
              </div>
              <div className="bg-white dark:bg-gray-700 p-3 rounded border text-center">
                <code className="text-lg font-mono text-gray-900 dark:text-white">SECURE-2024</code>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-500 mt-2">
                This code will appear in all legitimate emails from us. Never trust emails without this code.
              </p>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-1" />
                Generate New Code
              </Button>
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-1" />
                View in Email
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logout Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <LogOut className="w-5 h-5 mr-2" />
            Logout Options
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Logout from this device</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">End current session on this device only</p>
              </div>
              <Button variant="outline" size="sm">
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div>
                <p className="font-medium text-red-900 dark:text-red-400">Logout from all devices</p>
                <p className="text-sm text-red-700 dark:text-red-500">End all active sessions across all devices</p>
              </div>
              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                <LogOut className="w-4 h-4 mr-1" />
                Logout All
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Error state component
  const ErrorState = ({ error, onRetry }: { error: string; onRetry: () => void }) => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center">
        <div className="text-red-500 mb-4">
          <AlertCircle className="w-12 h-12 mx-auto" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Something went wrong
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {error}
        </p>
        <Button onClick={onRetry} className="w-full">
          Try Again
        </Button>
      </div>
    </div>
  );

  // Loading state component
  const LoadingState = () => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
      </div>
    </div>
  );

  // Show error state if there's an error
  if (dataError) {
    return <ErrorState error={dataError} onRetry={() => window.location.reload()} />;
  }

  // Show loading state if data is loading
  if (isDataLoading) {
    return <LoadingState />;
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-white dark:bg-gray-800 shadow-lg transition-all duration-300 flex flex-col`}>
        {/* Sidebar Header */}
        <div className="h-16 px-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          {!sidebarCollapsed && (
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">AVEENIX</span>
            </div>
          )}
          {sidebarCollapsed && (
            <div className="flex items-center justify-center w-full">
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 flex-shrink-0"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>

        {/* Current Role Display */}
        {!sidebarCollapsed && (
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                userRole === 'superadmin' ? 'bg-red-500' :
                userRole === 'admin' ? 'bg-blue-500' :
                userRole === 'vendor' ? 'bg-green-500' :
                userRole === 'customer' ? 'bg-purple-500' :
                'bg-orange-500'
              }`} />
              <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                {userRole} Account
              </span>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-1">
            {!sidebarCollapsed && (
              <div className="mb-4">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Navigation</p>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search navigation... (Ctrl+K)"
                    className="navigation-search w-full pl-10 pr-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}
            {navigationSections.map((section) => (
              <div key={section.id} className="space-y-1">
                {/* Section Header */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSection(section.id)}
                  className={`w-full ${sidebarCollapsed ? 'px-2' : 'justify-between'} text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700`}
                >
                  <div className="flex items-center">
                    <section.icon className="w-4 h-4 mr-2" />
                    {!sidebarCollapsed && (
                      <span className="text-sm font-medium">{section.label}</span>
                    )}
                  </div>
                  {!sidebarCollapsed && (
                    <ChevronDown className={`w-3 h-3 transition-transform ${
                      expandedSections.includes(section.id) ? 'transform rotate-180' : ''
                    }`} />
                  )}
                </Button>

                {/* Section Items */}
                {(sidebarCollapsed || expandedSections.includes(section.id)) && (
                  <div className={`space-y-1 ${!sidebarCollapsed ? 'ml-4' : ''}`}>
                    {section.items.map((item) => (
                      <Button
                        key={item.key}
                        variant={activeTab === item.key ? "default" : "ghost"}
                        size="sm"
                        onClick={() => {
                          // Handle vendor-specific navigation
                          if (item.key === 'products' && userRole === 'vendor') {
                            setLocation('/vendor/products');
                          } else if (item.key === 'upload-product') {
                            setLocation('/vendor/upload');
                          } else if (item.key === 'product-gallery') {
                            setLocation('/vendor/products/listing');
                          } else if (item.key === 'vendor-orders') {
                            setLocation('/vendor/orders');
                          } else if (item.key === 'vendor-analytics') {
                            setLocation('/vendor/analytics');
                          } else if (item.key === 'customers' && userRole === 'vendor') {
                            setLocation('/vendor/customers');
                          } else if (item.key === 'payouts') {
                            setLocation('/vendor/payouts');
                          } else if (item.key === 'reports') {
                            setLocation('/vendor/reports');
                          } else {
                            setActiveTab(item.key);
                          }
                        }}
                        className={`w-full ${sidebarCollapsed ? 'px-2' : 'justify-start'} text-sm`}
                        style={activeTab === item.key ? { 
                          backgroundColor: 'var(--primary-color)', 
                          borderColor: 'var(--primary-color)',
                          color: 'white'
                        } : {}}
                      >
                        <item.icon className="w-3 h-3 mr-2" />
                        {!sidebarCollapsed && item.label}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0" />
            {!sidebarCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">Michael Prasad</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">aveenixz@gmail.com</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between h-16 px-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <Home className="w-4 h-4 text-gray-500" />
                <ChevronRight className="w-4 h-4 text-gray-500" />
                <span className="text-gray-900 dark:text-white capitalize">{activeTab}</span>
              </div>
            </div>
            
            {/* Navigation Search Box */}
            <div className="flex-1 max-w-md mx-4">
              <div className="relative search-container">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search navigation, data, or help..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.trim()) {
                      setShowSearchResults(true);
                      // Simulate search results
                      const results = [
                        { type: 'nav', title: 'Analytics Dashboard', path: 'analytics', icon: 'BarChart3' },
                        { type: 'nav', title: 'Customer Management', path: 'customers', icon: 'Users' },
                        { type: 'nav', title: 'Product Catalog', path: 'products', icon: 'Package' },
                        { type: 'nav', title: 'Order Management', path: 'orders', icon: 'ShoppingCart' },
                        { type: 'nav', title: 'CRM System', path: 'crm', icon: 'Users' },
                        { type: 'nav', title: 'AI Assistant', path: 'ai-assistant', icon: 'Bot' },
                        { type: 'help', title: 'Getting Started Guide', path: 'help', icon: 'HelpCircle' },
                        { type: 'data', title: 'Recent Orders', path: 'orders', icon: 'Clock' },
                        { type: 'data', title: 'Analytics Reports', path: 'analytics', icon: 'TrendingUp' }
                      ].filter(item => 
                        item.title.toLowerCase().includes(e.target.value.toLowerCase()) ||
                        item.path.toLowerCase().includes(e.target.value.toLowerCase())
                      );
                      setSearchResults(results);
                    } else {
                      setShowSearchResults(false);
                      setSearchResults([]);
                    }
                  }}
                  onFocus={() => {
                    if (searchQuery.trim()) {
                      setShowSearchResults(true);
                    }
                  }}
                  className="search-input block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
                
                {/* Search Results Dropdown */}
                {showSearchResults && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
                    <div className="py-2">
                      <div className="px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide border-b border-gray-200 dark:border-gray-700">
                        Search Results ({searchResults.length})
                      </div>
                      {searchResults.map((result, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setActiveTab(result.path);
                            setSearchQuery('');
                            setShowSearchResults(false);
                          }}
                          className="w-full px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-3 group"
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            result.type === 'nav' ? 'bg-blue-100 dark:bg-blue-900/20' :
                            result.type === 'help' ? 'bg-green-100 dark:bg-green-900/20' :
                            'bg-purple-100 dark:bg-purple-900/20'
                          }`}>
                            {result.icon === 'BarChart3' && <BarChart3 className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                            {result.icon === 'Users' && <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                            {result.icon === 'Package' && <Package className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                            {result.icon === 'ShoppingCart' && <ShoppingCart className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                            {result.icon === 'Bot' && <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                            {result.icon === 'HelpCircle' && <HelpCircle className="w-4 h-4 text-green-600 dark:text-green-400" />}
                            {result.icon === 'Clock' && <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
                            {result.icon === 'TrendingUp' && <TrendingUp className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                {result.title}
                              </p>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                result.type === 'nav' ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300' :
                                result.type === 'help' ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300' :
                                'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300'
                              }`}>
                                {result.type === 'nav' ? 'Navigation' : result.type === 'help' ? 'Help' : 'Data'}
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                    
                    {/* Quick Actions */}
                    <div className="border-t border-gray-200 dark:border-gray-700 p-2">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Quick Actions</div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => {
                            setActiveTab('ai-assistant');
                            setSearchQuery('');
                            setShowSearchResults(false);
                          }}
                          className="flex-1 px-3 py-2 text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                        >
                          Ask AI
                        </button>
                        <button
                          onClick={() => {
                            setActiveTab('help-support');
                            setSearchQuery('');
                            setShowSearchResults(false);
                          }}
                          className="flex-1 px-3 py-2 text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                        >
                          Get Help
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative notification-dropdown">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                  <span 
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center text-white animate-pulse"
                    style={{ backgroundColor: 'var(--primary-color)' }}
                  >
                    3
                  </span>
                </button>
                
                {/* Notification Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-gray-900 dark:text-white">Notifications</h3>
                        <Button variant="ghost" size="sm">
                          <Check className="w-4 h-4 mr-1" />
                          Mark All Read
                        </Button>
                      </div>
                    </div>
                    
                    <div className="max-h-64 overflow-y-auto">
                      {[
                        {
                          id: 1,
                          type: 'success',
                          title: 'Order Completed',
                          message: 'Order #12345 has been successfully processed',
                          time: '2 minutes ago',
                          unread: true
                        },
                        {
                          id: 2,
                          type: 'warning',
                          title: 'Low Stock Alert',
                          message: 'Product inventory is running low',
                          time: '15 minutes ago',
                          unread: true
                        },
                        {
                          id: 3,
                          type: 'info',
                          title: 'System Update',
                          message: 'New features have been deployed',
                          time: '1 hour ago',
                          unread: false
                        }
                      ].map((notification) => (
                        <div key={notification.id} className={`p-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                          notification.unread ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                        }`}>
                          <div className="flex items-start space-x-3">
                            <div className={`w-2 h-2 mt-2 rounded-full ${
                              notification.type === 'success' ? 'bg-green-500' :
                              notification.type === 'warning' ? 'bg-yellow-500' :
                              'bg-blue-500'
                            } ${notification.unread ? 'animate-pulse' : ''}`} />
                            <div className="flex-1">
                              <p className="font-medium text-gray-900 dark:text-white text-sm">
                                {notification.title}
                              </p>
                              <p className="text-gray-600 dark:text-gray-400 text-xs">
                                {notification.message}
                              </p>
                              <p className="text-gray-500 dark:text-gray-500 text-xs mt-1">
                                {notification.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="p-3 border-t border-gray-200 dark:border-gray-700">
                      <Button variant="ghost" size="sm" className="w-full">
                        View All Notifications
                      </Button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Role Switching Dropdown */}
              <div className="relative role-dropdown">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowRoleMenu(!showRoleMenu)}
                  className="flex items-center"
                >
                  <div 
                    className="w-2 h-2 rounded-full mr-2"
                    style={{ backgroundColor: 'var(--primary-color)' }}
                  />
                  {userRole === 'superadmin' ? 'Superadmin' : 
                   userRole === 'admin' ? 'Admin' : 
                   userRole === 'business' ? 'Business' : 
                   userRole === 'vendor' ? 'Vendor' : 'Customer'}
                  <ChevronDown className="w-3 h-3 ml-1" />
                </Button>
                
                {showRoleMenu && (
                  <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
                    <div className="py-2">
                      {[
                        { role: 'superadmin', label: 'Superadmin' },
                        { role: 'admin', label: 'Admin' },
                        { role: 'business', label: 'Business' },
                        { role: 'vendor', label: 'Vendor' },
                        { role: 'customer', label: 'Customer' }
                      ].map((roleInfo) => (
                        <button
                          key={roleInfo.role}
                          onClick={() => {
                            setUserRole(roleInfo.role as any);
                            setShowRoleMenu(false);
                          }}
                          className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 ${
                            userRole === roleInfo.role 
                              ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white' 
                              : 'text-gray-700 dark:text-gray-200'
                          }`}
                        >
                          <div className="flex items-center">
                            <div 
                              className="w-2 h-2 rounded-full mr-2"
                              style={{ backgroundColor: 'var(--primary-color)' }}
                            />
                            {roleInfo.label}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-2">
                
                {/* Bulk Actions */}
                {selectedItems.length > 0 && (
                  <div className="relative bulk-actions">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setShowBulkActions(!showBulkActions)}
                      className="flex items-center"
                      style={{ color: 'var(--primary-color)', borderColor: 'var(--primary-color)' }}
                    >
                      <Grid3X3 className="w-4 h-4 mr-1" />
                      Bulk Actions ({selectedItems.length})
                      <ChevronDown className="w-3 h-3 ml-1" />
                    </Button>
                    
                    {showBulkActions && (
                      <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
                        <div className="py-2">
                          <button
                            onClick={() => {
                              console.log('Bulk export selected items:', selectedItems);
                              setShowBulkActions(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Upload className="w-4 h-4 inline mr-2" />
                            Export Selected
                          </button>
                          <button
                            onClick={() => {
                              console.log('Bulk delete selected items:', selectedItems);
                              setSelectedItems([]);
                              setShowBulkActions(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <X className="w-4 h-4 inline mr-2" />
                            Delete Selected
                          </button>
                          <button
                            onClick={() => {
                              console.log('Bulk archive selected items:', selectedItems);
                              setShowBulkActions(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Archive className="w-4 h-4 inline mr-2" />
                            Archive Selected
                          </button>
                          <button
                            onClick={() => {
                              setSelectedItems([]);
                              setShowBulkActions(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <CheckCircle className="w-4 h-4 inline mr-2" />
                            Clear Selection
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              </div>
              
              <div className="relative header-dropdown">
                <button
                  onClick={() => setShowHeaderDropdown(!showHeaderDropdown)}
                  className="flex items-center space-x-3 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Michael Prasad</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">aveenixz@gmail.com</p>
                  </div>
                  <ChevronUp className={`w-4 h-4 text-gray-500 transition-transform ${showHeaderDropdown ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Header Dropdown Menu */}
                {showHeaderDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg py-1 z-50">
                    <button
                      onClick={() => {
                        setShowHeaderDropdown(false);
                        setLocation('/');
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                    >
                      <Home className="w-4 h-4" />
                      Back to Store
                    </button>
                    
                    {/* Export Options */}
                    <div className="border-t border-gray-200 dark:border-gray-600 my-1">
                      <button
                        onClick={() => {
                          console.log('Exporting as PDF...');
                          setShowHeaderDropdown(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                      >
                        <FileText className="w-4 h-4" />
                        Export as PDF
                      </button>
                      <button
                        onClick={() => {
                          console.log('Exporting as Excel...');
                          setShowHeaderDropdown(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                      >
                        <Grid3X3 className="w-4 h-4" />
                        Export as Excel
                      </button>
                      <button
                        onClick={() => {
                          console.log('Exporting chart data...');
                          setShowHeaderDropdown(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                      >
                        <BarChart3 className="w-4 h-4" />
                        Export Chart
                      </button>
                    </div>
                    
                    <button
                      onClick={() => {
                        setShowHeaderDropdown(false);
                        setLocation('/');
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {userRole.charAt(0).toUpperCase() + userRole.slice(1)} Account
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {getRoleWelcomeMessage()}
              </p>
            </div>

            {renderContent()}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
              {/* Left side - Legal Links */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <button 
                  onClick={() => setLocation('/terms-of-service')}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-1"
                >
                  <FileText className="w-3 h-3" />
                  Legal Policy
                </button>
                <button 
                  onClick={() => setLocation('/privacy-policy')}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-1"
                >
                  <Shield className="w-3 h-3" />
                  Privacy Policy
                </button>
                <button 
                  onClick={() => setLocation('/returns')}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-1"
                >
                  <Package className="w-3 h-3" />
                  Returns Policy
                </button>
              </div>

              {/* Center - Copyright */}
              <div className="text-sm text-gray-600 dark:text-gray-400 order-first md:order-none">
                © 2025 AVEENIX. All rights reserved.
              </div>

              {/* Right side - More Legal Links */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <button 
                  onClick={() => setLocation('/security-policy')}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-1"
                >
                  <Shield className="w-3 h-3" />
                  Security Policy
                </button>
                <button 
                  onClick={() => setLocation('/seller-policy')}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-1"
                >
                  <User className="w-3 h-3" />
                  Seller Policy
                </button>
                <button 
                  onClick={() => setLocation('/shipping-info')}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center gap-1"
                >
                  <Package className="w-3 h-3" />
                  Shipping Policy
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}