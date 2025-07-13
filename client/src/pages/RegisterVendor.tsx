import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Store, User, Building, MapPin, Phone, Mail, FileText } from 'lucide-react';

const vendorRegistrationSchema = z.object({
  businessName: z.string().min(2, 'Business name must be at least 2 characters'),
  businessType: z.string().min(1, 'Please select a business type'),
  businessDescription: z.string().min(10, 'Description must be at least 10 characters'),
  contactName: z.string().min(2, 'Contact name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  address: z.string().min(5, 'Please enter a complete address'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(5, 'Please enter a valid ZIP code'),
  country: z.string().min(2, 'Country is required'),
  taxId: z.string().min(9, 'Please enter a valid tax ID'),
  website: z.string().url('Please enter a valid website URL').optional().or(z.literal('')),
});

type VendorRegistrationForm = z.infer<typeof vendorRegistrationSchema>;

const businessTypes = [
  'Retail',
  'Wholesale',
  'Manufacturing',
  'Services',
  'Technology',
  'Fashion & Apparel',
  'Health & Beauty',
  'Home & Garden',
  'Sports & Recreation',
  'Electronics',
  'Books & Media',
  'Food & Beverage',
  'Automotive',
  'Other',
];

export default function RegisterVendor() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<VendorRegistrationForm>({
    resolver: zodResolver(vendorRegistrationSchema),
    defaultValues: {
      businessName: '',
      businessType: '',
      businessDescription: '',
      contactName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States',
      taxId: '',
      website: '',
    },
  });

  const registerVendorMutation = useMutation({
    mutationFn: async (data: VendorRegistrationForm) => {
      return await apiRequest('POST', '/api/vendor/register', data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: 'Application Submitted Successfully!',
        description: 'Your vendor application has been submitted for review. We will contact you within 3-5 business days.',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Registration Failed',
        description: error.message || 'Failed to submit vendor application. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: VendorRegistrationForm) => {
    registerVendorMutation.mutate(data);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Store className="w-6 h-6 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-600">Application Submitted!</CardTitle>
            <CardDescription className="text-gray-600">
              Thank you for your interest in becoming an AVEENIX vendor.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <p className="text-sm text-gray-600">
              Your application has been received and is under review. Our team will contact you within 3-5 business days with the next steps.
            </p>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800 font-medium">What happens next?</p>
              <ul className="text-xs text-blue-700 mt-2 space-y-1 text-left">
                <li>• Application review (2-3 days)</li>
                <li>• Background verification</li>
                <li>• Account approval & setup</li>
                <li>• Vendor onboarding session</li>
              </ul>
            </div>
            <Button 
              onClick={() => window.location.href = '/'}
              className="w-full"
            >
              Return to Homepage
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Become an AVEENIX Vendor</h1>
          <p className="text-gray-600 mt-2">
            Join thousands of successful vendors on our platform
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Store className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Global Reach</h3>
            <p className="text-sm text-gray-600">Access millions of customers worldwide</p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Building className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Easy Setup</h3>
            <p className="text-sm text-gray-600">Start selling in just a few steps</p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Low Fees</h3>
            <p className="text-sm text-gray-600">Competitive commission rates</p>
          </div>
        </div>

        {/* Registration Form */}
        <Card>
          <CardHeader>
            <CardTitle>Vendor Registration</CardTitle>
            <CardDescription>
              Please fill out all required information to begin the vendor application process.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Business Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <Building className="w-5 h-5" />
                  Business Information
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Business Name *</label>
                    <Input 
                      placeholder="Your Business Name" 
                      {...form.register('businessName')}
                    />
                    {form.formState.errors.businessName && (
                      <p className="text-sm text-red-600">{form.formState.errors.businessName.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Business Type *</label>
                    <select 
                      className="w-full p-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500"
                      {...form.register('businessType')}
                    >
                      <option value="">Select business type</option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {form.formState.errors.businessType && (
                      <p className="text-sm text-red-600">{form.formState.errors.businessType.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Business Description *</label>
                  <textarea 
                    placeholder="Describe your business, products, and services..." 
                    className="w-full p-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 min-h-[100px]"
                    {...form.register('businessDescription')}
                  />
                  {form.formState.errors.businessDescription && (
                    <p className="text-sm text-red-600">{form.formState.errors.businessDescription.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Website (Optional)</label>
                  <Input 
                    placeholder="https://www.yourbusiness.com" 
                    {...form.register('website')}
                  />
                  {form.formState.errors.website && (
                    <p className="text-sm text-red-600">{form.formState.errors.website.message}</p>
                  )}
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <User className="w-5 h-5" />
                  Contact Information
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Contact Name *</label>
                    <Input 
                      placeholder="Full name of primary contact" 
                      {...form.register('contactName')}
                    />
                    {form.formState.errors.contactName && (
                      <p className="text-sm text-red-600">{form.formState.errors.contactName.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Address *</label>
                    <Input 
                      type="email" 
                      placeholder="business@example.com" 
                      {...form.register('email')}
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-600">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Phone Number *</label>
                  <Input 
                    placeholder="(555) 123-4567" 
                    {...form.register('phone')}
                  />
                  {form.formState.errors.phone && (
                    <p className="text-sm text-red-600">{form.formState.errors.phone.message}</p>
                  )}
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <MapPin className="w-5 h-5" />
                  Business Address
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Street Address *</label>
                  <Input 
                    placeholder="123 Business Street" 
                    {...form.register('address')}
                  />
                  {form.formState.errors.address && (
                    <p className="text-sm text-red-600">{form.formState.errors.address.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">City *</label>
                    <Input 
                      placeholder="City" 
                      {...form.register('city')}
                    />
                    {form.formState.errors.city && (
                      <p className="text-sm text-red-600">{form.formState.errors.city.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">State *</label>
                    <Input 
                      placeholder="State" 
                      {...form.register('state')}
                    />
                    {form.formState.errors.state && (
                      <p className="text-sm text-red-600">{form.formState.errors.state.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">ZIP Code *</label>
                    <Input 
                      placeholder="12345" 
                      {...form.register('zipCode')}
                    />
                    {form.formState.errors.zipCode && (
                      <p className="text-sm text-red-600">{form.formState.errors.zipCode.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Country *</label>
                    <Input 
                      placeholder="Country" 
                      {...form.register('country')}
                    />
                    {form.formState.errors.country && (
                      <p className="text-sm text-red-600">{form.formState.errors.country.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Tax Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <FileText className="w-5 h-5" />
                  Tax Information
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Tax ID / EIN *</label>
                  <Input 
                    placeholder="XX-XXXXXXX" 
                    {...form.register('taxId')}
                  />
                  {form.formState.errors.taxId && (
                    <p className="text-sm text-red-600">{form.formState.errors.taxId.message}</p>
                  )}
                </div>
              </div>

              {/* Terms & Submit */}
              <div className="pt-6 border-t">
                <div className="bg-blue-50 p-4 rounded-lg mb-6">
                  <p className="text-sm text-blue-800">
                    <strong>Review Process:</strong> Applications are typically reviewed within 3-5 business days. 
                    You will receive an email notification once your application status is updated.
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={registerVendorMutation.isPending}
                >
                  {registerVendorMutation.isPending ? 'Submitting Application...' : 'Submit Vendor Application'}
                </Button>
                
                <p className="text-xs text-gray-500 mt-3 text-center">
                  By submitting this application, you agree to our{' '}
                  <a href="/terms-of-service" className="text-blue-600 hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="/privacy-policy" className="text-blue-600 hover:underline">
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}