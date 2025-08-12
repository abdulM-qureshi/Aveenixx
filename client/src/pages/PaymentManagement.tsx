import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { 
  CreditCard, 
  Plus, 
  Edit, 
  Trash2, 
  Star,
  DollarSign,
  Receipt,
  Clock,
  CheckCircle,
  AlertCircle,
  Building2,
  Smartphone,
  Wallet,
  History,
  Shield
} from 'lucide-react';

interface PaymentMethod {
  id: string;
  type: 'credit_card' | 'debit_card' | 'paypal' | 'bank_account';
  brand?: string;
  last4?: string;
  expiryMonth?: number;
  expiryYear?: number;
  holderName: string;
  isDefault: boolean;
  isExpired: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Transaction {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  description: string;
  paymentMethodId: string;
  createdAt: string;
}

export default function PaymentManagement() {
  const [activeTab, setActiveTab] = useState('payment-methods');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMethod, setEditingMethod] = useState<PaymentMethod | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock data for payment methods
  const [paymentMethods] = useState<PaymentMethod[]>([
    {
      id: 'pm-1',
      type: 'credit_card',
      brand: 'Visa',
      last4: '4242',
      expiryMonth: 12,
      expiryYear: 2026,
      holderName: 'Michael Prasad',
      isDefault: true,
      isExpired: false,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z'
    },
    {
      id: 'pm-2',
      type: 'credit_card',
      brand: 'Mastercard',
      last4: '8888',
      expiryMonth: 8,
      expiryYear: 2025,
      holderName: 'Michael Prasad',
      isDefault: false,
      isExpired: false,
      createdAt: '2024-01-20T14:30:00Z',
      updatedAt: '2024-01-20T14:30:00Z'
    },
    {
      id: 'pm-3',
      type: 'paypal',
      holderName: 'aveenixz@gmail.com',
      isDefault: false,
      isExpired: false,
      createdAt: '2024-01-25T09:15:00Z',
      updatedAt: '2024-01-25T09:15:00Z'
    }
  ]);

  // Mock transaction data
  const [transactions] = useState<Transaction[]>([
    {
      id: 'txn-1',
      amount: 29.99,
      currency: 'USD',
      status: 'completed',
      description: 'Premium subscription',
      paymentMethodId: 'pm-1',
      createdAt: '2024-01-15T10:00:00Z'
    },
    {
      id: 'txn-2',
      amount: 149.00,
      currency: 'USD',
      status: 'completed',
      description: 'Product purchase',
      paymentMethodId: 'pm-2',
      createdAt: '2024-01-20T14:30:00Z'
    },
    {
      id: 'txn-3',
      amount: 75.50,
      currency: 'USD',
      status: 'pending',
      description: 'Service upgrade',
      paymentMethodId: 'pm-3',
      createdAt: '2024-01-25T09:15:00Z'
    }
  ]);

  const getPaymentMethodIcon = (type: string, brand?: string) => {
    if (type === 'paypal') return Wallet;
    if (type === 'bank_account') return Building2;
    return CreditCard;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'pending': return Clock;
      case 'failed': return AlertCircle;
      case 'refunded': return History;
      default: return Clock;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'refunded': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const stats = [
    { label: 'Payment Methods', value: paymentMethods.length, icon: CreditCard, trend: '+12%' },
    { label: 'Total Transactions', value: transactions.length, icon: Receipt, trend: '+25%' },
    { label: 'This Month', value: formatCurrency(254.49, 'USD'), icon: DollarSign, trend: '+8%' },
    { label: 'Success Rate', value: '98.5%', icon: CheckCircle, trend: '+2%' }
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
                <CreditCard className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">Payment Management</h1>
                <p className="text-purple-100 text-lg">
                  Manage payment methods, view transactions, and billing settings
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
            <TabsTrigger value="payment-methods" className="flex items-center space-x-2">
              <CreditCard className="w-4 h-4" />
              <span>Payment Methods</span>
            </TabsTrigger>
            <TabsTrigger value="transactions" className="flex items-center space-x-2">
              <Receipt className="w-4 h-4" />
              <span>Transactions</span>
            </TabsTrigger>
            <TabsTrigger value="billing" className="flex items-center space-x-2">
              <Building2 className="w-4 h-4" />
              <span>Billing</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Security</span>
            </TabsTrigger>
          </TabsList>

          {/* Payment Methods Tab */}
          <TabsContent value="payment-methods" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>Manage your saved payment methods</CardDescription>
                </div>
                <Button onClick={() => setShowAddForm(true)} className="flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Add Payment Method</span>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {paymentMethods.map((method) => {
                    const Icon = getPaymentMethodIcon(method.type, method.brand);
                    return (
                      <Card key={method.id} className="relative">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Icon className="w-5 h-5 text-gray-600" />
                              <span className="font-medium">
                                {method.type === 'paypal' ? 'PayPal' : 
                                 method.brand ? `${method.brand} ${method.type.replace('_', ' ')}` : 
                                 method.type.replace('_', ' ')}
                              </span>
                            </div>
                            {method.isDefault && (
                              <Badge variant="secondary" className="flex items-center space-x-1">
                                <Star className="w-3 h-3" />
                                <span>Default</span>
                              </Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="font-medium">{method.holderName}</div>
                            {method.last4 && (
                              <div className="text-sm text-gray-600">
                                •••• •••• •••• {method.last4}
                              </div>
                            )}
                            {method.expiryMonth && method.expiryYear && (
                              <div className="text-sm text-gray-600">
                                Expires {method.expiryMonth.toString().padStart(2, '0')}/{method.expiryYear}
                              </div>
                            )}
                            {method.isExpired && (
                              <Badge variant="destructive" className="text-xs">
                                Expired
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center justify-between mt-4 pt-4 border-t">
                            <div className="flex space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setEditingMethod(method)}
                              >
                                <Edit className="w-3 h-3 mr-1" />
                                Edit
                              </Button>
                              <Button variant="outline" size="sm">
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                            {!method.isDefault && (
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

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>View all your payment transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => {
                    const StatusIcon = getStatusIcon(transaction.status);
                    const paymentMethod = paymentMethods.find(pm => pm.id === transaction.paymentMethodId);
                    return (
                      <Card key={transaction.id} className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full">
                              <Receipt className="w-4 h-4" />
                            </div>
                            <div>
                              <h3 className="font-semibold">{transaction.description}</h3>
                              <p className="text-sm text-gray-500">
                                {paymentMethod?.type === 'paypal' ? 'PayPal' : 
                                 paymentMethod?.brand ? `${paymentMethod.brand} •••• ${paymentMethod.last4}` :
                                 'Payment method'}
                              </p>
                              <p className="text-xs text-gray-400">
                                {new Date(transaction.createdAt).toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">
                              {formatCurrency(transaction.amount, transaction.currency)}
                            </div>
                            <Badge className={getStatusColor(transaction.status)}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {transaction.status}
                            </Badge>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Billing Settings</CardTitle>
                <CardDescription>Manage billing preferences and invoices</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Auto-pay enabled</Label>
                      <p className="text-sm text-gray-500">Automatically pay invoices when due</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Email receipts</Label>
                      <p className="text-sm text-gray-500">Receive email notifications for transactions</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Security</CardTitle>
                <CardDescription>Security settings for your payment methods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Two-factor authentication</Label>
                      <p className="text-sm text-gray-500">Require 2FA for payment changes</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Transaction alerts</Label>
                      <p className="text-sm text-gray-500">Get notified of all transactions</p>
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