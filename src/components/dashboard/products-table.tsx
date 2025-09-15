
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
import { Dog } from "lucide-react";

interface ProductData {
  id: string;
  name: string;
  inventory: number;
  price: number;
  status: "active" | "archived" | "draft";
}

interface ProductsTableProps {
  data: ProductData[];
}

export function ProductsTable({ data }: ProductsTableProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <Dog className="h-16 w-16 text-muted-foreground" />
        <h3 className="text-xl font-semibold">Oops! Not Found</h3>
        <p className="text-muted-foreground">
          No products matched your search. Try a different term.
        </p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="text-right">Inventory</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((product) => (
          <TableRow key={product.id}>
            <TableCell className="font-medium">{product.name}</TableCell>
            <TableCell>
              <Badge
                variant={
                  product.status === "active"
                    ? "default"
                    : product.status === "draft"
                    ? "secondary"
                    : "destructive"
                }
              >
                {product.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              {formatCurrency(product.price)}
            </TableCell>
            <TableCell className="text-right">{product.inventory}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
