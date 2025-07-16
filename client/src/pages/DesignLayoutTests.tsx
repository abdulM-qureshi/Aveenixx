import { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Headphones,
  Send,
  Globe,
  CheckCircle,
  ArrowRight,
  Users,
  Award,
  Zap,
  Shield,
  Search,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Star,
  Calendar,
  Building,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';

export default function DesignLayoutTests() {
  const [selectedLayout, setSelectedLayout] = useState('layout1');

  const sampleData = [
    {
      id: 1,
      title: "Premium Support",
      description: "24/7 priority support with dedicated account manager",
      icon: Headphones,
      status: "Active",
      value: "$2,450",
      growth: "+12%",
      date: "2025-01-15"
    },
    {
      id: 2,
      title: "Live Chat",
      description: "Instant messaging with support specialists",
      icon: MessageSquare,
      status: "Available",
      value: "$1,890",
      growth: "+8%",
      date: "2025-01-14"
    },
    {
      id: 3,
      title: "Email Support",
      description: "Professional email assistance within 24 hours",
      icon: Mail,
      status: "Processing",
      value: "$3,200",
      growth: "+15%",
      date: "2025-01-13"
    },
    {
      id: 4,
      title: "Phone Support",
      description: "Direct phone line to our support team",
      icon: Phone,
      status: "Busy",
      value: "$890",
      growth: "-2%",
      date: "2025-01-12"
    }
  ];

  const layouts = [
    { id: 'layout1', name: 'Modern Grid Layout', description: 'Clean cards with subtle shadows' },
    { id: 'layout2', name: 'Compact Table Layout', description: 'Dense information display' },
    { id: 'layout3', name: 'Dashboard Style', description: 'Analytics-focused design' },
    { id: 'layout4', name: 'Minimalist Layout', description: 'Clean and simple approach' },
    { id: 'layout5', name: 'Enterprise Layout', description: 'Professional business design' }
  ];

  const renderLayout1 = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Modern Grid Layout</h2>
          <p className="text-gray-600 dark:text-gray-400">Clean card-based design with subtle shadows</p>
        </div>
        <Button>
          <Send className="w-4 h-4 mr-2" />
          New Action
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {sampleData.map((item) => {
          const IconComponent = item.icon;
          return (
            <Card key={item.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant={item.status === 'Active' ? 'default' : 'secondary'}>
                    {item.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {item.value}
                  </div>
                  <div className={`text-sm font-medium ${item.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {item.growth}
                  </div>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {item.date}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderLayout2 = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Compact Table Layout</h2>
          <p className="text-gray-600 dark:text-gray-400">Dense information display with table structure</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
          <Button size="sm">
            <Send className="w-4 h-4 mr-2" />
            New Action
          </Button>
        </div>
      </div>
      
      <Card className="border-0 shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Service
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Value
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Growth
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {sampleData.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {item.title}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {item.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={item.status === 'Active' ? 'default' : 'secondary'}>
                          {item.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {item.value}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-medium ${item.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                          {item.growth}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {item.date}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderLayout3 = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Style</h2>
          <p className="text-gray-600 dark:text-gray-400">Analytics-focused design with metrics</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-green-600 border-green-200">
            Live
          </Badge>
          <Button>
            <TrendingUp className="w-4 h-4 mr-2" />
            View Analytics
          </Button>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Services</p>
                <p className="text-2xl font-bold">4</p>
              </div>
              <Building className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Total Value</p>
                <p className="text-2xl font-bold">$8,430</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-200" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Active</p>
                <p className="text-2xl font-bold">2</p>
              </div>
              <CheckCircle className="w-8 h-8 text-purple-200" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Avg Growth</p>
                <p className="text-2xl font-bold">+8.25%</p>
              </div>
              <Star className="w-8 h-8 text-orange-200" />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Main Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sampleData.map((item) => {
          const IconComponent = item.icon;
          return (
            <Card key={item.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                    </div>
                  </div>
                  <Badge variant={item.status === 'Active' ? 'default' : 'secondary'}>
                    {item.status}
                  </Badge>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {item.value}
                    </div>
                    <div className={`text-sm font-medium ${item.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {item.growth}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Last updated: {item.date}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderLayout4 = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Minimalist Layout</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Clean and simple approach focusing on content and readability
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto space-y-4">
        {sampleData.map((item) => {
          const IconComponent = item.icon;
          return (
            <div key={item.id} className="group border-l-4 border-blue-500 bg-white dark:bg-gray-800 p-6 hover:shadow-lg transition-all duration-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <IconComponent className="w-8 h-8 text-blue-500" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</div>
                  <div className={`text-sm ${item.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {item.growth}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderLayout5 = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Enterprise Layout</h2>
            <p className="text-gray-600 dark:text-gray-400">Professional business design with structured information</p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="outline">Enterprise</Badge>
            <Button>
              <Building className="w-4 h-4 mr-2" />
              Manage
            </Button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="xl:col-span-2 space-y-6">
          {sampleData.map((item) => {
            const IconComponent = item.icon;
            return (
              <Card key={item.id} className="border border-gray-200 dark:border-gray-700 hover:border-blue-300 transition-colors">
                <CardHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                      </div>
                    </div>
                    <Badge variant={item.status === 'Active' ? 'default' : 'secondary'}>
                      {item.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Value</p>
                      <p className="text-xl font-bold text-gray-900 dark:text-white">{item.value}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Growth</p>
                      <p className={`text-lg font-semibold ${item.growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {item.growth}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
                      <p className="text-sm text-gray-900 dark:text-white">{item.date}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Services</span>
                <span className="font-semibold">4</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Active</span>
                <span className="font-semibold text-green-600">2</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Processing</span>
                <span className="font-semibold text-yellow-600">1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Busy</span>
                <span className="font-semibold text-red-600">1</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="text-sm">
                  <p className="font-medium">Service activated</p>
                  <p className="text-gray-500 dark:text-gray-400">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="text-sm">
                  <p className="font-medium">New inquiry received</p>
                  <p className="text-gray-500 dark:text-gray-400">4 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="text-sm">
                  <p className="font-medium">Status updated</p>
                  <p className="text-gray-500 dark:text-gray-400">6 hours ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderSelectedLayout = () => {
    switch (selectedLayout) {
      case 'layout1': return renderLayout1();
      case 'layout2': return renderLayout2();
      case 'layout3': return renderLayout3();
      case 'layout4': return renderLayout4();
      case 'layout5': return renderLayout5();
      default: return renderLayout1();
    }
  };

  return (
    <MainEcommerceLayout subtitle="Design Layout Tests">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Layout Selector */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Design Layout Options
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Choose from different layout styles for uniform data page design
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2">
            {layouts.map((layout) => (
              <Button
                key={layout.id}
                variant={selectedLayout === layout.id ? 'default' : 'outline'}
                onClick={() => setSelectedLayout(layout.id)}
                className="text-sm"
              >
                {layout.name}
              </Button>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {layouts.find(l => l.id === selectedLayout)?.description}
            </p>
          </div>
        </div>

        {/* Selected Layout */}
        <div className="bg-white dark:bg-gray-900 min-h-screen -mx-4 px-4 py-6">
          {renderSelectedLayout()}
        </div>
      </div>
    </MainEcommerceLayout>
  );
}