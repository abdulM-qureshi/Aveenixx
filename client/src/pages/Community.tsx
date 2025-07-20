import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
// Avatar component will be added later
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MainEcommerceLayout } from "@/components/layout/MainEcommerceLayout";
import { 
  Search, 
  Plus, 
  Star, 
  MessageCircle, 
  Eye, 
  TrendingUp, 
  Award,
  DollarSign,
  Users,
  Trophy,
  Target,
  Gift,
  Crown,
  Zap
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface CommunityQuestion {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  reward: number;
  status: "open" | "answered" | "verified";
  views: number;
  answerCount: number;
  createdAt: string;
  author: {
    name: string;
    avatar: string;
    reputation: number;
    tier: string;
  };
}

interface UserStats {
  totalEarnings: number;
  questionsAsked: number;
  answersGiven: number;
  reputation: number;
  currentTier: string;
  nextTierProgress: number;
}

export default function Community() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAskQuestion, setShowAskQuestion] = useState(false);

  // Mock data for community questions
  const mockQuestions: CommunityQuestion[] = [
    {
      id: "q1",
      title: "How to optimize my Shopify store for mobile conversions?",
      description: "I'm getting traffic but low mobile conversion rates. Need specific tips for mobile optimization.",
      category: "E-commerce",
      tags: ["shopify", "mobile", "conversion", "optimization"],
      difficulty: "intermediate",
      reward: 15,
      status: "open",
      views: 234,
      answerCount: 8,
      createdAt: "2025-01-20T10:30:00Z",
      author: {
        name: "Sarah Chen",
        avatar: "/api/placeholder/40/40",
        reputation: 1250,
        tier: "Gold Creator"
      }
    },
    {
      id: "q2", 
      title: "Best TikTok marketing strategy for B2B SaaS?",
      description: "Looking for proven TikTok strategies that actually work for B2B software companies.",
      category: "Marketing",
      tags: ["tiktok", "b2b", "saas", "marketing", "social-media"],
      difficulty: "advanced",
      reward: 25,
      status: "answered",
      views: 189,
      answerCount: 12,
      createdAt: "2025-01-19T15:45:00Z",
      author: {
        name: "Mike Rodriguez",
        avatar: "/api/placeholder/40/40",
        reputation: 2890,
        tier: "Platinum Expert"
      }
    },
    {
      id: "q3",
      title: "Amazon FBA product research tools in 2025?",
      description: "What are the most effective and cost-efficient tools for Amazon product research this year?",
      category: "Amazon",
      tags: ["amazon", "fba", "product-research", "tools"],
      difficulty: "beginner",
      reward: 8,
      status: "verified",
      views: 456,
      answerCount: 15,
      createdAt: "2025-01-18T09:15:00Z",
      author: {
        name: "Emma Thompson",
        avatar: "/api/placeholder/40/40",
        reputation: 890,
        tier: "Silver Contributor"
      }
    }
  ];

  // Mock user stats
  const userStats: UserStats = {
    totalEarnings: 342.50,
    questionsAsked: 12,
    answersGiven: 28,
    reputation: 1680,
    currentTier: "Gold Creator",
    nextTierProgress: 65
  };

  const categories = ["all", "E-commerce", "Marketing", "Amazon", "Dropshipping", "Tech", "Design"];

  const filteredQuestions = mockQuestions.filter(question => {
    const matchesSearch = question.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         question.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || question.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-100 text-green-800";
      case "intermediate": return "bg-yellow-100 text-yellow-800";
      case "advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-blue-100 text-blue-800";
      case "answered": return "bg-orange-100 text-orange-800";
      case "verified": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTierIcon = (tier: string) => {
    if (tier.includes("Platinum")) return <Crown className="h-4 w-4 text-purple-500" />;
    if (tier.includes("Gold")) return <Trophy className="h-4 w-4 text-yellow-500" />;
    if (tier.includes("Silver")) return <Award className="h-4 w-4 text-gray-400" />;
    return <Star className="h-4 w-4 text-blue-500" />;
  };

  return (
    <MainEcommerceLayout 
      subtitle="Community"
      hideEcommerceActions={true}
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              AVEENIX Community
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
              Ask questions, share knowledge, and earn real money
            </p>
            <div className="flex justify-center space-x-4">
              <Card className="p-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-5 w-5 text-green-500" />
                  <span className="font-semibold">$2-10 per question</span>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center space-x-2">
                  <Gift className="h-5 w-5 text-blue-500" />
                  <span className="font-semibold">$0.50-2 per review</span>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  <span className="font-semibold">$25 per referral</span>
                </div>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* User Stats Card */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    <span>Your Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Total Earnings</span>
                    <span className="font-bold text-green-600">${userStats.totalEarnings}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Questions</span>
                    <span className="font-bold">{userStats.questionsAsked}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Answers</span>
                    <span className="font-bold">{userStats.answersGiven}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Reputation</span>
                    <span className="font-bold">{userStats.reputation}</span>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600 dark:text-gray-400">Current Tier</span>
                      <span className="font-bold flex items-center space-x-1">
                        {getTierIcon(userStats.currentTier)}
                        <span>{userStats.currentTier}</span>
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-2 rounded-full"
                        style={{ width: `${userStats.nextTierProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {userStats.nextTierProgress}% to Platinum Expert
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Categories */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800"
                        }`}
                      >
                        {category === "all" ? "All Categories" : category}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Earnings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="h-5 w-5 text-green-500" />
                    <span>Quick Earnings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                    <p className="font-semibold text-green-800 dark:text-green-200">Today's Goal</p>
                    <p className="text-sm text-green-600 dark:text-green-300">Answer 3 questions: $15</p>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                    <p className="font-semibold text-blue-800 dark:text-blue-200">Weekly Challenge</p>
                    <p className="text-sm text-blue-600 dark:text-blue-300">10 quality answers: $50 bonus</p>
                  </div>
                  <div className="p-3 bg-purple-50 dark:bg-purple-900 rounded-lg">
                    <p className="font-semibold text-purple-800 dark:text-purple-200">Refer Friends</p>
                    <p className="text-sm text-purple-600 dark:text-purple-300">Each active referral: $25</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              
              {/* Search and Ask Question */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    placeholder="Search questions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button
                  onClick={() => setShowAskQuestion(!showAskQuestion)}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-semibold"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Ask Question (+$2-10)
                </Button>
              </div>

              {/* Ask Question Form */}
              {showAskQuestion && (
                <Card className="mb-6 border-yellow-200 dark:border-yellow-800">
                  <CardHeader>
                    <CardTitle className="text-yellow-700 dark:text-yellow-300">Ask a New Question</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input placeholder="Question title..." />
                    <Textarea placeholder="Describe your question in detail..." rows={4} />
                    <div className="flex flex-wrap gap-2">
                      <Input placeholder="Tags (comma separated)" className="flex-1" />
                      <select className="px-3 py-2 border rounded-lg">
                        <option>Beginner ($2-5)</option>
                        <option>Intermediate ($5-8)</option>
                        <option>Advanced ($8-10)</option>
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <Button className="bg-green-600 hover:bg-green-700">
                        Post Question
                      </Button>
                      <Button variant="outline" onClick={() => setShowAskQuestion(false)}>
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Questions List */}
              <div className="space-y-4">
                {filteredQuestions.map((question) => (
                  <Card key={question.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {question.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 mb-3">
                            {question.description}
                          </p>
                          
                          {/* Tags and Badges */}
                          <div className="flex flex-wrap gap-2 mb-3">
                            {question.tags.map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            <Badge className={getDifficultyColor(question.difficulty)}>
                              {question.difficulty}
                            </Badge>
                            <Badge className={getStatusColor(question.status)}>
                              {question.status}
                            </Badge>
                          </div>
                        </div>
                        
                        {/* Reward Badge */}
                        <div className="ml-4 flex flex-col items-center">
                          <div className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full font-bold text-sm">
                            ${question.reward}
                          </div>
                          <span className="text-xs text-gray-500 mt-1">reward</span>
                        </div>
                      </div>

                      {/* Author and Stats */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-semibold">
                            {question.author.name.slice(0, 2)}
                          </div>
                          <div>
                            <p className="font-medium text-sm text-gray-900 dark:text-white">
                              {question.author.name}
                            </p>
                            <div className="flex items-center space-x-1">
                              {getTierIcon(question.author.tier)}
                              <span className="text-xs text-gray-500">{question.author.tier}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Eye className="h-4 w-4" />
                            <span>{question.views}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageCircle className="h-4 w-4" />
                            <span>{question.answerCount}</span>
                          </div>
                          <span>{new Date(question.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <Button variant="outline" className="px-8">
                  Load More Questions
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}