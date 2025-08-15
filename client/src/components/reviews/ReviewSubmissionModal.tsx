import { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Star, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

interface ReviewSubmissionModalProps {
  productId: string;
  productName: string;
  children: React.ReactNode;
}

export function ReviewSubmissionModal({ productId, productName, children }: ReviewSubmissionModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerEmail, setReviewerEmail] = useState('');

  // Auto-generate title suggestions based on product name and rating
  const generateTitleSuggestion = (rating: number, productName: string) => {
    if (!rating || !productName) return '';
    
    // Extract key product terms (remove common words)
    const cleanProductName = productName
      .replace(/\b(the|and|or|but|in|on|at|to|for|of|with|by)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    
    // Get first few meaningful words
    const productWords = cleanProductName.split(' ').slice(0, 3).join(' ');
    
    const suggestions = {
      5: [
        `Excellent ${productWords}!`,
        `Love this ${productWords}`,
        `Perfect ${productWords}`,
        `Amazing quality ${productWords}`
      ],
      4: [
        `Great ${productWords}`,
        `Really good ${productWords}`,
        `Solid ${productWords}`,
        `Happy with this ${productWords}`
      ],
      3: [
        `Decent ${productWords}`,
        `Good ${productWords}`,
        `Okay ${productWords}`,
        `Average ${productWords}`
      ],
      2: [
        `Could be better ${productWords}`,
        `Issues with ${productWords}`,
        `Not great ${productWords}`,
        `Disappointing ${productWords}`
      ],
      1: [
        `Poor quality ${productWords}`,
        `Not recommended ${productWords}`,
        `Terrible ${productWords}`,
        `Waste of money ${productWords}`
      ]
    };
    
    const ratingSuggestions = suggestions[rating as keyof typeof suggestions] || [];
    return ratingSuggestions[0] || '';
  };

  // Auto-populate title when rating changes
  useEffect(() => {
    if (rating > 0 && !title.trim()) {
      const suggestion = generateTitleSuggestion(rating, productName);
      setTitle(suggestion);
    }
  }, [rating, productName, title]);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const submitReviewMutation = useMutation({
    mutationFn: async (reviewData: any) => {
      return apiRequest(`/api/products/${productId}/reviews`, {
        method: 'POST',
        body: JSON.stringify(reviewData),
      });
    },
    onSuccess: () => {
      toast({
        title: 'Review Submitted',
        description: 'Your review has been submitted and is pending approval.',
      });
      // Reset form
      setRating(0);
      setTitle('');
      setContent('');
      setReviewerName('');
      setReviewerEmail('');
      setIsOpen(false);
      // Invalidate reviews cache
      queryClient.invalidateQueries({ queryKey: ['/api/products', productId, 'reviews'] });
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to submit review. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      toast({
        title: 'Rating Required',
        description: 'Please select a star rating.',
        variant: 'destructive',
      });
      return;
    }

    if (!content.trim()) {
      toast({
        title: 'Review Required',
        description: 'Please write a review.',
        variant: 'destructive',
      });
      return;
    }

    if (!reviewerName.trim()) {
      toast({
        title: 'Name Required',
        description: 'Please enter your name.',
        variant: 'destructive',
      });
      return;
    }

    submitReviewMutation.mutate({
      rating,
      title: title.trim() || null,
      content: content.trim(),
      reviewerName: reviewerName.trim(),
      reviewerEmail: reviewerEmail.trim() || null,
    });
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => {
      const starValue = index + 1;
      const isActive = starValue <= (hoverRating || rating);
      
      return (
        <button
          key={starValue}
          type="button"
          className={`transition-colors ${isActive ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-300'}`}
          onMouseEnter={() => setHoverRating(starValue)}
          onMouseLeave={() => setHoverRating(0)}
          onClick={() => setRating(starValue)}
        >
          <Star className="w-6 h-6 fill-current" />
        </button>
      );
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Write a Review</DialogTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Share your experience with {productName}
          </p>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Star Rating */}
          <div className="space-y-2">
            <Label>Rating *</Label>
            <div className="flex space-x-1">
              {renderStars()}
            </div>
            {rating > 0 && (
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {rating} star{rating !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          {/* Review Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title (optional)</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Auto-generated based on your rating, or write your own..."
              maxLength={100}
            />
            {rating > 0 && !title.trim() && (
              <p className="text-xs text-blue-600 dark:text-blue-400">
                💡 Tip: A title will be auto-generated based on your rating
              </p>
            )}
          </div>

          {/* Review Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Review *</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tell others about your experience with this product..."
              rows={4}
              maxLength={1000}
              required
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {content.length}/1000 characters
            </p>
          </div>

          {/* Reviewer Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="reviewerName">Your Name *</Label>
              <Input
                id="reviewerName"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="Your name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reviewerEmail">Email (optional)</Label>
              <Input
                id="reviewerEmail"
                type="email"
                value={reviewerEmail}
                onChange={(e) => setReviewerEmail(e.target.value)}
                placeholder="your@email.com"
              />
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={submitReviewMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitReviewMutation.isPending}
              className="bg-yellow-500 hover:bg-yellow-600 text-white"
            >
              {submitReviewMutation.isPending ? 'Submitting...' : 'Submit Review'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}