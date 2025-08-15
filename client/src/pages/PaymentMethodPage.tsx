import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import {
  Plus,
  CreditCard,
  Edit,
  Trash2,
  Shield,
  CheckCircle,
  ArrowLeft,
  Lock
} from 'lucide-react';

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'apple' | 'google';
  isDefault: boolean;
  // For cards
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  // For digital wallets
  email?: string;
}

interface CardFormData {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  nameOnCard: string;
  isDefault: boolean;
}

const paymentTypes = [
  { id: "card", name: "Credit/Debit Card", icon: CreditCard, description: "Visa, Mastercard, American Express" },
  { id: "paypal", name: "PayPal", icon: "💳", description: "Pay with your PayPal account" },
  { id: "apple", name: "Apple Pay", icon: "🍎", description: "Touch ID or Face ID" },
  { id: "google", name: "Google Pay", icon: "🌐", description: "Pay with Google" }
];

export default function PaymentMethodPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [addingType, setAddingType] = useState<'card' | 'paypal' | 'apple' | 'google'>('card');
  
  const [cardForm, setCardForm] = useState<CardFormData>({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    nameOnCard: '',
    isDefault: false
  });

  // Fetch saved payment methods
  const { data: paymentMethods = [], isLoading } = useQuery<PaymentMethod[]>({
    queryKey: ['/api/payment-methods']
  });

  // Create payment method mutation
  const createPaymentMethodMutation = useMutation({
    mutationFn: async (paymentData: any) => {
      const response = await fetch('/api/payment-methods', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData)
      });
      if (!response.ok) {
        throw new Error('Failed to save payment method');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/payment-methods'] });
      setShowAddForm(false);
      resetCardForm();
      toast({
        title: "Payment Method Added",
        description: "Your payment method has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save payment method. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Delete payment method mutation
  const deletePaymentMethodMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/payment-methods/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        throw new Error('Failed to delete payment method');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/payment-methods'] });
      toast({
        title: "Payment Method Deleted",
        description: "The payment method has been removed successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete payment method. Please try again.",
        variant: "destructive",
      });
    }
  });

  useEffect(() => {
    if (paymentMethods.length > 0 && !selectedPaymentId) {
      const defaultMethod = paymentMethods.find(pm => pm.isDefault) || paymentMethods[0];
      setSelectedPaymentId(defaultMethod.id);
    }
  }, [paymentMethods, selectedPaymentId]);

  const resetCardForm = () => {
    setCardForm({
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      nameOnCard: '',
      isDefault: false
    });
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const getCardBrand = (number: string) => {
    const num = number.replace(/\D/g, '');
    if (/^4/.test(num)) return 'Visa';
    if (/^5[1-5]/.test(num)) return 'Mastercard';
    if (/^3[47]/.test(num)) return 'American Express';
    if (/^6/.test(num)) return 'Discover';
    return 'Card';
  };

  const handleAddPaymentMethod = () => {
    if (addingType === 'card') {
      if (!cardForm.cardNumber || !cardForm.expiryMonth || !cardForm.expiryYear || !cardForm.cvv || !cardForm.nameOnCard) {
        toast({
          title: "Missing Information",
          description: "Please fill in all card details.",
          variant: "destructive",
        });
        return;
      }

      const paymentData = {
        type: 'card',
        cardNumber: cardForm.cardNumber.replace(/\s/g, ''),
        expiryMonth: parseInt(cardForm.expiryMonth),
        expiryYear: parseInt(cardForm.expiryYear),
        nameOnCard: cardForm.nameOnCard,
        brand: getCardBrand(cardForm.cardNumber),
        isDefault: cardForm.isDefault
      };

      createPaymentMethodMutation.mutate(paymentData);
    } else {
      // Handle digital wallet additions
      const paymentData = {
        type: addingType,
        isDefault: false
      };
      createPaymentMethodMutation.mutate(paymentData);
    }
  };

  const handleContinueToReview = () => {
    if (!selectedPaymentId) {
      toast({
        title: "Select Payment Method",
        description: "Please select a payment method to continue.",
        variant: "destructive",
      });
      return;
    }

    // Store selected payment method in session storage for checkout
    const selectedPayment = paymentMethods.find(pm => pm.id === selectedPaymentId);
    if (selectedPayment) {
      sessionStorage.setItem('selectedPaymentMethod', JSON.stringify(selectedPayment));
      navigate('/checkout/review');
    }
  };

  const renderPaymentMethod = (method: PaymentMethod) => {
    const isSelected = selectedPaymentId === method.id;
    
    return (
      <div 
        key={method.id}
        className={`p-4 border rounded-lg transition-colors cursor-pointer ${
          isSelected 
            ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' 
            : 'border-gray-200 dark:border-gray-700'
        }`}
        onClick={() => setSelectedPaymentId(method.id)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <RadioGroup value={selectedPaymentId} onValueChange={setSelectedPaymentId}>
              <RadioGroupItem value={method.id} id={method.id} />
            </RadioGroup>
            
            <div className="flex items-center gap-3">
              {method.type === 'card' ? (
                <CreditCard className="w-6 h-6" />
              ) : (
                <span className="text-2xl">
                  {method.type === 'paypal' ? '💳' : 
                   method.type === 'apple' ? '🍎' : '🌐'}
                </span>
              )}
              
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium">
                    {method.type === 'card' 
                      ? `${method.brand} •••• ${method.last4}`
                      : paymentTypes.find(pt => pt.id === method.type)?.name
                    }
                  </span>
                  {method.isDefault && (
                    <Badge className="bg-green-100 text-green-800 text-xs">
                      Default
                    </Badge>
                  )}
                </div>
                {method.type === 'card' && (
                  <p className="text-sm text-gray-500">
                    Expires {String(method.expiryMonth).padStart(2, '0')}/{method.expiryYear}
                  </p>
                )}
                {method.email && (
                  <p className="text-sm text-gray-500">{method.email}</p>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                // Handle edit
              }}
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                deletePaymentMethodMutation.mutate(method.id);
              }}
              disabled={deletePaymentMethodMutation.isPending}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <MainEcommerceLayout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payment Method</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Payment Methods */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Saved Payment Methods
                  </CardTitle>
                  <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={resetCardForm}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add New
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Add New Payment Method</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-6">
                        {/* Payment Type Selection */}
                        <div>
                          <Label>Payment Type</Label>
                          <RadioGroup 
                            value={addingType} 
                            onValueChange={(value: 'card' | 'paypal' | 'apple' | 'google') => 
                              setAddingType(value)
                            }
                          >
                            <div className="grid grid-cols-2 gap-4 mt-2">
                              {paymentTypes.map((type) => (
                                <div key={type.id} className="flex items-center space-x-2 p-3 border rounded-lg">
                                  <RadioGroupItem value={type.id} id={type.id} />
                                  <div className="flex items-center gap-3">
                                    {typeof type.icon === 'string' ? (
                                      <span className="text-xl">{type.icon}</span>
                                    ) : (
                                      <type.icon className="w-5 h-5" />
                                    )}
                                    <div>
                                      <Label htmlFor={type.id}>{type.name}</Label>
                                      <p className="text-xs text-gray-500">{type.description}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </RadioGroup>
                        </div>

                        {/* Card Form */}
                        {addingType === 'card' && (
                          <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center gap-2 mb-4">
                              <Lock className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-green-600">Secure card information</span>
                            </div>
                            
                            <div>
                              <Label htmlFor="nameOnCard">Cardholder Name *</Label>
                              <Input
                                id="nameOnCard"
                                value={cardForm.nameOnCard}
                                onChange={(e) => setCardForm({...cardForm, nameOnCard: e.target.value})}
                                placeholder="John Doe"
                                required
                              />
                            </div>

                            <div>
                              <Label htmlFor="cardNumber">Card Number *</Label>
                              <Input
                                id="cardNumber"
                                value={cardForm.cardNumber}
                                onChange={(e) => setCardForm({...cardForm, cardNumber: formatCardNumber(e.target.value)})}
                                placeholder="1234 5678 9012 3456"
                                maxLength={19}
                                required
                              />
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <Label htmlFor="expiryMonth">Month *</Label>
                                <Select 
                                  value={cardForm.expiryMonth} 
                                  onValueChange={(value) => setCardForm({...cardForm, expiryMonth: value})}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="MM" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {Array.from({length: 12}, (_, i) => (
                                      <SelectItem key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                        {String(i + 1).padStart(2, '0')}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label htmlFor="expiryYear">Year *</Label>
                                <Select 
                                  value={cardForm.expiryYear} 
                                  onValueChange={(value) => setCardForm({...cardForm, expiryYear: value})}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="YYYY" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {Array.from({length: 20}, (_, i) => {
                                      const year = new Date().getFullYear() + i;
                                      return (
                                        <SelectItem key={year} value={String(year)}>
                                          {year}
                                        </SelectItem>
                                      );
                                    })}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label htmlFor="cvv">CVV *</Label>
                                <Input
                                  id="cvv"
                                  value={cardForm.cvv}
                                  onChange={(e) => setCardForm({...cardForm, cvv: e.target.value.replace(/\D/g, '')})}
                                  placeholder="123"
                                  maxLength={4}
                                  required
                                />
                              </div>
                            </div>

                            {/* Default payment method checkbox */}
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id="isDefault"
                                checked={cardForm.isDefault}
                                onCheckedChange={(checked) => 
                                  setCardForm({...cardForm, isDefault: !!checked})
                                }
                              />
                              <Label htmlFor="isDefault">Set as default payment method</Label>
                            </div>
                          </div>
                        )}

                        {/* Digital Wallet Message */}
                        {addingType !== 'card' && (
                          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <p className="text-sm text-blue-700 dark:text-blue-300">
                              You'll be redirected to {paymentTypes.find(pt => pt.id === addingType)?.name} to complete the setup.
                            </p>
                          </div>
                        )}

                        {/* Submit buttons */}
                        <div className="flex justify-end gap-2 pt-4">
                          <Button 
                            variant="outline" 
                            onClick={() => setShowAddForm(false)}
                          >
                            Cancel
                          </Button>
                          <Button 
                            onClick={handleAddPaymentMethod}
                            disabled={createPaymentMethodMutation.isPending}
                          >
                            {addingType === 'card' ? 'Save Card' : `Add ${paymentTypes.find(pt => pt.id === addingType)?.name}`}
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="space-y-4">
                      {[1, 2].map((i) => (
                        <div key={i} className="animate-pulse p-4 border rounded-lg">
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
                          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                        </div>
                      ))}
                    </div>
                  ) : paymentMethods.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <CreditCard className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No payment methods saved yet.</p>
                      <p className="text-sm">Add your first payment method to continue.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {paymentMethods.map(renderPaymentMethod)}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Security Notice */}
              <Card className="mt-4">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <Shield className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Your payment information is secure</p>
                      <p>We use industry-standard encryption to protect your financial data.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Selected Payment Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Selected Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedPaymentId ? (
                    <div className="space-y-3">
                      {(() => {
                        const selected = paymentMethods.find(pm => pm.id === selectedPaymentId);
                        return selected ? (
                          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="font-medium text-green-800 dark:text-green-200">
                                Payment via:
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              {selected.type === 'card' ? (
                                <CreditCard className="w-5 h-5" />
                              ) : (
                                <span className="text-xl">
                                  {selected.type === 'paypal' ? '💳' : 
                                   selected.type === 'apple' ? '🍎' : '🌐'}
                                </span>
                              )}
                              <div className="text-sm">
                                <p className="font-medium">
                                  {selected.type === 'card' 
                                    ? `${selected.brand} •••• ${selected.last4}`
                                    : paymentTypes.find(pt => pt.id === selected.type)?.name
                                  }
                                </p>
                                {selected.type === 'card' && (
                                  <p className="text-gray-600 dark:text-gray-400">
                                    Expires {String(selected.expiryMonth).padStart(2, '0')}/{selected.expiryYear}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        ) : null;
                      })()}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Select a payment method to continue</p>
                  )}

                  <Button 
                    onClick={handleContinueToReview}
                    disabled={!selectedPaymentId}
                    className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600"
                  >
                    Continue to Review
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}