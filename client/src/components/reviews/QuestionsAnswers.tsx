import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bot, MessageCircle, ThumbsUp, User } from 'lucide-react';

interface QuestionAnswer {
  id: number;
  question: string;
  answer: string;
  askedBy: string;
  answeredBy: string;
  askDate: string;
  answerDate: string;
  helpfulCount: number;
  isJarvisAnswer: boolean;
}

interface QuestionsAnswersProps {
  productId: string;
  productName?: string;
  onAskQuestion?: () => void;
}

export function QuestionsAnswers({ productId, productName, onAskQuestion }: QuestionsAnswersProps) {
  const [qaData] = useState<QuestionAnswer[]>([
    // Sample Q&A data - in real app this would come from API
    {
      id: 1,
      question: "What's the material composition of this product?",
      answer: "This product is made from a blend of 60% polyester and 40% rayon, providing a lightweight and comfortable feel while maintaining durability.",
      askedBy: "Sarah M.",
      answeredBy: "Jarvis AI",
      askDate: "2024-01-15",
      answerDate: "2024-01-15",
      helpfulCount: 12,
      isJarvisAnswer: true
    },
    {
      id: 2,
      question: "How does the sizing run? Should I size up or down?",
      answer: "Based on customer feedback and size data, this product tends to run true to size. However, if you prefer a looser fit, consider sizing up one size.",
      askedBy: "Mike R.",
      answeredBy: "Jarvis AI",
      askDate: "2024-01-12",
      answerDate: "2024-01-12",
      helpfulCount: 8,
      isJarvisAnswer: true
    }
  ]);

  const handleAskQuestion = () => {
    if (onAskQuestion) {
      onAskQuestion();
    } else {
      // Fallback to opening Jarvis chat
      const productContext = productName 
        ? `I have a question about the ${productName}.`
        : 'I have a question about this product.';
      
      window.dispatchEvent(new CustomEvent('openJarvisChat', { 
        detail: { 
          productContext,
          productName,
          productId 
        } 
      }));
    }
  };

  if (qaData.length === 0) {
    return (
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8">
        <div className="text-center">
          <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No questions and answers yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Be the first to ask a question about this product.
          </p>
          <Button onClick={handleAskQuestion} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Bot className="w-4 h-4 mr-2" />
            Ask a Question
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          Questions & Answers
        </h3>
        <Button onClick={handleAskQuestion} className="bg-blue-600 hover:bg-blue-700 text-white">
          <Bot className="w-4 h-4 mr-2" />
          Ask a Question
        </Button>
      </div>

      {/* Q&A List */}
      <div className="space-y-6">
        {qaData.map((qa) => (
          <div key={qa.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            {/* Question */}
            <div className="mb-4">
              <div className="flex items-start space-x-3 mb-2">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {qa.askedBy}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      asked on {new Date(qa.askDate).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-800 dark:text-gray-200 font-medium">
                    Q: {qa.question}
                  </p>
                </div>
              </div>
            </div>

            {/* Answer */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
              <div className="flex items-start space-x-3 mb-3">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                  {qa.isJarvisAnswer ? (
                    <Bot className="w-4 h-4 text-green-600 dark:text-green-400" />
                  ) : (
                    <User className="w-4 h-4 text-green-600 dark:text-green-400" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {qa.answeredBy}
                    </span>
                    {qa.isJarvisAnswer && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 text-xs">
                        AI Assistant
                      </Badge>
                    )}
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      answered on {new Date(qa.answerDate).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    A: {qa.answer}
                  </p>
                </div>
              </div>

              {/* Helpful Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Was this answer helpful?
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>Yes ({qa.helpfulCount})</span>
                  </Button>
                </div>
                
                {qa.isJarvisAnswer && (
                  <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                    <Bot className="w-3 h-3" />
                    <span>Powered by Jarvis AI</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 text-center">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
          Have more questions?
        </h4>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Our AI assistant Jarvis can answer your questions instantly, or connect you with our product experts.
        </p>
        <Button onClick={handleAskQuestion} className="bg-blue-600 hover:bg-blue-700 text-white">
          <Bot className="w-4 h-4 mr-2" />
          Ask Jarvis
        </Button>
      </div>
    </div>
  );
}