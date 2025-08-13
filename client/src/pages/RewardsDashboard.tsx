import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { 
  Gift, 
  Star, 
  Trophy, 
  Target,
  Coins,
  History,
  CheckCircle,
  Clock,
  Zap,
  Award,
  TrendingUp,
  Users,
  Calendar,
  ShoppingCart,
  Heart,
  Share2,
  MessageSquare
} from 'lucide-react';

interface RewardData {
  confirmed: number;
  redeemed: number;
  available: number;
  pending: number;
  tier: string;
  nextTierRequirement: number;
}

interface Task {
  id: string;
  title: string;
  description: string;
  points: number;
  category: 'social' | 'purchase' | 'engagement' | 'referral';
  status: 'available' | 'in_progress' | 'completed';
  expiresAt?: string;
}

interface Redemption {
  id: string;
  title: string;
  pointsCost: number;
  type: 'discount' | 'product' | 'gift_card' | 'experience';
  status: 'pending' | 'approved' | 'shipped' | 'completed';
  redeemedAt: string;
}

export default function RewardsDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch real rewards data
  const { data: rewardsData, isLoading: isLoadingRewards } = useQuery({
    queryKey: ['/api/rewards/me']
  });

  const { data: redemptionsData, isLoading: isLoadingRedemptions } = useQuery({
    queryKey: ['/api/rewards/me/redemptions']
  });

  // Mock tasks data (this would come from API in real implementation)
  const [tasks] = useState<Task[]>([
    {
      id: 'task-1',
      title: 'Daily Check-in',
      description: 'Check in to earn 10 points every day',
      points: 10,
      category: 'engagement',
      status: 'available'
    },
    {
      id: 'task-2',
      title: 'Make a Purchase',
      description: 'Earn 50 points for every purchase over $25',
      points: 50,
      category: 'purchase',
      status: 'available'
    },
    {
      id: 'task-3',
      title: 'Share on Social Media',
      description: 'Share a product on social media to earn points',
      points: 25,
      category: 'social',
      status: 'available'
    },
    {
      id: 'task-4',
      title: 'Write a Review',
      description: 'Write a product review to earn bonus points',
      points: 20,
      category: 'engagement',
      status: 'completed'
    },
    {
      id: 'task-5',
      title: 'Refer a Friend',
      description: 'Invite friends and earn 100 points per successful referral',
      points: 100,
      category: 'referral',
      status: 'in_progress'
    }
  ]);

  // Mock available rewards
  const [availableRewards] = useState([
    { id: 'reward-1', title: '10% Off Next Order', pointsCost: 100, type: 'discount' },
    { id: 'reward-2', title: '$5 Gift Card', pointsCost: 500, type: 'gift_card' },
    { id: 'reward-3', title: 'Free Shipping', pointsCost: 200, type: 'discount' },
    { id: 'reward-4', title: 'Premium Membership (1 Month)', pointsCost: 1000, type: 'experience' },
    { id: 'reward-5', title: '$25 Gift Card', pointsCost: 2500, type: 'gift_card' },
    { id: 'reward-6', title: 'VIP Support Access', pointsCost: 750, type: 'experience' }
  ]);

  const getTaskIcon = (category: string) => {
    switch (category) {
      case 'social': return Share2;
      case 'purchase': return ShoppingCart;
      case 'engagement': return Heart;
      case 'referral': return Users;
      default: return Target;
    }
  };

  const getTaskCategoryColor = (category: string) => {
    switch (category) {
      case 'social': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'purchase': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'engagement': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'referral': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'in_progress': return Clock;
      case 'available': return Target;
      default: return Clock;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'available': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const stats = [
    { 
      label: 'Available Points', 
      value: rewardsData?.available || 0, 
      icon: Coins, 
      trend: '+15%',
      color: 'text-yellow-600'
    },
    { 
      label: 'Total Earned', 
      value: rewardsData?.confirmed || 0, 
      icon: Trophy, 
      trend: '+25%',
      color: 'text-purple-600'
    },
    { 
      label: 'Points Redeemed', 
      value: rewardsData?.redeemed || 0, 
      icon: Gift, 
      trend: '+8%',
      color: 'text-green-600'
    },
    { 
      label: 'Tasks Completed', 
      value: tasks.filter(t => t.status === 'completed').length, 
      icon: CheckCircle, 
      trend: '+12%',
      color: 'text-blue-600'
    }
  ];

  if (isLoadingRewards) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-500">Loading rewards data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header Banner */}
        <div className="relative mb-8 rounded-xl bg-gradient-to-r from-purple-600 via-purple-700 to-teal-600 p-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg">
                <Gift className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">Rewards Dashboard</h1>
                <p className="text-purple-100 text-lg">
                  Earn points, complete tasks, and redeem amazing rewards
                </p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm">{stat.label}</p>
                        <p className="text-2xl font-bold">{stat.value.toLocaleString()}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <Icon className={`w-6 h-6 text-purple-200 mb-1`} />
                        <span className="text-xs text-green-300">{stat.trend}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <Trophy className="w-4 h-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="tasks" className="flex items-center space-x-2">
              <Target className="w-4 h-4" />
              <span>Tasks</span>
            </TabsTrigger>
            <TabsTrigger value="rewards" className="flex items-center space-x-2">
              <Gift className="w-4 h-4" />
              <span>Rewards</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center space-x-2">
              <History className="w-4 h-4" />
              <span>History</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Points Summary */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Coins className="w-5 h-5 text-yellow-600" />
                    <span>Points Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Available to Spend</p>
                        <p className="text-2xl font-bold text-yellow-600">{(rewardsData?.available || 0).toLocaleString()}</p>
                      </div>
                      <Coins className="w-8 h-8 text-yellow-600" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Earned</p>
                        <p className="text-xl font-semibold text-purple-600">{(rewardsData?.confirmed || 0).toLocaleString()}</p>
                      </div>
                      <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Redeemed</p>
                        <p className="text-xl font-semibold text-green-600">{(rewardsData?.redeemed || 0).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-blue-600" />
                    <span>Quick Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button className="w-full justify-start" variant="outline">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Daily Check-in (+10 pts)
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Product (+25 pts)
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Write Review (+20 pts)
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tasks Tab */}
          <TabsContent value="tasks" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Available Tasks</CardTitle>
                <CardDescription>Complete tasks to earn reward points</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tasks.map((task) => {
                    const TaskIcon = getTaskIcon(task.category);
                    const StatusIcon = getStatusIcon(task.status);
                    return (
                      <Card key={task.id} className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4">
                            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full">
                              <TaskIcon className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h3 className="font-semibold">{task.title}</h3>
                                <Badge className={getTaskCategoryColor(task.category)}>
                                  {task.category}
                                </Badge>
                                <Badge className={getStatusColor(task.status)}>
                                  <StatusIcon className="w-3 h-3 mr-1" />
                                  {task.status.replace('_', ' ')}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                              <div className="flex items-center space-x-2">
                                <Coins className="w-4 h-4 text-yellow-600" />
                                <span className="font-semibold text-yellow-600">+{task.points} points</span>
                              </div>
                            </div>
                          </div>
                          {task.status === 'available' && (
                            <Button size="sm">
                              Start Task
                            </Button>
                          )}
                          {task.status === 'completed' && (
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Available Rewards</CardTitle>
                <CardDescription>Redeem your points for amazing rewards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {availableRewards.map((reward) => (
                    <Card key={reward.id} className="p-4">
                      <div className="text-center">
                        <div className="mb-4">
                          {reward.type === 'discount' && <Gift className="w-8 h-8 text-blue-600 mx-auto" />}
                          {reward.type === 'gift_card' && <Star className="w-8 h-8 text-purple-600 mx-auto" />}
                          {reward.type === 'experience' && <Award className="w-8 h-8 text-orange-600 mx-auto" />}
                        </div>
                        <h3 className="font-semibold mb-2">{reward.title}</h3>
                        <div className="flex items-center justify-center space-x-2 mb-4">
                          <Coins className="w-4 h-4 text-yellow-600" />
                          <span className="font-semibold text-yellow-600">{reward.pointsCost} points</span>
                        </div>
                        <Button 
                          className="w-full" 
                          disabled={!rewardsData || rewardsData.available < reward.pointsCost}
                        >
                          {!rewardsData || rewardsData.available < reward.pointsCost ? 'Not Enough Points' : 'Redeem'}
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Redemption History</CardTitle>
                <CardDescription>View your past reward redemptions</CardDescription>
              </CardHeader>
              <CardContent>
                {!isLoadingRedemptions && redemptionsData?.items?.length === 0 ? (
                  <div className="text-center py-8">
                    <History className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No redemptions yet</p>
                    <p className="text-sm text-gray-400">Complete tasks to earn points and redeem rewards!</p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <History className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Redemption history will appear here</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}