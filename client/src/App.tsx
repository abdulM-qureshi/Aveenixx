import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import EnhancedHome from "@/pages/enhanced-home";
import Home from "@/pages/home";
import TestShowcase from "@/pages/test-showcase";
import BannerTest from "@/pages/banner-test";
import SimpleBannerTest from "@/pages/simple-banner-test";
import FinalTest from "@/pages/final-test";

import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={EnhancedHome} />
      <Route path="/basic" component={Home} />
      <Route path="/test-showcase" component={TestShowcase} />
      <Route path="/banner-test" component={BannerTest} />
      <Route path="/simple-test" component={SimpleBannerTest} />
      <Route path="/final-test" component={FinalTest} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
