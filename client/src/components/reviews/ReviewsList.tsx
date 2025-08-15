import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ThumbsUp, ThumbsDown, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

interface Review {
  id: number;
  productId: string;
  reviewerName: string;
  rating: number;
  title?: string;
  content: string;
  reviewDate: string;
  isVerifiedPurchase: boolean;
  helpfulCount: number;
  unhelpfulCount: number;
  sourcePlatform: string;
  moderationStatus: string;
}

interface ReviewsListProps {
  productId: string;
}

export function ReviewsList({ productId }: ReviewsListProps) {
  const [userVotes, setUserVotes] = useState<Record<number, string>>({});
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Simulate user ID (in real app, get from auth context)
  const userId = 1;

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ['/api/products', productId, 'reviews'],
    queryFn: () => apiRequest(`/api/products/${productId}/reviews`),
  });

  const voteOnReviewMutation = useMutation({
    mutationFn: async ({ reviewId, voteType }: { reviewId: number; voteType: 'helpful' | 'unhelpful' }) => {
      return apiRequest(`/api/reviews/${reviewId}/vote`, {
        method: 'POST',
        body: JSON.stringify({ voteType, userId }),
      });
    },
    onSuccess: (_, { reviewId, voteType }) => {
      setUserVotes(prev => ({ ...prev, [reviewId]: voteType }));
      queryClient.invalidateQueries({ queryKey: ['/api/products', productId, 'reviews'] });
      toast({
        title: 'Vote Recorded',
        description: 'Thank you for your feedback!',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Unable to Vote',
        description: error.message || 'You may have already voted on this review.',
        variant: 'destructive',
      });
    },
  });

  const handleVote = (reviewId: number, voteType: 'helpful' | 'unhelpful') => {
    if (userVotes[reviewId]) {
      toast({
        title: 'Already Voted',
        description: 'You have already voted on this review.',
        variant: 'destructive',
      });
      return;
    }

    voteOnReviewMutation.mutate({ reviewId, voteType });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const getSourceBadge = (sourcePlatform: string) => {
    const colors = {
      aveenix: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      amazon: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      aliexpress: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      walmart: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    };

    return (
      <Badge 
        variant="secondary" 
        className={`text-xs ${colors[sourcePlatform as keyof typeof colors] || 'bg-gray-100 text-gray-800'}`}
      >
        {sourcePlatform === 'aveenix' ? 'Aveenix' : sourcePlatform.charAt(0).toUpperCase() + sourcePlatform.slice(1)}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
              </div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full mb-2"></div>
              <div className="h-16 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 dark:text-gray-400">No reviews yet for this product.</p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Be the first to write a review!</p>
      </div>
    );
  }

  // Filter only approved reviews for display
  const approvedReviews = reviews.filter((review: Review) => review.moderationStatus === 'approved');

  if (approvedReviews.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 dark:text-gray-400">No approved reviews yet for this product.</p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Be the first to write a review!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {approvedReviews.map((review: Review) => (
        <div key={review.id} className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          {/* Review Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <div className="flex items-center space-x-1">
                  {renderStars(review.rating)}
                </div>
                <span className="font-medium text-gray-900 dark:text-white">
                  {review.reviewerName}
                </span>
                {review.isVerifiedPurchase && (
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                      Verified Purchase
                    </span>
                  </div>
                )}
                {getSourceBadge(review.sourcePlatform)}
              </div>
              
              {review.title && (
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {review.title}
                </h4>
              )}
            </div>
            
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(review.reviewDate).toLocaleDateString()}
            </div>
          </div>

          {/* Review Content */}
          <div className="mb-4">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {review.content}
            </p>
          </div>

          {/* Review Actions */}
          <div className="flex items-center space-x-4 pt-3 border-t border-gray-100 dark:border-gray-700">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Was this review helpful?
            </span>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleVote(review.id, 'helpful')}
                disabled={voteOnReviewMutation.isPending || userVotes[review.id] === 'helpful'}
                className={`flex items-center space-x-1 ${
                  userVotes[review.id] === 'helpful' 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span>Yes ({review.helpfulCount})</span>
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleVote(review.id, 'unhelpful')}
                disabled={voteOnReviewMutation.isPending || userVotes[review.id] === 'unhelpful'}
                className={`flex items-center space-x-1 ${
                  userVotes[review.id] === 'unhelpful' 
                    ? 'text-red-600 dark:text-red-400' 
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                <ThumbsDown className="w-4 h-4" />
                <span>No ({review.unhelpfulCount})</span>
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}