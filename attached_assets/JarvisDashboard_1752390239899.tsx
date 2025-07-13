
// src/modules/jarvis/JarvisDashboard.tsx
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { getJarvisInsights } from "@/lib/api/jarvis";

export default function JarvisDashboard() {
  const [tab, setTab] = useState("overview");
  const [insights, setInsights] = useState({});

  useEffect(() => {
    async function fetchData() {
      const data = await getJarvisInsights();
      setInsights(data);
    }
    fetchData();
  }, []);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Jarvis AI Assistant</h1>
      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card><CardContent>Sales Today: ${insights.salesToday}</CardContent></Card>
          <Card><CardContent>Pending Orders: {insights.pendingOrders}</CardContent></Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card><CardContent>AI Order Suggestions: {insights.orderSuggestions}</CardContent></Card>
        </TabsContent>

        <TabsContent value="products">
          <Card><CardContent>AI Product Recommendations: {insights.productSuggestions}</CardContent></Card>
        </TabsContent>

        <TabsContent value="customers">
          <Card><CardContent>Customer Insights: {insights.customerInsights}</CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
