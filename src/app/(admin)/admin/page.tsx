import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatCard from "@/components/dashboard/StatCard";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, ShoppingBag, Users, TrendingUp } from "lucide-react";

export default function AdminDashboardPage() {
  const stats = {
    revenue: 125000,
    activeOrders: 12,
    totalClients: 85,
    conversionRate: 24.5,
  };

  const recentOrders = [
    { id: "1", client: "John Doe", service: "Website Development", amount: 2500, status: "in-progress" },
    { id: "2", client: "Jane Smith", service: "Mobile App", amount: 5000, status: "pending" },
    { id: "3", client: "Bob Johnson", service: "Logo Design", amount: 800, status: "completed" },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "success" | "warning" | "pending" | "default"> = {
      "completed": "success",
      "in-progress": "warning",
      "pending": "pending",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your portfolio business
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={`$${stats.revenue.toLocaleString()}`}
          icon={<DollarSign className="w-5 h-5" />}
          description="All time"
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatCard
          title="Active Orders"
          value={stats.activeOrders}
          icon={<ShoppingBag className="w-5 h-5" />}
          description="Currently in progress"
          trend={{ value: 8.3, isPositive: true }}
        />
        <StatCard
          title="Total Clients"
          value={stats.totalClients}
          icon={<Users className="w-5 h-5" />}
          description="Registered users"
          trend={{ value: 15.2, isPositive: true }}
        />
        <StatCard
          title="Conversion Rate"
          value={`${stats.conversionRate}%`}
          icon={<TrendingUp className="w-5 h-5" />}
          description="Last 30 days"
          trend={{ value: 3.1, isPositive: true }}
        />
      </div>

      {/* Recent Orders */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.client}</TableCell>
                    <TableCell>{order.service}</TableCell>
                    <TableCell>${order.amount.toLocaleString()}</TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Messages</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">John Doe</p>
                  <p className="text-sm text-muted-foreground">Regarding order #1234</p>
                </div>
                <Badge>2 unread</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Jane Smith</p>
                  <p className="text-sm text-muted-foreground">Question about service</p>
                </div>
                <Badge>1 unread</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
