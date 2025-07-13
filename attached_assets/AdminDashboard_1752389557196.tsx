import { Card } from "@/components/ui/card";
import Link from "wouter";

export function AdminDashboard() {
  return (
    <div className="grid gap-4 p-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <Card><Link href="/admin/users">User Management</Link></Card>
      <Card><Link href="/admin/roles">Roles & Permissions</Link></Card>
      <Card><Link href="/admin/modules">Module Usage</Link></Card>
      <Card><Link href="/admin/apps">App Activation</Link></Card>
      <Card><Link href="/admin/billing">Billing</Link></Card>
    </div>
  );
}