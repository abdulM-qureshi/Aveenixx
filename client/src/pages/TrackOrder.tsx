import { useState } from 'react';
import { Package, Truck, CheckCircle, Clock, Search, MapPin, Calendar, User, Phone, Mail, AlertCircle, ExternalLink, Download } from 'lucide-react';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface TrackingEvent {
  id: string;
  date: string;
  time: string;
  status: string;
  location: string;
  description: string;
  completed: boolean;
}

interface TrackingInfo {
  orderNumber: string;
  trackingNumber: string;
  carrier: string;
  status: 'processing' | 'shipped' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'exception';
  estimatedDelivery: string;
  actualDelivery?: string;
  recipientName: string;
  shippingAddress: string;
  events: TrackingEvent[];
  packageInfo: {
    weight: string;
    dimensions: string;
    service: string;
  };
  contact: {
    phone: string;
    email: string;
  };
}

export default function TrackOrder() {
  const [trackingInput, setTrackingInput] = useState('');
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock tracking data - in real app, this would come from API
  const mockTrackingData: { [key: string]: TrackingInfo } = {
    'TRK123456789': {
      orderNumber: 'AVX-2024-001',
      trackingNumber: 'TRK123456789',
      carrier: 'CourierPost',
      status: 'out_for_delivery',
      estimatedDelivery: '2024-07-20',
      recipientName: 'Michael Prasad',
      shippingAddress: '123 Main Street, Auckland 1010, New Zealand',
      events: [
        {
          id: '1',
          date: '2024-07-18',
          time: '08:30',
          status: 'Order Processed',
          location: 'Auckland Distribution Center',
          description: 'Your order has been processed and is ready for shipment',
          completed: true
        },
        {
          id: '2',
          date: '2024-07-18',
          time: '14:20',
          status: 'Package Picked Up',
          location: 'Auckland Fulfillment Center',
          description: 'Package has been picked up by the carrier',
          completed: true
        },
        {
          id: '3',
          date: '2024-07-19',
          time: '09:15',
          status: 'In Transit',
          location: 'Auckland Hub',
          description: 'Package is in transit to destination facility',
          completed: true
        },
        {
          id: '4',
          date: '2024-07-19',
          time: '16:45',
          status: 'Arrived at Facility',
          location: 'Auckland Central Depot',
          description: 'Package has arrived at the destination facility',
          completed: true
        },
        {
          id: '5',
          date: '2024-07-20',
          time: '07:30',
          status: 'Out for Delivery',
          location: 'Auckland Central',
          description: 'Package is out for delivery and will arrive today',
          completed: false
        }
      ],
      packageInfo: {
        weight: '2.1 kg',
        dimensions: '30 x 25 x 10 cm',
        service: 'Express Delivery'
      },
      contact: {
        phone: '0800 AVEENIX',
        email: 'support@aveenix.com'
      }
    }
  };

  const handleTrackPackage = () => {
    if (!trackingInput.trim()) {
      setError('Please enter a tracking number');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      const trackingData = mockTrackingData[trackingInput.toUpperCase()];
      
      if (trackingData) {
        setTrackingInfo(trackingData);
      } else {
        setError('Tracking number not found. Please check your tracking number and try again.');
        setTrackingInfo(null);
      }
      
      setIsLoading(false);
    }, 1500);
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'processing':
      case 'order processed':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'shipped':
      case 'package picked up':
      case 'in transit':
      case 'arrived at facility':
        return <Truck className="w-5 h-5 text-blue-500" />;
      case 'out_for_delivery':
      case 'out for delivery':
        return <Package className="w-5 h-5 text-orange-500" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'exception':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'shipped':
      case 'in_transit':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'out_for_delivery':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'exception':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatStatus = (status: string) => {
    return status.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <MainEcommerceLayout
      title="Track Your Order"
      subtitle="Track your package delivery status and get real-time updates on your shipment"
    >
      {/* Hero Section with Search */}
      <section className="relative py-20 overflow-hidden">
        {/* Background with subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-950/20 dark:via-indigo-950/20 dark:to-purple-950/20"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200/30 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-purple-200/30 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-12 h-12 bg-indigo-200/30 rounded-full animate-pulse delay-500"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6 border border-white/20">
            <Package className="w-10 h-10" style={{ color: 'var(--primary-color)' }} />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Track Your Order
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
            Enter your tracking number below to get real-time updates on your package delivery status
          </p>
          
          {/* Tracking Input */}
          <div className="max-w-md mx-auto">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  type="text"
                  placeholder="Enter tracking number..."
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  className="pl-10 py-3 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleTrackPackage()}
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
              <Button
                onClick={handleTrackPackage}
                disabled={isLoading}
                className="px-6 py-3 text-white font-medium"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                {isLoading ? 'Tracking...' : 'Track'}
              </Button>
            </div>
            
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Try: TRK123456789 for demo tracking
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-8 pb-24">
        {/* Error Alert */}
        {error && (
          <Alert className="mb-6 border-red-200 bg-red-50 dark:bg-red-900/10">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-700 dark:text-red-400">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Tracking Results */}
        {trackingInfo && (
          <div className="space-y-6">
            {/* Status Overview */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold">Package Status</CardTitle>
                  <Badge className={`px-3 py-1 ${getStatusColor(trackingInfo.status)}`}>
                    {formatStatus(trackingInfo.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Package className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <p className="font-medium">Order Number</p>
                        <p className="text-gray-600 dark:text-gray-400">{trackingInfo.orderNumber}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <p className="font-medium">Carrier</p>
                        <p className="text-gray-600 dark:text-gray-400">{trackingInfo.carrier}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <p className="font-medium">Estimated Delivery</p>
                        <p className="text-gray-600 dark:text-gray-400">
                          {new Date(trackingInfo.estimatedDelivery).toLocaleDateString('en-NZ', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <p className="font-medium">Recipient</p>
                        <p className="text-gray-600 dark:text-gray-400">{trackingInfo.recipientName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                      <div>
                        <p className="font-medium">Delivery Address</p>
                        <p className="text-gray-600 dark:text-gray-400">{trackingInfo.shippingAddress}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tracking Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-bold">Tracking History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {trackingInfo.events.map((event, index) => (
                    <div key={event.id} className="flex gap-4 pb-6 last:pb-0">
                      {/* Timeline Line */}
                      {index < trackingInfo.events.length - 1 && (
                        <div className="absolute left-6 top-10 w-0.5 h-16 bg-gray-200 dark:bg-gray-700"></div>
                      )}
                      
                      {/* Status Icon */}
                      <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 ${
                        event.completed 
                          ? 'bg-green-100 border-green-500 dark:bg-green-900/20' 
                          : 'bg-yellow-100 border-yellow-500 dark:bg-yellow-900/20'
                      }`}>
                        {getStatusIcon(event.status)}
                      </div>
                      
                      {/* Event Details */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white">{event.status}</h3>
                          <Badge variant="outline" className="text-xs">
                            {event.date} {event.time}
                          </Badge>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-1">{event.description}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {event.location}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Package Information & Contact */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-bold">Package Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Weight:</span>
                    <span className="font-medium">{trackingInfo.packageInfo.weight}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Dimensions:</span>
                    <span className="font-medium">{trackingInfo.packageInfo.dimensions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Service:</span>
                    <span className="font-medium">{trackingInfo.packageInfo.service}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-bold">Need Help?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                    <div>
                      <p className="font-medium">Call Support</p>
                      <p className="text-gray-600 dark:text-gray-400">{trackingInfo.contact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                    <div>
                      <p className="font-medium">Email Support</p>
                      <p className="text-gray-600 dark:text-gray-400">{trackingInfo.contact.email}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Order
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Receipt
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </MainEcommerceLayout>
  );
}