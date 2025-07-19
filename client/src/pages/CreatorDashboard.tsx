import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Eye,
  ThumbsUp,
  Bookmark,
  ExternalLink,
  Star,
  Trophy,
  Target,
  BarChart3,
  Plus,
  Link as LinkIcon,
  Video,
  FileText,
  Code,
  ChefHat,
  BookOpen,
  Zap,
  Crown,
  Award,
  Gem
} from "lucide-react";

const creatorLevels = {
  rookie: { icon: Star, color: "text-gray-500", bgColor: "bg-gray-100" },
  rising: { icon: TrendingUp, color: "text-blue-500", bgColor: "bg-blue-100" },
  expert: { icon: Trophy, color: "text-green-500", bgColor: "bg-green-100" },
  master: { icon: Award, color: "text-purple-500", bgColor: "bg-purple-100" },
  legend: { icon: Crown, color: "text-gold-500", bgColor: "bg-yellow-100" },
};

const solutionTypes = [
  { value: "video", label: "Video Tutorial", icon: Video, description: "TikTok, YouTube, Instagram Reels" },
  { value: "article", label: "Written Article", icon: FileText, description: "Blog posts, Medium articles" },
  { value: "tutorial", label: "Step-by-step Guide", icon: BookOpen, description: "How-to guides with images" },
  { value: "recipe", label: "Recipe/Formula", icon: ChefHat, description: "Cooking, skincare, DIY recipes" },
  { value: "code", label: "Code Solution", icon: Code, description: "Programming solutions with examples" },
  { value: "guide", label: "Resource Guide", icon: Target, description: "Curated lists and recommendations" },
];

// Mock data for demonstration
const mockCreatorProfile = {
  id: "cr_123",
  displayName: "Sarah Chen",
  bio: "Skincare enthusiast sharing natural beauty recipes and wellness tips. 500K+ followers across platforms.",
  profileImageUrl: "/api/placeholder/120/120",
  creatorLevel: "expert",
  isVerified: true,
  totalSolutions: 47,
  totalViews: 125000,
  totalEarnings: "3250.75",
  averageRating: "4.8",
  socialLinks: {
    tiktok: "@sarahglowup",
    youtube: "SarahChenWellness",
    instagram: "@sarahskincare",
  },
  expertiseTags: ["Skincare", "Natural Beauty", "Wellness", "DIY Recipes"]
};

const mockSolutions = [
  {
    id: "cs_1",
    solutionTitle: "5-Minute Natural Face Mask for Glowing Skin",
    solutionType: "recipe",
    views: 25000,
    likes: 1200,
    revenue: "450.30",
    rating: "4.9",
    monetizationLinks: {
      affiliateLinks: [
        { platform: "Amazon", description: "Organic Honey", commission: 8 },
        { platform: "iHerb", description: "Turmeric Powder", commission: 12 }
      ]
    }
  },
  {
    id: "cs_2", 
    solutionTitle: "Morning Skincare Routine for Sensitive Skin",
    solutionType: "video",
    views: 45000,
    likes: 2100,
    revenue: "720.15",
    rating: "4.7",
    monetizationLinks: {
      affiliateLinks: [
        { platform: "Sephora", description: "Gentle Cleanser", commission: 6 },
        { platform: "Ulta", description: "Moisturizer", commission: 10 }
      ]
    }
  }
];

