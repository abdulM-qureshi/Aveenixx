import { useState, useMemo } from 'react';
import { 
  Bell, 
  Filter, 
  Check, 
  X, 
  Archive, 
  Trash2, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  Star,
  Package,
  Shield,
  Tag,
  Clock,
  ChevronDown,
  Settings
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

interface Notification {
  id: string;
  type: 'order' | 'promotion' | 'security' | 'system' | 'restock' | 'review' | 'payment';
  title: string;
  message: string;
  time: string;
  read: boolean;
  important: boolean;
  actionable: boolean;
  category: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'order',
    title: 'Order #ORD-2024-001 Delivered',
    message: 'Your order containing Wireless Headphones has been successfully delivered to 123 Main Street.',
    time: '2 hours ago',
    read: false,
    important: true,
    actionable: true,
    category: 'Orders'
  },
  {
    id: '2',
    type: 'promotion',
    title: 'Flash Sale: 50% off Electronics',
    message: 'Limited time offer on selected electronics items. Sale ends in 6 hours!',
    time: '4 hours ago',
    read: false,
    important: false,
    actionable: true,
    category: 'Promotions'
  },
  {
    id: '3',
    type: 'restock',
    title: 'Item Back in Stock',
    message: 'Wireless Headphones from your wishlist is now available. Only 5 left in stock!',
    time: '1 day ago',
    read: true,
    important: false,
    actionable: true,
    category: 'Inventory'
  },
  {
    id: '4',
    type: 'security',
    title: 'New Login Detected',
    message: 'Someone signed in to your account from New York, NY. If this wasn\'t you, please secure your account.',
    time: '2 days ago',
    read: false,
    important: true,
    actionable: true,
    category: 'Security'
  },
  {
    id: '5',
    type: 'payment',
    title: 'Payment Confirmation',
    message: 'Payment of $299.99 has been processed for Order #ORD-2024-002.',
    time: '3 days ago',
    read: true,
    important: false,
    actionable: false,
    category: 'Payments'
  },
  {
    id: '6',
    type: 'system',
    title: 'System Maintenance Scheduled',
    message: 'Scheduled maintenance will occur on Sunday, 2:00 AM - 4:00 AM EST. Services may be temporarily unavailable.',
    time: '1 week ago',
    read: true,
    important: false,
    actionable: false,
    category: 'System'
  },
  {
    id: '7',
    type: 'review',
    title: 'Review Your Recent Purchase',
    message: 'How was your experience with the Wireless Headphones? Your feedback helps other customers.',
    time: '1 week ago',
    read: false,
    important: false,
    actionable: true,
    category: 'Reviews'
  }
];

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'order':
      return Package;
    case 'promotion':
      return Tag;
    case 'security':
      return Shield;
    case 'system':
      return Settings;
    case 'restock':
      return Star;
    case 'review':
      return CheckCircle;
    case 'payment':
      return CheckCircle;
    default:
      return Bell;
  }
};

