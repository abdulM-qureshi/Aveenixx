import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  DollarSign, 
  TrendingUp, 
  Calculator, 
  Edit,
  Save,
  X,
  Tag,
  Percent,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';

interface CommissionCalculation {
  productId: string;
  productName: string;
  productPrice: number;
  category: string;
  commissionRate: number;
  commissionAmount: number;
  isPromotional: boolean;
  promotionalRate?: number;
  actualRate: number;
  source: 'database' | 'default' | 'promotional';
}

interface CommissionCalculatorProps {
  productId: string;
  productName: string;
  productPrice: number;
  category: string;
  productType: 'affiliate' | 'dropship';
  costPrice?: number;
  onSave: (data: { commissionRate?: number; costPrice?: number }) => void;
}

export function CommissionCalculator({
  productId,
  productName,
  productPrice,
  category,
  productType,
  costPrice,
  onSave
}: CommissionCalculatorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingRate, setEditingRate] = useState<number>(0);
  const [editingCostPrice, setEditingCostPrice] = useState<number>(costPrice || 0);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch commission calculation
  const { data: commission, isLoading } = useQuery<CommissionCalculation>({
    queryKey: ['/api/products', productId, 'commission'],
    enabled: productType === 'affiliate',
  });

  const updateCommissionMutation = useMutation({
    mutationFn: (commissionRate: number) =>
      apiRequest(`/api/products/${productId}/commission-rate`, {
        method: 'PUT',
        body: { commissionRate },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products', productId, 'commission'] });
      toast({
        title: "Success",
        description: "Commission rate updated successfully",
      });
      setIsEditing(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update commission rate",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (commission && !editingRate) {
      setEditingRate(commission.actualRate);
    }
  }, [commission]);

  const handleSave = () => {
    if (productType === 'affiliate') {
      if (editingRate < 0 || editingRate > 100) {
        toast({
          title: "Invalid Rate",
          description: "Commission rate must be between 0% and 100%",
          variant: "destructive",
        });
        return;
      }
      
      updateCommissionMutation.mutate(editingRate);
      onSave({ commissionRate: editingRate });
    } else {
      // Dropshipping model
      if (editingCostPrice < 0) {
        toast({
          title: "Invalid Cost",
          description: "Cost price cannot be negative",
          variant: "destructive",
        });
        return;
      }
      
      onSave({ costPrice: editingCostPrice });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    if (commission) {
      setEditingRate(commission.actualRate);
    }
    setEditingCostPrice(costPrice || 0);
    setIsEditing(false);
  };

  // Calculate values based on product type
  const calculateValues = () => {
    if (productType === 'affiliate') {
      const rate = isEditing ? editingRate : (commission?.actualRate || 0);
      const earnings = (productPrice * rate) / 100;
      return {
        rate,
        earnings,
        margin: rate,
        profit: earnings
      };
    } else {
      // Dropshipping
      const cost = isEditing ? editingCostPrice : (costPrice || 0);
      const profit = productPrice - cost;
      const margin = cost > 0 ? ((profit / cost) * 100) : 0;
      return {
        rate: margin,
        earnings: profit,
        margin,
        profit,
        cost
      };
    }
  };

  const values = calculateValues();

  if (productType === 'affiliate' && isLoading) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Calculator className="h-4 w-4 text-orange-500" />
            Commission Calculator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-500"></div>
            <span className="ml-2 text-sm text-gray-600">Calculating...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            {productType === 'affiliate' ? (
              <Tag className="h-4 w-4 text-orange-500" />
            ) : (
              <DollarSign className="h-4 w-4 text-green-500" />
            )}
            <span>
              {productType === 'affiliate' ? 'Commission Calculator' : 'Dropship Calculator'}
            </span>
          </div>
          
          {!isEditing ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="h-7 px-2"
            >
              <Edit className="h-3 w-3" />
            </Button>
          ) : (
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSave}
                disabled={updateCommissionMutation.isPending}
                className="h-7 px-2 text-green-600"
              >
                {updateCommissionMutation.isPending ? (
                  <div className="animate-spin rounded-full h-3 w-3 border-b border-current" />
                ) : (
                  <Save className="h-3 w-3" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancel}
                className="h-7 px-2 text-red-600"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-4">
          {/* Product Info */}
          <div className="text-xs text-gray-600">
            <div className="font-medium truncate">{productName}</div>
            <div className="flex items-center gap-2">
              <span>{category}</span>
              <Badge variant="outline" className="text-xs">
                {productType === 'affiliate' ? 'Affiliate' : 'Dropship'}
              </Badge>
            </div>
          </div>
          
          <Separator />
          
          {/* Pricing Display */}
          <div className="space-y-3">
            {productType === 'affiliate' ? (
              <>
                {/* Affiliate Model */}
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Amazon Price:</span>
                  <span className="font-medium">${productPrice.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Commission Rate:</span>
                  <div className="flex items-center gap-2">
                    {isEditing ? (
                      <div className="flex items-center gap-1">
                        <Input
                          type="number"
                          value={editingRate}
                          onChange={(e) => setEditingRate(parseFloat(e.target.value) || 0)}
                          className="w-16 h-6 text-xs"
                          step="0.1"
                          min="0"
                          max="100"
                        />
                        <span className="text-xs">%</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <span className="font-medium">{values.rate.toFixed(2)}%</span>
                        {commission?.isPromotional && (
                          <Badge variant="secondary" className="text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Promo
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Earnings per Sale:</span>
                  <span className="font-bold text-green-600">
                    ${values.earnings.toFixed(2)}
                  </span>
                </div>
                
                {commission?.source === 'default' && (
                  <div className="flex items-center gap-1 text-xs text-amber-600">
                    <AlertTriangle className="h-3 w-3" />
                    Using default rate
                  </div>
                )}
              </>
            ) : (
              <>
                {/* Dropshipping Model */}
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Cost Price:</span>
                  <div className="flex items-center gap-2">
                    {isEditing ? (
                      <div className="flex items-center gap-1">
                        <span className="text-xs">$</span>
                        <Input
                          type="number"
                          value={editingCostPrice}
                          onChange={(e) => setEditingCostPrice(parseFloat(e.target.value) || 0)}
                          className="w-20 h-6 text-xs"
                          step="0.01"
                          min="0"
                        />
                      </div>
                    ) : (
                      <span className="font-medium">${(values.cost || 0).toFixed(2)}</span>
                    )}
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Sell Price:</span>
                  <span className="font-medium">${productPrice.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Profit per Sale:</span>
                  <span className={`font-bold ${values.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${values.profit.toFixed(2)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Profit Margin:</span>
                  <span className={`font-medium ${values.margin >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {values.margin.toFixed(1)}%
                  </span>
                </div>
              </>
            )}
          </div>
          
          {/* Commission Source Info for Affiliates */}
          {productType === 'affiliate' && commission && (
            <div className="text-xs text-gray-500 pt-2 border-t">
              <div className="flex items-center justify-between">
                <span>Rate source:</span>
                <Badge variant={commission.source === 'database' ? 'default' : 'secondary'} className="text-xs">
                  {commission.source === 'database' ? 'Custom' : 'Default'}
                </Badge>
              </div>
              {commission.isPromotional && commission.promotionalRate && (
                <div className="flex items-center gap-1 mt-1 text-green-600">
                  <Clock className="h-3 w-3" />
                  <span>Promotional rate active</span>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}