import VendorSidebar from "@/components/vendor/VendorSidebar";
import { Route, Switch } from "wouter";

// Import vendor pages
import VendorOverview from "@/pages/vendor/Overview";
import VendorProducts from "@/pages/vendor/Products";
import VendorOrders from "@/pages/vendor/Orders";
import VendorSettings from "@/pages/vendor/Settings";
import VendorProductUpload from "@/pages/vendor/VendorProductUpload";

export default function VendorDashboard() {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <VendorSidebar />
      <div className="flex-1 overflow-y-auto">
        <Switch>
          <Route path="/vendor" component={VendorOverview} />
          <Route path="/vendor/products" component={VendorProducts} />
          <Route path="/vendor/upload" component={VendorProductUpload} />
          <Route path="/vendor/orders" component={VendorOrders} />
          <Route path="/vendor/settings" component={VendorSettings} />
          <Route path="/vendor/analytics">
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
              <p className="text-gray-600 dark:text-gray-400">Coming soon...</p>
            </div>
          </Route>
          <Route path="/vendor/customers">
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Customers</h1>
              <p className="text-gray-600 dark:text-gray-400">Coming soon...</p>
            </div>
          </Route>
          <Route path="/vendor/payouts">
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payouts</h1>
              <p className="text-gray-600 dark:text-gray-400">Coming soon...</p>
            </div>
          </Route>
          <Route path="/vendor/reports">
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reports</h1>
              <p className="text-gray-600 dark:text-gray-400">Coming soon...</p>
            </div>
          </Route>
        </Switch>
      </div>
    </div>
  );
}