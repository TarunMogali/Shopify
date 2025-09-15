
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface TopCustomersProps {
  data: {
    name: string;
    email: string;
    spend: number;
  }[];
}

export function TopCustomers({ data }: TopCustomersProps) {

  const getAvatarUrl = (index: number) => {
    const placeholder = PlaceHolderImages.find(p => p.id === `customer-${index + 1}`);
    return placeholder ? placeholder.imageUrl : `https://picsum.photos/seed/${101 + index}/100/100`;
  };

  const getAvatarFallback = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Customers</CardTitle>
        <CardDescription>
          Your most valuable customers this month.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {data.map((customer, index) => (
          <div key={customer.email} className="flex items-center gap-4">
            <Avatar className="h-9 w-9">
              <AvatarImage src={getAvatarUrl(index)} alt={customer.name} data-ai-hint="person portrait" />
              <AvatarFallback>{getAvatarFallback(customer.name)}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1 flex-1">
              <p className="text-sm font-medium leading-none">{customer.name}</p>
              <p className="text-sm text-muted-foreground truncate">{customer.email}</p>
            </div>
            <div className="font-medium">{formatCurrency(customer.spend)}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
