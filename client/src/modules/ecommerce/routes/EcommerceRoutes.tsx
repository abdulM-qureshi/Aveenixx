import React from 'react';
import { Switch, Route } from 'wouter';
import EcommerceLayout from '../layouts/EcommerceLayout';
import EnhancedHome from '@/pages/enhanced-home';
import ProductDetailPage from '@/pages/ProductDetailPage';
import CartPage from '@/pages/CartPage';
import CheckoutPage from '@/pages/CheckoutPage';
import CheckoutSuccessPage from '@/pages/CheckoutSuccessPage';
import OrderConfirmationPage from '@/pages/OrderConfirmationPage';
import ThankYouPage from '@/pages/ThankYouPage';
import SearchPage from '@/pages/SearchPage';
import CategoriesPage from '@/pages/CategoriesPage';
import CategoryPage from '@/pages/CategoryPage';
import ShopPage from '@/pages/ShopPage';

export default function EcommerceRoutes() {
  return (
    <EcommerceLayout>
      <Switch>
        <Route path="/" component={EnhancedHome} />
        <Route path="/product/:id" component={ProductDetailPage} />
        <Route path="/cart" component={CartPage} />
        <Route path="/checkout" component={CheckoutPage} />
        <Route path="/checkout/success" component={CheckoutSuccessPage} />
        <Route path="/order/confirmation/:orderId" component={OrderConfirmationPage} />
        <Route path="/thank-you" component={ThankYouPage} />
        <Route path="/search" component={SearchPage} />
        <Route path="/categories/:category" component={CategoriesPage} />
        <Route path="/category/:category" component={CategoryPage} />
        <Route path="/shop" component={ShopPage} />
      </Switch>
    </EcommerceLayout>
  );
}