export default function CreatorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [newSolution, setNewSolution] = useState({
    questionId: "",
    solutionTitle: "",
    solutionContent: "",
    solutionType: "",
    affiliateLinks: [] as any[],
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const creatorProfile = mockCreatorProfile; // In real app: useQuery to fetch profile
  const solutions = mockSolutions; // In real app: useQuery to fetch solutions

  const CreatorLevelBadge = ({ level }: { level: string }) => {
    const levelInfo = creatorLevels[level as keyof typeof creatorLevels];
    const Icon = levelInfo.icon;
    
    return (
      <div className={`flex items-center gap-2 px-3 py-2 rounded-full ${levelInfo.bgColor}`}>
        <Icon className={`h-4 w-4 ${levelInfo.color}`} />
        <span className={`text-sm font-medium ${levelInfo.color} capitalize`}>
          {level} Creator
        </span>
        {creatorProfile.isVerified && (
          <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
            Verified
          </Badge>
        )}
      </div>
    );
  };

  const addAffiliateLink = () => {
    setNewSolution(prev => ({
      ...prev,
      affiliateLinks: [...prev.affiliateLinks, { platform: "", url: "", description: "", commission: 0 }]
    }));
  };

  const removeAffiliateLink = (index: number) => {
    setNewSolution(prev => ({
      ...prev,
      affiliateLinks: prev.affiliateLinks.filter((_, i) => i !== index)
    }));
  };

  const updateAffiliateLink = (index: number, field: string, value: any) => {
    setNewSolution(prev => ({
      ...prev,
      affiliateLinks: prev.affiliateLinks.map((link, i) => 
        i === index ? { ...link, [field]: value } : link
      )
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img 
                  src={creatorProfile.profileImageUrl} 
                  alt={creatorProfile.displayName}
                  className="w-20 h-20 rounded-full object-cover"
                />
                {creatorProfile.isVerified && (
                  <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
                    <Gem className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {creatorProfile.displayName}
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-2 max-w-md">
                  {creatorProfile.bio}
                </p>
                <CreatorLevelBadge level={creatorProfile.creatorLevel} />
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${parseFloat(creatorProfile.totalEarnings).toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">Total Earnings</div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Solutions</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {creatorProfile.totalSolutions}
                  </p>
                </div>
                <Zap className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Views</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {creatorProfile.totalViews.toLocaleString()}
                  </p>
                </div>
                <Eye className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Rating</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {creatorProfile.averageRating}
                  </p>
                </div>
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Commission Rate</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {creatorProfile.creatorLevel === "legend" ? "5%" : 
                     creatorProfile.creatorLevel === "master" ? "8%" :
                     creatorProfile.creatorLevel === "expert" ? "10%" :
                     creatorProfile.creatorLevel === "rising" ? "12%" : "15%"}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="solutions">My Solutions</TabsTrigger>
            <TabsTrigger value="create">Create Solution</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Creator Economy Explanation */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Creator Economy Benefits
                  </CardTitle>
                  <CardDescription>
                    How you earn money by helping the AVEENIX community
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <DollarSign className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">Affiliate Commissions</h4>
                        <p className="text-sm text-gray-600">Earn 5-25% commission on products you recommend</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">Growing Audience</h4>
                        <p className="text-sm text-gray-600">Your solutions reach AVEENIX's 7 social platforms</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <Star className="h-4 w-4 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">Quality Recognition</h4>
                        <p className="text-sm text-gray-600">Build reputation and unlock lower platform fees</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Performance */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Performance</CardTitle>
                  <CardDescription>Your top-performing solutions this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {solutions.slice(0, 3).map((solution) => (
                      <div key={solution.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{solution.solutionTitle}</h4>
                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                            <div className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {solution.views.toLocaleString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <ThumbsUp className="h-3 w-3" />
                              {solution.likes.toLocaleString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3" />
                              ${solution.revenue}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-500" />
                            <span className="text-sm font-medium">{solution.rating}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Solutions Tab */}
          <TabsContent value="solutions">
            <Card>
              <CardHeader>
                <CardTitle>My Solutions</CardTitle>
                <CardDescription>Manage your solutions and track performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {solutions.map((solution) => {
                    const solutionTypeInfo = solutionTypes.find(t => t.value === solution.solutionType);
                    const TypeIcon = solutionTypeInfo?.icon || FileText;
                    
                    return (
                      <Card key={solution.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <TypeIcon className="h-5 w-5 text-blue-600" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                                  {solution.solutionTitle}
                                </h3>
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                  <div className="flex items-center gap-1">
                                    <Eye className="h-4 w-4" />
                                    {solution.views.toLocaleString()} views
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <ThumbsUp className="h-4 w-4" />
                                    {solution.likes.toLocaleString()} likes
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 text-yellow-500" />
                                    {solution.rating}
                                  </div>
                                </div>
                                
                                {/* Monetization Links */}
                                <div className="flex flex-wrap gap-2">
                                  {solution.monetizationLinks.affiliateLinks?.map((link, index) => (
                                    <Badge key={index} variant="secondary" className="text-xs">
                                      <ExternalLink className="h-3 w-3 mr-1" />
                                      {link.platform} ({link.commission}%)
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-green-600">
                                ${solution.revenue}
                              </div>
                              <div className="text-xs text-gray-500">Revenue</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Create Solution Tab */}
          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Create New Solution
                </CardTitle>
                <CardDescription>
                  Share your expertise and earn money by helping the community
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Solution Type Selection */}
                <div>
                  <Label>Solution Type</Label>
                  <div className="grid md:grid-cols-2 gap-3 mt-2">
                    {solutionTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <Button
                          key={type.value}
                          variant={newSolution.solutionType === type.value ? "default" : "outline"}
                          className="justify-start h-auto p-4"
                          onClick={() => setNewSolution(prev => ({ ...prev, solutionType: type.value }))}
                        >
                          <div className="flex items-start gap-3">
                            <Icon className="h-5 w-5 mt-0.5" />
                            <div className="text-left">
                              <div className="font-medium">{type.label}</div>
                              <div className="text-xs opacity-70">{type.description}</div>
                            </div>
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </div>

                {/* Solution Title */}
                <div>
                  <Label htmlFor="title">Solution Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., 5-Minute Natural Face Mask for Glowing Skin"
                    value={newSolution.solutionTitle}
                    onChange={(e) => setNewSolution(prev => ({ ...prev, solutionTitle: e.target.value }))}
                    className="mt-2"
                  />
                </div>

                {/* Solution Content */}
                <div>
                  <Label htmlFor="content">Solution Content</Label>
                  <Textarea
                    id="content"
                    placeholder="Provide your detailed solution, including steps, ingredients, tools needed, tips, etc."
                    value={newSolution.solutionContent}
                    onChange={(e) => setNewSolution(prev => ({ ...prev, solutionContent: e.target.value }))}
                    rows={6}
                    className="mt-2"
                  />
                </div>

                {/* Affiliate Links */}
                <div>
                  <div className="flex items-center justify-between">
                    <Label>Monetization Links</Label>
                    <Button onClick={addAffiliateLink} size="sm" variant="outline">
                      <Plus className="h-4 w-4 mr-1" />
                      Add Link
                    </Button>
                  </div>
                  
                  <div className="space-y-3 mt-2">
                    {newSolution.affiliateLinks.map((link, index) => (
                      <div key={index} className="grid md:grid-cols-4 gap-3 p-3 border border-gray-200 rounded-lg">
                        <Input
                          placeholder="Platform (e.g., Amazon)"
                          value={link.platform}
                          onChange={(e) => updateAffiliateLink(index, "platform", e.target.value)}
                        />
                        <Input
                          placeholder="Product description"
                          value={link.description}
                          onChange={(e) => updateAffiliateLink(index, "description", e.target.value)}
                        />
                        <Input
                          placeholder="Affiliate URL"
                          value={link.url}
                          onChange={(e) => updateAffiliateLink(index, "url", e.target.value)}
                        />
                        <div className="flex gap-2">
                          <Input
                            placeholder="5%"
                            type="number"
                            value={link.commission}
                            onChange={(e) => updateAffiliateLink(index, "commission", Number(e.target.value))}
                            className="w-20"
                          />
                          <Button 
                            onClick={() => removeAffiliateLink(index)}
                            size="sm"
                            variant="destructive"
                          >
                            ×
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <p className="text-sm text-gray-500 mt-2">
                    Add affiliate links to products you recommend. You'll earn commission on sales generated.
                  </p>
                </div>

                {/* Submit Button */}
                <Button className="w-full" size="lg">
                  <Zap className="h-4 w-4 mr-2" />
                  Submit Solution & Start Earning
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Breakdown</CardTitle>
                  <CardDescription>Your earnings by platform and type</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <ExternalLink className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="font-medium">Affiliate Commissions</div>
                          <div className="text-sm text-gray-600">Amazon, Sephora, iHerb</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-600">$2,890.50</div>
                        <div className="text-xs text-gray-500">89% of total</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                          <Video className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="font-medium">Sponsored Content</div>
                          <div className="text-sm text-gray-600">Brand partnerships</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-blue-600">$360.25</div>
                        <div className="text-xs text-gray-500">11% of total</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                  <CardDescription>Key metrics for your content</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">3.2%</div>
                        <div className="text-sm text-gray-600">Click-through Rate</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">1.8%</div>
                        <div className="text-sm text-gray-600">Conversion Rate</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">$12.50</div>
                        <div className="text-sm text-gray-600">Avg Revenue/View</div>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">85%</div>
                        <div className="text-sm text-gray-600">Satisfaction Rate</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}