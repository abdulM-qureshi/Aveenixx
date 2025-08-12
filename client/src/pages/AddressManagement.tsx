import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { 
  MapPin, 
  Plus, 
  Edit, 
  Trash2, 
  Star,
  Home,
  Building2,
  Package,
  CheckCircle,
  AlertCircle,
  Loader2,
  Users,
  Clock,
  Globe
} from 'lucide-react';

interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function AddressManagement() {
  const [activeTab, setActiveTab] = useState('all-addresses');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock data for addresses
  const [addresses] = useState<Address[]>([
    {
      id: 'addr-1',
      type: 'home',
      firstName: 'Michael',
      lastName: 'Prasad',
      address1: '123 Main Street',
      address2: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'United States',
      phone: '+1 (555) 123-4567',
      isDefault: true,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z'
    },
    {
      id: 'addr-2',
      type: 'work',
      firstName: 'Michael',
      lastName: 'Prasad',
      company: 'Aveenix Inc.',
      address1: '456 Business Ave',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      country: 'United States',
      phone: '+1 (555) 987-6543',
      isDefault: false,
      createdAt: '2024-01-20T14:30:00Z',
      updatedAt: '2024-01-20T14:30:00Z'
    }
  ]);

  const getAddressTypeIcon = (type: string) => {
    switch (type) {
      case 'home': return Home;
      case 'work': return Building2;
      default: return MapPin;
    }
  };

  const getAddressTypeColor = (type: string) => {
    switch (type) {
      case 'home': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'work': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const stats = [
    { label: 'Total Addresses', value: addresses.length, icon: MapPin, trend: '+12%' },
    { label: 'Default Address', value: addresses.filter(a => a.isDefault).length, icon: Star, trend: '0%' },
    { label: 'Home Addresses', value: addresses.filter(a => a.type === 'home').length, icon: Home, trend: '+5%' },
    { label: 'Work Addresses', value: addresses.filter(a => a.type === 'work').length, icon: Building2, trend: '+8%' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header Banner */}
        <div className="relative mb-8 rounded-xl bg-gradient-to-r from-purple-600 via-purple-700 to-teal-600 p-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg">
                <MapPin className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">Address Management</h1>
                <p className="text-purple-100 text-lg">
                  Manage your shipping and billing addresses with comprehensive tools
                </p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm">{stat.label}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <Icon className="w-6 h-6 text-purple-200 mb-1" />
                        <span className="text-xs text-green-300">{stat.trend}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="all-addresses" className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>All Addresses</span>
            </TabsTrigger>
            <TabsTrigger value="shipping" className="flex items-center space-x-2">
              <Package className="w-4 h-4" />
              <span>Shipping</span>
            </TabsTrigger>
            <TabsTrigger value="billing" className="flex items-center space-x-2">
              <Building2 className="w-4 h-4" />
              <span>Billing</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Settings</span>
            </TabsTrigger>
          </TabsList>

          {/* All Addresses Tab */}
          <TabsContent value="all-addresses" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Address Book</CardTitle>
                  <CardDescription>Manage your saved addresses</CardDescription>
                </div>
                <Button onClick={() => setShowAddForm(true)} className="flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Add Address</span>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {addresses.map((address) => {
                    const TypeIcon = getAddressTypeIcon(address.type);
                    return (
                      <Card key={address.id} className="relative">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <TypeIcon className="w-5 h-5 text-gray-600" />
                              <Badge className={getAddressTypeColor(address.type)}>
                                {address.type}
                              </Badge>
                            </div>
                            {address.isDefault && (
                              <Badge variant="secondary" className="flex items-center space-x-1">
                                <Star className="w-3 h-3" />
                                <span>Default</span>
                              </Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="font-medium">
                              {address.firstName} {address.lastName}
                            </div>
                            {address.company && (
                              <div className="text-sm text-gray-600">{address.company}</div>
                            )}
                            <div className="text-sm text-gray-600">
                              {address.address1}
                              {address.address2 && <br />}
                              {address.address2}
                              <br />
                              {address.city}, {address.state} {address.postalCode}
                              <br />
                              {address.country}
                            </div>
                            {address.phone && (
                              <div className="text-sm text-gray-600">{address.phone}</div>
                            )}
                          </div>
                          <div className="flex items-center justify-between mt-4 pt-4 border-t">
                            <div className="flex space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setEditingAddress(address)}
                              >
                                <Edit className="w-3 h-3 mr-1" />
                                Edit
                              </Button>
                              <Button variant="outline" size="sm">
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                            {!address.isDefault && (
                              <Button variant="ghost" size="sm">
                                <Star className="w-3 h-3 mr-1" />
                                Set Default
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Shipping Tab */}
          <TabsContent value="shipping" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Addresses</CardTitle>
                <CardDescription>Manage addresses for package delivery</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Shipping address management coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Billing Addresses</CardTitle>
                <CardDescription>Manage addresses for billing and invoices</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Billing address management coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Address Settings</CardTitle>
                <CardDescription>Configure address preferences and validation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Auto-validate addresses</Label>
                      <p className="text-sm text-gray-500">Automatically verify addresses when added</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Save delivery instructions</Label>
                      <p className="text-sm text-gray-500">Allow special delivery notes for addresses</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}