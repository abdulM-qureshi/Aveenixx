import { useQuery } from '@tanstack/react-query';
import { Star } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';

interface Review {
  id: number;
  rating: number;
  moderationStatus: string;
}

interface ReviewSummaryProps {
  productId: string;
}

export function ReviewSummary({ productId }: ReviewSummaryProps) {
  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ['/api/products', productId, 'reviews'],
    queryFn: () => apiRequest(`/api/products/${productId}/reviews`),
  });

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="flex items-center space-x-2 mb-3">
          <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-20"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
        </div>
        <div className="space-y-1">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex items-center space-x-2">
              <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-6"></div>
              <div className="h-2 bg-gray-300 dark:bg-gray-600 rounded flex-1 max-w-32"></div>
              <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-8"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Filter only approved reviews
  const approvedReviews = reviews.filter((review: Review) => review.moderationStatus === 'approved');
  
  if (approvedReviews.length === 0) {
    return (
      <div className="text-center py-6">
        <div className="flex items-center justify-center space-x-1 mb-2">
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} className="w-5 h-5 text-gray-300" />
          ))}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">No reviews yet</p>
      </div>
    );
  }

  // Calculate rating statistics
  const totalReviews = approvedReviews.length;
  const averageRating = approvedReviews.reduce((sum: number, review: Review) => sum + review.rating, 0) / totalReviews;
  
  // Count ratings by star level
  const ratingCounts = Array.from({ length: 5 }, (_, index) => {
    const starLevel = 5 - index;
    return approvedReviews.filter((review: Review) => review.rating === starLevel).length;
  });

  const renderStars = (rating: number, size = 'w-5 h-5') => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`${size} ${
          index < Math.floor(rating) 
            ? 'text-yellow-400 fill-current' 
            : index < rating 
            ? 'text-yellow-400 fill-current opacity-50'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Customer Reviews
      </h3>
      
      {/* Overall Rating */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {averageRating.toFixed(1)}
          </div>
          <div className="flex items-center justify-center space-x-1 mt-1">
            {renderStars(averageRating)}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {totalReviews} review{totalReviews !== 1 ? 's' : ''}
          </div>
        </div>
        
        {/* Rating Breakdown */}
        <div className="flex-1 max-w-sm">
          {ratingCounts.map((count, index) => {
            const starLevel = 5 - index;
            const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
            
            return (
              <div key={starLevel} className="flex items-center space-x-2 mb-1">
                <span className="text-sm text-gray-600 dark:text-gray-400 w-6">
                  {starLevel}
                </span>
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 max-w-32">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400 w-8 text-right">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Rating Distribution Summary */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            5-star reviews
          </div>
          <div className="text-lg font-semibold text-green-600 dark:text-green-400">
            {((ratingCounts[0] / totalReviews) * 100).toFixed(0)}%
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            4+ star reviews
          </div>
          <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">
            {(((ratingCounts[0] + ratingCounts[1]) / totalReviews) * 100).toFixed(0)}%
          </div>
        </div>
      </div>
    </div>
  );
}