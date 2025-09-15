
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Ghost } from "lucide-react";

type OrderDetail = {
  id: string;
  customerName: string;
  customerEmail: string;
  date: string;
  status: "pending" | "shipped" | "delivered" | "cancelled";
  amount: number;
}

interface OrdersTableProps {
  data: OrderDetail[];
}

export function OrdersTable({ data }: OrdersTableProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <Ghost className="h-16 w-16 text-muted-foreground" />
        <h3 className="text-xl font-semibold">No Orders Found</h3>
        <p className="text-muted-foreground">
          No orders matched your search. Try a different term.
        </p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order ID</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-mono text-xs">{order.id}</TableCell>
            <TableCell>
                <div className="font-medium">{order.customerName}</div>
                <div className="text-muted-foreground text-xs">{order.customerEmail}</div>
            </TableCell>
            <TableCell>{formatDate(order.date)}</TableCell>
            <TableCell>
              <Badge
                variant={
                  order.status === "delivered"
                    ? "default"
                    : order.status === "shipped"
                    ? "secondary"
                    : order.status === "pending"
                    ? "outline"
                    : "destructive"
                }
                className={order.status === 'pending' ? 'animate-pulse' : ''}
              >
                {order.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              {formatCurrency(order.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
