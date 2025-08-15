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
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import {
  Plus,
  MapPin,
  Edit,
  Trash2,
  Home,
  Building,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';

interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  fullName: string;
  company?: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
}

interface AddressFormData {
  type: 'home' | 'work' | 'other';
  fullName: string;
  company: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
}

export default function AddressSelectionPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  
  const [newAddress, setNewAddress] = useState<AddressFormData>({
    type: 'home',
    fullName: '',
    company: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    isDefault: false
  });

  // Fetch saved addresses
  const { data: addresses = [], isLoading } = useQuery<Address[]>({
    queryKey: ['/api/addresses']
  });

  // Create address mutation
  const createAddressMutation = useMutation({
    mutationFn: async (addressData: AddressFormData) => {
      return await apiRequest('/api/addresses', {
        method: 'POST',
        body: JSON.stringify(addressData)
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/addresses'] });
      setShowAddForm(false);
      resetForm();
      toast({
        title: "Address Added",
        description: "Your new address has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save address. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Update address mutation
  const updateAddressMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: AddressFormData }) => {
      return await apiRequest(`/api/addresses/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/addresses'] });
      setEditingAddress(null);
      resetForm();
      toast({
        title: "Address Updated",
        description: "Your address has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update address. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Delete address mutation
  const deleteAddressMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest(`/api/addresses/${id}`, {
        method: 'DELETE'
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/addresses'] });
      toast({
        title: "Address Deleted",
        description: "The address has been removed successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete address. Please try again.",
        variant: "destructive",
      });
    }
  });

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddressId) {
      const defaultAddress = addresses.find(addr => addr.isDefault) || addresses[0];
      setSelectedAddressId(defaultAddress.id);
    }
  }, [addresses, selectedAddressId]);

  const resetForm = () => {
    setNewAddress({
      type: 'home',
      fullName: '',
      company: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      phone: '',
      isDefault: false
    });
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setNewAddress({
      type: address.type,
      fullName: address.fullName,
      company: address.company || '',
      address: address.address,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      phone: address.phone,
      isDefault: address.isDefault
    });
    setShowAddForm(true);
  };

  const handleSubmitAddress = () => {
    if (!newAddress.fullName || !newAddress.address || !newAddress.city || !newAddress.zipCode) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (editingAddress) {
      updateAddressMutation.mutate({ 
        id: editingAddress.id, 
        data: newAddress 
      });
    } else {
      createAddressMutation.mutate(newAddress);
    }
  };

  const handleContinueToPayment = () => {
    if (!selectedAddressId) {
      toast({
        title: "Select Address",
        description: "Please select a shipping address to continue.",
        variant: "destructive",
      });
      return;
    }

    // Store selected address in session storage for checkout
    const selectedAddress = addresses.find(addr => addr.id === selectedAddressId);
    if (selectedAddress) {
      sessionStorage.setItem('selectedAddress', JSON.stringify(selectedAddress));
      navigate('/checkout/payment');
    }
  };

  const getAddressIcon = (type: string) => {
    switch (type) {
      case 'home': return <Home className="w-4 h-4" />;
      case 'work': return <Building className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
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
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Select Shipping Address</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Address Selection */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Saved Addresses
                  </CardTitle>
                  <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => {
                        setEditingAddress(null);
                        resetForm();
                      }}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add New
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>
                          {editingAddress ? 'Edit Address' : 'Add New Address'}
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        {/* Address Type */}
                        <div>
                          <Label>Address Type</Label>
                          <RadioGroup 
                            value={newAddress.type} 
                            onValueChange={(value: 'home' | 'work' | 'other') => 
                              setNewAddress({...newAddress, type: value})
                            }
                          >
                            <div className="flex gap-4">
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="home" id="home" />
                                <Label htmlFor="home" className="flex items-center gap-2">
                                  <Home className="w-4 h-4" />
                                  Home
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="work" id="work" />
                                <Label htmlFor="work" className="flex items-center gap-2">
                                  <Building className="w-4 h-4" />
                                  Work
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="other" id="other" />
                                <Label htmlFor="other" className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4" />
                                  Other
                                </Label>
                              </div>
                            </div>
                          </RadioGroup>
                        </div>

                        {/* Contact Info */}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="fullName">Full Name *</Label>
                            <Input
                              id="fullName"
                              value={newAddress.fullName}
                              onChange={(e) => setNewAddress({...newAddress, fullName: e.target.value})}
                              placeholder="John Doe"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                              id="phone"
                              value={newAddress.phone}
                              onChange={(e) => setNewAddress({...newAddress, phone: e.target.value})}
                              placeholder="(555) 123-4567"
                            />
                          </div>
                        </div>

                        {/* Company (optional) */}
                        {newAddress.type === 'work' && (
                          <div>
                            <Label htmlFor="company">Company</Label>
                            <Input
                              id="company"
                              value={newAddress.company}
                              onChange={(e) => setNewAddress({...newAddress, company: e.target.value})}
                              placeholder="Company Name"
                            />
                          </div>
                        )}

                        {/* Address */}
                        <div>
                          <Label htmlFor="address">Street Address *</Label>
                          <Input
                            id="address"
                            value={newAddress.address}
                            onChange={(e) => setNewAddress({...newAddress, address: e.target.value})}
                            placeholder="123 Main Street"
                            required
                          />
                        </div>

                        {/* City, State, ZIP */}
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <Label htmlFor="city">City *</Label>
                            <Input
                              id="city"
                              value={newAddress.city}
                              onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}
                              placeholder="New York"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="state">State *</Label>
                            <Input
                              id="state"
                              value={newAddress.state}
                              onChange={(e) => setNewAddress({...newAddress, state: e.target.value})}
                              placeholder="NY"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="zipCode">ZIP Code *</Label>
                            <Input
                              id="zipCode"
                              value={newAddress.zipCode}
                              onChange={(e) => setNewAddress({...newAddress, zipCode: e.target.value})}
                              placeholder="10001"
                              required
                            />
                          </div>
                        </div>

                        {/* Default address checkbox */}
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="isDefault"
                            checked={newAddress.isDefault}
                            onCheckedChange={(checked) => 
                              setNewAddress({...newAddress, isDefault: !!checked})
                            }
                          />
                          <Label htmlFor="isDefault">Set as default address</Label>
                        </div>

                        {/* Submit buttons */}
                        <div className="flex justify-end gap-2 pt-4">
                          <Button 
                            variant="outline" 
                            onClick={() => setShowAddForm(false)}
                          >
                            Cancel
                          </Button>
                          <Button 
                            onClick={handleSubmitAddress}
                            disabled={createAddressMutation.isPending || updateAddressMutation.isPending}
                          >
                            {editingAddress ? 'Update Address' : 'Save Address'}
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
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-2"></div>
                          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                        </div>
                      ))}
                    </div>
                  ) : addresses.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No saved addresses yet.</p>
                      <p className="text-sm">Add your first address to continue.</p>
                    </div>
                  ) : (
                    <RadioGroup value={selectedAddressId} onValueChange={setSelectedAddressId}>
                      <div className="space-y-4">
                        {addresses.map((address) => (
                          <div 
                            key={address.id} 
                            className={`p-4 border rounded-lg transition-colors ${
                              selectedAddressId === address.id 
                                ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' 
                                : 'border-gray-200 dark:border-gray-700'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-3 flex-1">
                                <RadioGroupItem 
                                  value={address.id} 
                                  id={address.id}
                                  className="mt-1"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    {getAddressIcon(address.type)}
                                    <Label 
                                      htmlFor={address.id}
                                      className="font-medium capitalize cursor-pointer"
                                    >
                                      {address.type}
                                    </Label>
                                    {address.isDefault && (
                                      <Badge className="bg-green-100 text-green-800 text-xs">
                                        Default
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="text-sm text-gray-700 dark:text-gray-300">
                                    <p className="font-medium">{address.fullName}</p>
                                    {address.company && <p>{address.company}</p>}
                                    <p>{address.address}</p>
                                    <p>{address.city}, {address.state} {address.zipCode}</p>
                                    {address.phone && <p>Phone: {address.phone}</p>}
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleEditAddress(address)}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteAddressMutation.mutate(address.id)}
                                  disabled={deleteAddressMutation.isPending}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>Selected Address</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedAddressId ? (
                    <div className="space-y-3">
                      {(() => {
                        const selected = addresses.find(addr => addr.id === selectedAddressId);
                        return selected ? (
                          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="font-medium text-green-800 dark:text-green-200">
                                Shipping to:
                              </span>
                            </div>
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                              <p className="font-medium">{selected.fullName}</p>
                              {selected.company && <p>{selected.company}</p>}
                              <p>{selected.address}</p>
                              <p>{selected.city}, {selected.state} {selected.zipCode}</p>
                            </div>
                          </div>
                        ) : null;
                      })()}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Select an address to continue</p>
                  )}

                  <Button 
                    onClick={handleContinueToPayment}
                    disabled={!selectedAddressId}
                    className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600"
                  >
                    Continue to Payment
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