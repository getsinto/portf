import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function OrdersPage() {
  const orders = [
    { id: "1", service: "Website Development", status: "in-progress", date: "2024-01-15", progress: 75, estimated: "2024-01-30" },
    { id: "2", service: "Logo Design", status: "completed", date: "2024-01-10", progress: 100, estimated: "2024-01-12" },
    { id: "3", service: "Mobile App", status: "pending", date: "2024-01-20", progress: 0, estimated: "2024-02-15" },
    { id: "4", service: "Branding Package", status: "in-progress", date: "2024-01-18", progress: 45, estimated: "2024-02-01" },
    { id: "5", service: "SEO Optimization", status: "completed", date: "2024-01-05", progress: 100, estimated: "2024-01-10" },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "success" | "warning" | "pending" | "destructive"> = {
      "completed": "success",
      "in-progress": "warning",
      "pending": "pending",
      "cancelled": "destructive",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">My Orders</h1>
        <p className="text-muted-foreground">
          Track and manage all your project orders
        </p>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All ({orders.length})</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress (2)</TabsTrigger>
          <TabsTrigger value="completed">Completed (2)</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled (0)</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-6">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold">{order.service}</h3>
                        {getStatusBadge(order.status)}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                        <div>
                          <span className="font-medium">Order Date:</span> {new Date(order.date).toLocaleDateString()}
                        </div>
                        <div>
                          <span className="font-medium">Estimated Completion:</span> {new Date(order.estimated).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{order.progress}%</span>
                        </div>
                        <Progress value={order.progress} />
                      </div>
                    </div>

                    <Button asChild>
                      <Link href={`/dashboard/orders/${order.id}`}>
                        View Details
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-4">
          <div className="grid gap-6">
            {orders.filter(o => o.status === "in-progress").map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold">{order.service}</h3>
                        {getStatusBadge(order.status)}
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{order.progress}%</span>
                        </div>
                        <Progress value={order.progress} />
                      </div>
                    </div>
                    <Button asChild>
                      <Link href={`/dashboard/orders/${order.id}`}>View</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-6">
            {orders.filter(o => o.status === "completed").map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold">{order.service}</h3>
                        {getStatusBadge(order.status)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Completed on {new Date(order.estimated).toLocaleDateString()}
                      </div>
                    </div>
                    <Button asChild variant="outline">
                      <Link href={`/dashboard/orders/${order.id}`}>View</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cancelled">
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No cancelled orders</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