const getNotificationColor = (type: string) => {
  switch (type) {
    case 'order':
      return 'bg-blue-500';
    case 'promotion':
      return 'bg-green-500';
    case 'security':
      return 'bg-red-500';
    case 'system':
      return 'bg-gray-500';
    case 'restock':
      return 'bg-purple-500';
    case 'review':
      return 'bg-yellow-500';
    case 'payment':
      return 'bg-emerald-500';
    default:
      return 'bg-blue-500';
  }
};

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredNotifications = useMemo(() => {
    let filtered = notifications;

    // Type filter
    if (filterType !== 'all') {
      filtered = filtered.filter((notification) => notification.type === filterType);
    }

    // Status filter
    if (filterStatus === 'unread') {
      filtered = filtered.filter((notification) => !notification.read);
    } else if (filterStatus === 'read') {
      filtered = filtered.filter((notification) => notification.read);
    }

    // Sort
    filtered = filtered.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.time).getTime() - new Date(a.time).getTime();
      } else if (sortBy === 'oldest') {
        return new Date(a.time).getTime() - new Date(b.time).getTime();
      } else if (sortBy === 'important') {
        return b.important ? 1 : -1;
      }
      return 0;
    });

    return filtered;
  }, [notifications, filterType, filterStatus, sortBy]);

  const unreadCount = notifications.filter(n => !n.read).length;
  const importantCount = notifications.filter(n => n.important && !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAsUnread = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: false } : n))
    );
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    setSelectedNotifications(prev => prev.filter(selected => selected !== id));
  };

  const handleSelectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([]);
    } else {
      setSelectedNotifications(filteredNotifications.map(n => n.id));
    }
  };

  const handleBulkMarkAsRead = () => {
    setNotifications(prev =>
      prev.map(n => 
        selectedNotifications.includes(n.id) ? { ...n, read: true } : n
      )
    );
    setSelectedNotifications([]);
  };

  const handleBulkDelete = () => {
    setNotifications(prev => 
      prev.filter(n => !selectedNotifications.includes(n.id))
    );
    setSelectedNotifications([]);
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev =>
      prev.map(n => ({ ...n, read: true }))
    );
  };

  return (
    <MainEcommerceLayout 
      subtitle="Notifications"
      showEcommerceActions={false}
      showProductCategories={false}
    >
      <div className="max-w-6xl mx-auto px-2 sm:px-4 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 sm:p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <Bell className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Notifications
                </h1>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                  Manage all your notifications in one place
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Badge variant="secondary" className="text-xs">
                {unreadCount} unread
              </Badge>
              {importantCount > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {importantCount} important
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mb-5 space-y-4">
          {/* Filter Toggle */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                All Notifications
              </h2>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {filteredNotifications.length} of {notifications.length} notifications
              </span>
            </div>
            <div className="flex items-center space-x-2 flex-wrap">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-1 sm:space-x-2 text-sm"
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filters</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </Button>
              <Button
                onClick={handleMarkAllAsRead}
                variant="outline"
                className="flex items-center space-x-1 sm:space-x-2 text-sm"
              >
                <CheckCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Mark All Read</span>
              </Button>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Type
                    </label>
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                        <SelectValue placeholder="All Types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="order">Orders</SelectItem>
                        <SelectItem value="promotion">Promotions</SelectItem>
                        <SelectItem value="security">Security</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                        <SelectItem value="restock">Restock</SelectItem>
                        <SelectItem value="review">Reviews</SelectItem>
                        <SelectItem value="payment">Payments</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Status
                    </label>
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                        <SelectValue placeholder="All Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="unread">Unread</SelectItem>
                        <SelectItem value="read">Read</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Sort By
                    </label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">Newest First</SelectItem>
                        <SelectItem value="oldest">Oldest First</SelectItem>
                        <SelectItem value="important">Important First</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Bulk Actions */}
          {selectedNotifications.length > 0 && (
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {selectedNotifications.length} selected
                  </span>
                  <div className="flex items-center space-x-2">
                    <Button
                      onClick={handleBulkMarkAsRead}
                      variant="outline"
                      size="sm"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Mark as Read
                    </Button>
                    <Button
                      onClick={handleBulkDelete}
                      variant="outline"
                      size="sm"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {/* Select All */}
          <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <input
              type="checkbox"
              checked={selectedNotifications.length === filteredNotifications.length}
              onChange={handleSelectAll}
              className="w-4 h-4 text-blue-600 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 dark:focus:ring-blue-600"
            />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Select All ({filteredNotifications.length})
            </span>
          </div>

          {/* Notifications */}
          {filteredNotifications.map((notification) => {
            const IconComponent = getNotificationIcon(notification.type);
            const isSelected = selectedNotifications.includes(notification.id);
            
            return (
              <Card 
                key={notification.id} 
                className={`transition-all duration-200 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 ${
                  !notification.read ? 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800' : ''
                } ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedNotifications(prev => [...prev, notification.id]);
                        } else {
                          setSelectedNotifications(prev => prev.filter(id => id !== notification.id));
                        }
                      }}
                      className="w-4 h-4 text-blue-600 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded mt-1 focus:ring-blue-500 dark:focus:ring-blue-600"
                    />
                    
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getNotificationColor(notification.type)}`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0 pr-2">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2">
                            <h3 className={`font-medium text-gray-900 dark:text-white ${!notification.read ? 'font-semibold' : ''} truncate`}>
                              {notification.title}
                            </h3>
                            {notification.important && (
                              <Badge variant="destructive" className="text-xs flex-shrink-0">
                                Important
                              </Badge>
                            )}
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center space-x-4 mt-2">
                            <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                              <Clock className="w-4 h-4 mr-1 flex-shrink-0" />
                              {notification.time}
                            </div>
                            <Badge variant="outline" className="text-xs border-gray-300 dark:border-gray-600 flex-shrink-0">
                              {notification.category}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-1 flex-shrink-0">
                          {notification.actionable && (
                            <Button variant="outline" size="sm" className="text-xs px-2 py-1">
                              View
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => notification.read ? handleMarkAsUnread(notification.id) : handleMarkAsRead(notification.id)}
                            className="p-1 h-8 w-8"
                          >
                            {notification.read ? (
                              <Bell className="w-4 h-4" />
                            ) : (
                              <Check className="w-4 h-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteNotification(notification.id)}
                            className="p-1 h-8 w-8"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredNotifications.length === 0 && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
            <CardContent className="p-12 text-center">
              <Bell className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No notifications found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {filterType !== 'all' || filterStatus !== 'all'
                  ? 'Try adjusting your filters.'
                  : 'You\'re all caught up! No notifications to display.'}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </MainEcommerceLayout>
  );
}