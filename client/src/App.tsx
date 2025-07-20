import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { LocalizationProvider } from "@/components/providers/LocalizationProvider";
import JarvisFloatingChat from "@/components/JarvisFloatingChat";

// E-commerce Pages
import EnhancedHome from "@/pages/enhanced-home";
import ProductDetailPage from "@/pages/ProductDetailPage";
import CartPage from "@/pages/CartPage";
import CheckoutPage from "@/pages/CheckoutPage";
import CheckoutSuccessPage from "@/pages/CheckoutSuccessPage";
import Success from "@/pages/Success";
import StripeCheckout from "@/pages/StripeCheckout";
import PayPalCheckout from "@/pages/PayPalCheckout";
import OrderConfirmationPage from "@/pages/OrderConfirmationPage";
import ThankYouPage from "@/pages/ThankYouPage";
import SearchPage from "@/pages/SearchPage";
import CategoriesPage from "@/pages/CategoriesPage";
import CategoryPage from "@/pages/CategoryPage";
import ShopPage from "@/pages/ShopPage";
import CategoriesAll from "@/pages/CategoriesAll";
import CategoryNavigation from "@/pages/CategoryNavigation";

// Platform Pages
import EnterpriseDashboard from "@/pages/EnterpriseDashboard";
import TestAPI from "@/pages/TestAPI";
import SearchDesignTest from "@/pages/SearchDesignTest";
import EnhancedDashboard from "@/pages/EnhancedDashboard";
import CommunityHub from "@/pages/CommunityHub";
import CreatorDashboard from "@/pages/CreatorDashboard";
import CommunityRewards from "@/pages/CommunityRewards";
import NotFound from "@/pages/NotFound";

// Authentication Pages
import Register from "@/pages/Register";

// User Account Pages
import Addresses from "@/pages/Addresses";
import Favourites from "@/pages/Favourites";
import Wishlist from "@/pages/Wishlist";
import OrderHistory from "@/pages/OrderHistory";
import ProfileSettings from "@/pages/ProfileSettings";
import Notifications from "@/pages/Notifications";

// Legal & Information Pages
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import ReturnsPolicy from "@/pages/ReturnsPolicy";
import SellerPolicy from "@/pages/SellerPolicy";
import SecurityPolicy from "@/pages/SecurityPolicy";
import ShippingInfo from "@/pages/ShippingInfo";

// Shopping & Discovery Pages
import Brands from "@/pages/Brands";
import Deals from "@/pages/Deals";
import GiftCards from "@/pages/GiftCards";
import Compare from "@/pages/Compare";
import DesignLayoutTests from "@/pages/DesignLayoutTests";

// E-commerce Service Pages
import MyOrders from "@/pages/MyOrders";
import Sellers from "@/pages/Sellers";
import SiteMap from "@/pages/SiteMap";
import StoreLocator from "@/pages/StoreLocator";
import TrackOrder from "@/pages/TrackOrder";
import Community from "@/pages/Community";

// Admin Pages
import AdminHome from "@/pages/admin/AdminHome";

// Test Pages
import CategoriesEnterprise from "@/pages/test/CategoriesEnterprise";

// Jarvis Business Suite Pages
import JarvisDashboard from "@/pages/jarvis/JarvisDashboard";
import Helpdesk from "@/pages/Helpdesk";

// Vendor Pages
import VendorDashboard from "@/pages/VendorDashboard";
import RegisterVendor from "@/pages/RegisterVendor";
import VendorProductListing from "@/pages/vendor/ProductListing";

// Module Pages - Placeholder imports for future implementation
// import WorkshopDashboard from "@/modules/workshop/pages/index";
// import CustomerDashboard from "@/modules/portal/pages/index";
// import DirectoryDashboard from "@/modules/directory/pages/index";
// import AutoblogDashboard from "@/modules/autoblog/pages/index";

