
import Layout from "@/components/layout/Layout";
import NotificationDropdown from "@/components/common/NotificationDropdown";

export default function HomeNotifyTest() {
  return (
    <Layout>
      <div className="flex justify-end p-4">
        <NotificationDropdown />
      </div>
      <div className="p-8">
        <h1 className="text-2xl font-bold">Notification Dropdown Test</h1>
        <p>This is a clean test page to verify dropdown functionality without homepage interference.</p>
      </div>
    </Layout>
  );
}
