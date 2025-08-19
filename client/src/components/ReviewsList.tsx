import React, { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, User, CheckCircle, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Review {
  id: string;
  rating: number;
  author: string;
  comment: string;
  date: string;
  helpful?: number;
  verified?: boolean;
  hasPhotos?: boolean;
}

interface ReviewsListProps {
  productId: string;
  reviews?: Review[];
}

export function ReviewsList({ productId, reviews = [] }: ReviewsListProps) {
  const [sortBy, setSortBy] = useState('newest');
  const [filterBy, setFilterBy] = useState('all');

  // If no reviews exist, show clean empty state
  if (!reviews || reviews.length === 0) {
    return (
      <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-8 text-center border border-gray-200 dark:border-gray-700">
        <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No reviews yet for this product
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Be the first to write a review!
        </p>
      </div>
    );
  }

  // Filter and sort reviews
  let filteredReviews = [...reviews];

  // Apply filters
  if (filterBy === 'verified') {
    filteredReviews = filteredReviews.filter(review => review.verified);
  } else if (filterBy === 'photos') {
    filteredReviews = filteredReviews.filter(review => review.hasPhotos);
  } else if (filterBy === 'positive') {
    filteredReviews = filteredReviews.filter(review => review.rating >= 4);
  } else if (filterBy === 'critical') {
    filteredReviews = filteredReviews.filter(review => review.rating <= 2);
  }

  // Apply sorting
  if (sortBy === 'newest') {
    filteredReviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } else if (sortBy === 'oldest') {
    filteredReviews.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  } else if (sortBy === 'highest') {
    filteredReviews.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'lowest') {
    filteredReviews.sort((a, b) => a.rating - b.rating);
  } else if (sortBy === 'helpful') {
    filteredReviews.sort((a, b) => (b.helpful || 0) - (a.helpful || 0));
  }

  return (
    <div className="space-y-6">
      {/* Filter and Sort Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-3">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="highest">Highest Rated</SelectItem>
              <SelectItem value="lowest">Lowest Rated</SelectItem>
              <SelectItem value="helpful">Most Helpful</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterBy} onValueChange={setFilterBy}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Filter by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Show All</SelectItem>
              <SelectItem value="verified">Verified Only</SelectItem>
              <SelectItem value="photos">With Photos</SelectItem>
              <SelectItem value="positive">Positive Only</SelectItem>
              <SelectItem value="critical">Critical Only</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredReviews.length} of {reviews.length} reviews
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {filteredReviews.map((review) => (
          <div 
            key={review.id} 
            className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-sm"
          >
            {/* Review Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {review.author}
                    </span>
                    {review.verified && (
                      <Badge 
                        variant="secondary" 
                        className="text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Verified Purchase
                      </Badge>
                    )}
                    {review.hasPhotos && (
                      <Badge 
                        variant="secondary" 
                        className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
                      >
                        <Camera className="w-3 h-3 mr-1" />
                        Photos
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300 dark:text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(review.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Review Content */}
            <div className="mb-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {review.comment}
              </p>
            </div>

            {/* Review Actions */}
            <div className="flex items-center space-x-4 pt-4 border-t border-gray-100 dark:border-gray-700">
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <span>Was this helpful?</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-gray-600 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400"
                >
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  Yes
                  {review.helpful && review.helpful > 0 && (
                    <span className="ml-1">({review.helpful})</span>
                  )}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400"
                >
                  <ThumbsDown className="w-4 h-4 mr-1" />
                  No
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Reviews */}
      {filteredReviews.length < reviews.length && (
        <div className="text-center pt-4">
          <Button variant="outline" className="px-6">
            Load More Reviews
          </Button>
        </div>
      )}
    </div>
  );
}