function Router() {
  return (
    <Switch>
      {/* Platform Dashboard */}
      <Route path="/account-dashboard" component={EnterpriseDashboard} />
      
      {/* E-commerce Routes */}
      <Route path="/" component={EnhancedHome} />
      <Route path="/product/:id" component={ProductDetailPage} />
      <Route path="/cart" component={CartPage} />
      <Route path="/checkout" component={CheckoutPage} />
      <Route path="/checkout/success" component={CheckoutSuccessPage} />
      <Route path="/stripe-checkout" component={StripeCheckout} />
      <Route path="/paypal-checkout" component={PayPalCheckout} />
      <Route path="/success" component={Success} />
      <Route path="/order/confirmation/:orderId" component={OrderConfirmationPage} />
      <Route path="/thank-you" component={ThankYouPage} />
      <Route path="/search" component={SearchPage} />
      <Route path="/categories" component={CategoryNavigation} />
      <Route path="/categories/:category" component={CategoriesPage} />
      <Route path="/category/:category" component={CategoryPage} />
      <Route path="/shop" component={ShopPage} />
      
      {/* Authentication Routes */}
      <Route path="/register" component={Register} />
      
      {/* User Account Routes */}
      <Route path="/account" component={EnterpriseDashboard} />
      <Route path="/account-dashboard" component={EnterpriseDashboard} />
      <Route path="/orders" component={OrderHistory} />
      <Route path="/notifications" component={Notifications} />
      <Route path="/settings" component={ProfileSettings} />
      <Route path="/addresses" component={Addresses} />
      <Route path="/favourites" component={Favourites} />
      <Route path="/wishlist" component={Wishlist} />
      
      {/* Developer Tools */}
      <Route path="/test-api" component={TestAPI} />
      <Route path="/search-test" component={SearchDesignTest} />
      <Route path="/enhanced-dashboard" component={EnhancedDashboard} />
      <Route path="/community-hub" component={CommunityHub} />
      <Route path="/creator-dashboard" component={CreatorDashboard} />
      <Route path="/community-rewards" component={CommunityRewards} />
      
      {/* Test Pages */}
      <Route path="/test/categories" component={CategoriesEnterprise} />
      
      {/* Legal & Information Routes */}
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/legal" component={TermsOfService} />
      <Route path="/returns" component={ReturnsPolicy} />
      <Route path="/seller" component={SellerPolicy} />
      <Route path="/security" component={SecurityPolicy} />
      <Route path="/shipping" component={ShippingInfo} />
      
      {/* Shopping & Discovery Routes */}
      <Route path="/brands" component={Brands} />
      <Route path="/deals" component={Deals} />
      <Route path="/gift-cards" component={GiftCards} />
      <Route path="/compare" component={Compare} />
      <Route path="/design-tests" component={DesignLayoutTests} />
      
      {/* E-commerce Service Routes */}
      <Route path="/my-orders" component={MyOrders} />
      <Route path="/sellers" component={Sellers} />
      <Route path="/sitemap" component={SiteMap} />
      <Route path="/store-locator" component={StoreLocator} />
      <Route path="/track-order" component={TrackOrder} />
      <Route path="/community" component={Community} />
      
      {/* Admin Routes */}
      <Route path="/admin" component={AdminHome} />
      
      {/* Jarvis Business Suite Routes */}
      <Route path="/jarvis" component={JarvisDashboard} />
      <Route path="/helpdesk" component={Helpdesk} />
      
      {/* Vendor Routes */}
      <Route path="/vendor/register" component={RegisterVendor} />
      <Route path="/vendor/products/listing" component={VendorProductListing} />
      <Route path="/vendor" component={VendorDashboard} />
      
      {/* Admin Module */}
      <Route path="/admin">
        {() => (
          <BaseLayout 
            header={<AdminHeader />}
            sidebar={<AdminSidebar />}
          >
            <AdminDashboard />
          </BaseLayout>
        )}
      </Route>
      
      {/* Jarvis Business Suite */}
      <Route path="/jarvis">
        {() => (
          <BaseLayout 
            header={<JarvisHeader />}
          >
            <JarvisDashboard />
          </BaseLayout>
        )}
      </Route>
      
      {/* Workshop Module */}
      <Route path="/workshop">
        {() => (
          <BaseLayout 
            header={<WorkshopHeader />}
          >
            <WorkshopDashboard />
          </BaseLayout>
        )}
      </Route>
      
      {/* Customer Portal */}
      <Route path="/portal">
        {() => (
          <BaseLayout>
            <CustomerDashboard />
          </BaseLayout>
        )}
      </Route>
      
      {/* Network */}
      <Route path="/directory">
        {() => (
          <BaseLayout>
            <DirectoryDashboard />
          </BaseLayout>
        )}
      </Route>
      
      {/* Autoblog System */}
      <Route path="/autoblog">
        {() => (
          <BaseLayout>
            <AutoblogDashboard />
          </BaseLayout>
        )}
      </Route>
      
      {/* 404 Not Found */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LocalizationProvider>
          <ThemeProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
              <JarvisFloatingChat />
            </TooltipProvider>
          </ThemeProvider>
        </LocalizationProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
