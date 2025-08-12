import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { 
  HelpCircle, 
  Plus, 
  Search, 
  Clock,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Phone,
  Mail,
  Video,
  BookOpen,
  FileText,
  Headphones,
  Users,
  Zap
} from 'lucide-react';

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'technical' | 'billing' | 'general' | 'feature';
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
}

export default function SupportCenter() {
  const [activeTab, setActiveTab] = useState('tickets');
  const [showCreateTicket, setShowCreateTicket] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock data for tickets
  const [tickets] = useState<Ticket[]>([
    {
      id: 'ticket-1',
      title: 'Unable to process payment',
      description: 'Getting error when trying to checkout with credit card',
      status: 'open',
      priority: 'high',
      category: 'billing',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
      assignedTo: 'Support Team'
    },
    {
      id: 'ticket-2',
      title: 'Feature request: Dark mode',
      description: 'Would love to have a dark mode option for the dashboard',
      status: 'in-progress',
      priority: 'medium',
      category: 'feature',
      createdAt: '2024-01-14T15:30:00Z',
      updatedAt: '2024-01-15T09:00:00Z',
      assignedTo: 'Development Team'
    },
    {
      id: 'ticket-3',
      title: 'Login issues',
      description: 'Cannot access my account after password reset',
      status: 'resolved',
      priority: 'urgent',
      category: 'technical',
      createdAt: '2024-01-13T12:00:00Z',
      updatedAt: '2024-01-14T16:00:00Z',
      assignedTo: 'Tech Support'
    }
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return AlertCircle;
      case 'in-progress': return Clock;
      case 'resolved': return CheckCircle;
      case 'closed': return CheckCircle;
      default: return AlertCircle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'resolved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'closed': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'medium': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const stats = [
    { label: 'Total Tickets', value: tickets.length, icon: MessageSquare, trend: '+12%' },
    { label: 'Open Tickets', value: tickets.filter(t => t.status === 'open').length, icon: AlertCircle, trend: '+5%' },
    { label: 'Resolved Today', value: tickets.filter(t => t.status === 'resolved').length, icon: CheckCircle, trend: '+15%' },
    { label: 'Avg Response Time', value: '2.5h', icon: Clock, trend: '-8%' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header Banner */}
        <div className="relative mb-8 rounded-xl bg-gradient-to-r from-purple-600 via-purple-700 to-teal-600 p-8 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg">
                <HelpCircle className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">Support Center</h1>
                <p className="text-purple-100 text-lg">
                  Get help, submit tickets, and access documentation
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
                        <p className="text-2xl font-bold">{stat.value}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <Icon className="w-6 h-6 text-purple-200 mb-1" />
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
            <TabsTrigger value="tickets" className="flex items-center space-x-2">
              <MessageSquare className="w-4 h-4" />
              <span>My Tickets</span>
            </TabsTrigger>
            <TabsTrigger value="knowledge-base" className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4" />
              <span>Knowledge Base</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>Contact Support</span>
            </TabsTrigger>
            <TabsTrigger value="faq" className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>FAQ</span>
            </TabsTrigger>
          </TabsList>

          {/* My Tickets Tab */}
          <TabsContent value="tickets" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Support Tickets</CardTitle>
                  <CardDescription>Track and manage your support requests</CardDescription>
                </div>
                <Button onClick={() => setShowCreateTicket(true)} className="flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Create Ticket</span>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tickets.map((ticket) => {
                    const StatusIcon = getStatusIcon(ticket.status);
                    return (
                      <Card key={ticket.id} className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="font-semibold">{ticket.title}</h3>
                              <Badge className={getStatusColor(ticket.status)}>
                                <StatusIcon className="w-3 h-3 mr-1" />
                                {ticket.status}
                              </Badge>
                              <Badge className={getPriorityColor(ticket.priority)}>
                                {ticket.priority}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{ticket.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>#{ticket.id}</span>
                              <span>Created: {new Date(ticket.createdAt).toLocaleDateString()}</span>
                              {ticket.assignedTo && <span>Assigned to: {ticket.assignedTo}</span>}
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Knowledge Base Tab */}
          <TabsContent value="knowledge-base" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Knowledge Base</CardTitle>
                <CardDescription>Browse articles and documentation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search articles..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="text-center py-8">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Knowledge base articles coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Support Tab */}
          <TabsContent value="contact" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="text-center">
                  <Phone className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <CardTitle>Phone Support</CardTitle>
                  <CardDescription>Call us for immediate assistance</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="font-semibold">+1 (555) 123-HELP</p>
                  <p className="text-sm text-gray-500 mt-2">Mon-Fri 9AM-6PM EST</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Mail className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <CardTitle>Email Support</CardTitle>
                  <CardDescription>Send us an email</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="font-semibold">support@aveenix.com</p>
                  <p className="text-sm text-gray-500 mt-2">Response within 24 hours</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Video className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <CardTitle>Live Chat</CardTitle>
                  <CardDescription>Chat with our support team</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button className="w-full">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Start Chat
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* FAQ Tab */}
          <TabsContent value="faq" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
                <CardDescription>Find answers to common questions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">FAQ section coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}