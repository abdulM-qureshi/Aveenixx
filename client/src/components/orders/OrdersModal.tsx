import { useEffect, useRef } from "react";
import { X, Package, Truck, CheckCircle, Clock, MapPin, Phone, Mail, RotateCcw } from "lucide-react";

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const orders = [
  {
    id: "ORD-2024-001",
    date: "2024-01-15",
    status: "delivered",
    total: 1299.99,
    items: 3,
    trackingNumber: "TRK123456789",
    deliveryDate: "2024-01-18",
    image: "/api/placeholder/60/60",
    primaryItem: "iPhone 15 Pro Max"
  },
  {
    id: "ORD-2024-002", 
    date: "2024-01-10",
    status: "shipped",
    total: 899.99,
    items: 2,
    trackingNumber: "TRK987654321",
    estimatedDelivery: "2024-01-20",
    image: "/api/placeholder/60/60",
    primaryItem: "Samsung Galaxy S24"
  },
  {
    id: "ORD-2024-003",
    date: "2024-01-08",
    status: "processing",
    total: 2499.99,
    items: 1,
    trackingNumber: null,
    estimatedDelivery: "2024-01-25",
    image: "/api/placeholder/60/60",
    primaryItem: "MacBook Pro 16\""
  },
  {
    id: "ORD-2024-004",
    date: "2024-01-05",
    status: "cancelled",
    total: 599.99,
    items: 2,
    trackingNumber: null,
    estimatedDelivery: null,
    image: "/api/placeholder/60/60",
    primaryItem: "iPad Air 5th Gen"
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'delivered':
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    case 'shipped':
      return <Truck className="w-5 h-5 text-blue-500" />;
    case 'processing':
      return <Clock className="w-5 h-5 text-yellow-500" />;
    case 'cancelled':
      return <X className="w-5 h-5 text-red-500" />;
    default:
      return <Package className="w-5 h-5 text-gray-500" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'delivered':
      return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100';
    case 'shipped':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100';
    case 'processing':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100';
    case 'cancelled':
      return 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100';
  }
};

export default function OrdersModal({ isOpen, onClose }: OrdersModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close modal
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100]"
      onClick={handleBackdropClick}
    >
      {/* Modal content that fills exact space between header and footer */}
      <div className="fixed top-20 left-0 right-0 bottom-20 flex flex-col bg-white dark:bg-gray-800 border-t-2 border-b-2 border-white dark:border-gray-800" onClick={(e) => e.stopPropagation()}>
        {/* Orders Header */}
        <div className="bg-white dark:bg-gray-800 p-4 shadow-lg border-b border-gray-200 dark:border-gray-600 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Orders</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-1"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Orders List */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  <img
                    src={order.image}
                    alt={order.primaryItem}
                    className="w-16 h-16 object-cover rounded-lg bg-gray-200 dark:bg-gray-600"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                        {order.primaryItem}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                      <span>Order #{order.id}</span>
                      <span>•</span>
                      <span>{new Date(order.date).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{order.items} item{order.items > 1 ? 's' : ''}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(order.status)}
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {order.status === 'delivered' && `Delivered ${new Date(order.deliveryDate!).toLocaleDateString()}`}
                          {order.status === 'shipped' && `Est. delivery ${new Date(order.estimatedDelivery!).toLocaleDateString()}`}
                          {order.status === 'processing' && `Processing - Est. ${new Date(order.estimatedDelivery!).toLocaleDateString()}`}
                          {order.status === 'cancelled' && 'Order cancelled'}
                        </span>
                      </div>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                    
                    {order.trackingNumber && (
                      <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            Tracking: {order.trackingNumber}
                          </span>
                          <div className="flex space-x-2">
                            <button className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
                              Track Package
                            </button>
                            {order.status === 'delivered' && (
                              <button className="text-xs text-green-600 dark:text-green-400 hover:underline">
                                Rate & Review
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-gray-700 p-4 border-t border-gray-200 dark:border-gray-600">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                <Phone className="w-4 h-4" />
                <span>Contact Support</span>
              </button>
              <button className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                <RotateCcw className="w-4 h-4" />
                <span>Return Item</span>
              </button>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {orders.length} orders found
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}