import React from 'react';
import { Star, User, ThumbsUp, TrendingUp, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface ReviewSummaryProps {
  productId: string;
  reviewData?: {
    averageRating: number;
    totalReviews: number;
    ratingDistribution: {
      5: number;
      4: number;
      3: number;
      2: number;
      1: number;
    };
    sentimentAnalysis: {
      positive: number;
      neutral: number;
      critical: number;
    };
    highlights: string[];
  };
  onWriteReview: () => void;
}

export function ReviewSummary({ productId, reviewData, onWriteReview }: ReviewSummaryProps) {
  // If no review data exists, show clean empty state
  if (!reviewData || !reviewData.totalReviews || reviewData.totalReviews === 0) {
    return (
      <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-8 text-center border border-gray-200 dark:border-gray-700">
        <div className="flex justify-center mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className="w-6 h-6 text-gray-300 dark:text-gray-600"
              fill="none"
            />
          ))}
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No reviews yet
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Be the first to write a review!
        </p>
        <Button 
          onClick={onWriteReview}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-md font-medium"
        >
          Write a Review
        </Button>
      </div>
    );
  }

  // Calculate total percentage for distribution
  const totalRatings = Object.values(reviewData.ratingDistribution).reduce((sum, count) => sum + count, 0);
  
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Customer Reviews
        </h3>
        <Button 
          onClick={onWriteReview}
          variant="outline"
          className="text-yellow-600 border-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/20"
        >
          Write a Review
        </Button>
      </div>

      {/* Main Rating Display */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Overall Rating */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start mb-2">
            <span className="text-5xl font-bold text-gray-900 dark:text-white mr-3">
              {reviewData.averageRating.toFixed(1)}
            </span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-6 h-6 ${
                    star <= Math.round(reviewData.averageRating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300 dark:text-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Based on {reviewData.totalReviews.toLocaleString()} reviews
          </p>
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = reviewData.ratingDistribution[rating as keyof typeof reviewData.ratingDistribution] || 0;
            const percentage = totalRatings > 0 ? Math.round((count / totalRatings) * 100) : 0;
            
            return (
              <div key={rating} className="flex items-center space-x-3 text-sm">
                <span className="flex items-center min-w-[20px]">
                  {rating}
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400 ml-1" />
                </span>
                <div className="flex-1">
                  <Progress 
                    value={percentage} 
                    className="h-2 bg-gray-200 dark:bg-gray-700"
                  />
                </div>
                <span className="min-w-[35px] text-right text-gray-600 dark:text-gray-400">
                  {percentage}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review Insights */}
      <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
        <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
          Review Insights
        </h4>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5 text-green-500 mr-1" />
              <span className="text-2xl font-bold text-green-600">
                {reviewData.sentimentAnalysis.positive}%
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Positive</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <User className="w-5 h-5 text-blue-500 mr-1" />
              <span className="text-2xl font-bold text-blue-600">
                {reviewData.sentimentAnalysis.neutral}%
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Neutral</p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <AlertCircle className="w-5 h-5 text-red-500 mr-1" />
              <span className="text-2xl font-bold text-red-600">
                {reviewData.sentimentAnalysis.critical}%
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Critical</p>
          </div>
        </div>

        {/* Customer Highlights */}
        {reviewData.highlights && reviewData.highlights.length > 0 && (
          <div>
            <h5 className="font-semibold mb-3 text-gray-900 dark:text-white">
              Customer Highlights
            </h5>
            <div className="space-y-2">
              {reviewData.highlights.slice(0, 3).map((highlight, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}