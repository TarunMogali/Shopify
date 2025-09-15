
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
import { Cat } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CustomerData {
  id: string;
  name: string;
  email: string;
  totalSpent: number;
  joinDate: string;
}

interface CustomersTableProps {
  data: CustomerData[];
}

export function CustomersTable({ data }: CustomersTableProps) {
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
  
  const getAvatarFallback = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <Cat className="h-16 w-16 text-muted-foreground" />
        <h3 className="text-xl font-semibold">No Customers Found</h3>
        <p className="text-muted-foreground">
          No customers matched your search. Try a different term.
        </p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Customer</TableHead>
          <TableHead>Join Date</TableHead>
          <TableHead className="text-right">Total Spent</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((customer) => (
          <TableRow key={customer.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={`https://picsum.photos/seed/${customer.id}/100/100`} data-ai-hint="person portrait" />
                  <AvatarFallback>{getAvatarFallback(customer.name)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-0.5">
                    <p className="font-medium">{customer.name}</p>
                    <p className="text-xs text-muted-foreground">{customer.email}</p>
                </div>
              </div>
            </TableCell>
            <TableCell>{formatDate(customer.joinDate)}</TableCell>
            <TableCell className="text-right">
              {formatCurrency(customer.totalSpent)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
