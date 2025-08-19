import React, { useState, useMemo } from 'react';
import { Star, ThumbsUp, ThumbsDown, User, CheckCircle, Camera, Filter, Search, SortAsc, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import type { Review } from '@/shared/schema';

interface ReviewsListProps {
  productId: string;
  reviews?: Review[];
}

export function ReviewsList({ productId, reviews = [] }: ReviewsListProps) {
  const [sortBy, setSortBy] = useState('newest');
  const [filterBy, setFilterBy] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [votingStates, setVotingStates] = useState<Record<string, { loading: boolean; userVote: string | null; }>>({}); 
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Voting mutation
  const voteMutation = useMutation({
    mutationFn: async ({ reviewId, voteType }: { reviewId: string; voteType: 'helpful' | 'unhelpful' }) => {
      return await apiRequest(`/api/reviews/${reviewId}/vote`, {
        method: 'POST',
        body: { voteType }
      });
    },
    onSuccess: (data, variables) => {
      // Update local voting state
      setVotingStates(prev => ({
        ...prev,
        [variables.reviewId]: {
          loading: false,
          userVote: variables.voteType
        }
      }));
      
      // Show success toast
      toast({
        title: "Vote recorded",
        description: `Your ${variables.voteType === 'helpful' ? 'helpful' : 'unhelpful'} vote has been recorded.`,
      });
      
      // Invalidate reviews query to refresh vote counts
      queryClient.invalidateQueries({ queryKey: [`/api/products/${productId}/reviews`] });
    },
    onError: (error: any) => {
      // Handle authentication error  
      if (error.message?.includes('401') || error.message?.includes('Unauthorized')) {
        toast({
          title: "Login required",
          description: "Please log in to vote on reviews.",
          variant: "destructive",
        });
        return;
      }
      
      // Handle already voted error
      if (error.message?.includes('409') || error.message?.includes('already voted')) {
        toast({
          title: "Already voted",
          description: "You have already voted on this review.",
          variant: "destructive",
        });
        return;
      }
      
      // Generic error
      toast({
        title: "Error",
        description: "Failed to record your vote. Please try again.",
        variant: "destructive",
      });
    },
    onMutate: (variables) => {
      // Set loading state
      setVotingStates(prev => ({
        ...prev,
        [variables.reviewId]: {
          loading: true,
          userVote: prev[variables.reviewId]?.userVote || null
        }
      }));
    }
  });

  const handleVote = (reviewId: string, voteType: 'helpful' | 'unhelpful') => {
    const currentState = votingStates[reviewId];
    
    // Prevent voting if already loading or already voted the same way
    if (currentState?.loading || currentState?.userVote === voteType) {
      return;
    }
    
    voteMutation.mutate({ reviewId, voteType });
  };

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

  // Enhanced filtering and sorting with useMemo for performance
  const filteredAndSortedReviews = useMemo(() => {
    let result = [...reviews];

    // Apply search filter
    if (searchTerm.trim()) {
      result = result.filter(review => 
        review.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.reviewerName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filters
    if (filterBy === 'verified') {
      result = result.filter(review => review.isVerifiedPurchase);
    } else if (filterBy === 'photos') {
      result = result.filter(review => review.platformSpecificData?.hasPhotos);
    } else if (filterBy === 'positive') {
      result = result.filter(review => review.rating >= 4);
    } else if (filterBy === 'critical') {
      result = result.filter(review => review.rating <= 2);
    }

    // Apply sorting
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.reviewDate).getTime() - new Date(a.reviewDate).getTime());
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.reviewDate).getTime() - new Date(b.reviewDate).getTime());
    } else if (sortBy === 'highest') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'lowest') {
      result.sort((a, b) => a.rating - b.rating);
    } else if (sortBy === 'helpful') {
      result.sort((a, b) => (b.helpfulCount || 0) - (a.helpfulCount || 0));
    }

    return result;
  }, [reviews, searchTerm, filterBy, sortBy]);

  return (
    <div className="space-y-6">
      {/* Enhanced Filter and Sort Controls */}
      <Card className="border-2 border-gray-100 dark:border-gray-800">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search and Filter Controls */}
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search Input */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search reviews..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-2 border-gray-200 dark:border-gray-700 focus:border-yellow-400 dark:focus:border-yellow-500"
                />
              </div>

              {/* Filter Controls */}
              <div className="flex flex-wrap gap-3">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[160px] border-2 border-gray-200 dark:border-gray-700 focus:border-yellow-400">
                    <SortAsc className="w-4 h-4 mr-2 text-gray-500" />
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="highest">Highest Rated</SelectItem>
                    <SelectItem value="lowest">Lowest Rated</SelectItem>
                    <SelectItem value="helpful">Most Helpful</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-[160px] border-2 border-gray-200 dark:border-gray-700 focus:border-yellow-400">
                    <Filter className="w-4 h-4 mr-2 text-gray-500" />
                    <SelectValue placeholder="Filter by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Show All</SelectItem>
                    <SelectItem value="verified">
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-blue-500" />
                        Verified Only
                      </div>
                    </SelectItem>
                    <SelectItem value="photos">
                      <div className="flex items-center">
                        <Image className="w-4 h-4 mr-2 text-green-500" />
                        With Photos
                      </div>
                    </SelectItem>
                    <SelectItem value="positive">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-2 text-yellow-500" />
                        Positive (4-5⭐)
                      </div>
                    </SelectItem>
                    <SelectItem value="critical">
                      <div className="flex items-center">
                        <ThumbsDown className="w-4 h-4 mr-2 text-red-500" />
                        Critical (1-2⭐)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {/* Results Counter */}
            <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700">
              <User className="w-4 h-4" />
              <span>{filteredAndSortedReviews.length} of {reviews.length} reviews</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Reviews List */}
      <div className="space-y-6">
        {filteredAndSortedReviews.map((review) => (
          <Card 
            key={review.id} 
            className="border-2 border-gray-100 dark:border-gray-800 hover:border-yellow-200 dark:hover:border-yellow-800 transition-all duration-200 hover:shadow-lg"
          >
            <CardContent className="p-6">
              {/* Enhanced Review Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-md">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center flex-wrap gap-2 mb-2">
                      <span className="font-semibold text-lg text-gray-900 dark:text-white">
                        {review.reviewerName}
                      </span>
                      {review.isVerifiedPurchase && (
                        <Badge 
                          variant="secondary" 
                          className="text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 border border-green-200 dark:border-green-800"
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified Purchase
                        </Badge>
                      )}
                      {review.platformSpecificData?.hasPhotos && (
                        <Badge 
                          variant="secondary" 
                          className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 border border-blue-200 dark:border-blue-800"
                        >
                          <Camera className="w-3 h-3 mr-1" />
                          Photos
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= review.rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300 dark:text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md">
                        {new Date(review.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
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
                  onClick={() => handleVote(review.id, 'helpful')}
                  disabled={votingStates[review.id]?.loading || votingStates[review.id]?.userVote === 'helpful'}
                  className={`text-gray-600 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 ${
                    votingStates[review.id]?.userVote === 'helpful' 
                      ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20' 
                      : ''
                  }`}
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
                  onClick={() => handleVote(review.id, 'unhelpful')}
                  disabled={votingStates[review.id]?.loading || votingStates[review.id]?.userVote === 'unhelpful'}
                  className={`text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 ${
                    votingStates[review.id]?.userVote === 'unhelpful' 
                      ? 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20' 
                      : ''
                  }`}
                >
                  <ThumbsDown className="w-4 h-4 mr-1" />
                  No
                </Button>
              </div>
            </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More Reviews */}
      {filteredAndSortedReviews.length < reviews.length && (
        <div className="text-center pt-4">
          <Button variant="outline" className="px-6">
            Load More Reviews
          </Button>
        </div>
      )}
    </div>
  );
}