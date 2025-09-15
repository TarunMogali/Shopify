
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShoppingBasket, ChevronsRight } from "lucide-react";

interface BonusEventsCardProps {
  abandonedCarts: number;
  checkoutsStarted: number;
}

export function BonusEventsCard({ abandonedCarts, checkoutsStarted }: BonusEventsCardProps) {
  const conversionRate = checkoutsStarted > 0 ? ((checkoutsStarted - abandonedCarts) / checkoutsStarted) * 100 : 0;
    
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle>Checkout Funnel</CardTitle>
        <CardDescription>Performance of custom checkout events.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex items-center">
            <div className="flex items-center gap-2">
                <ChevronsRight className="h-6 w-6 text-muted-foreground" />
                <div>
                    <p className="font-bold">{checkoutsStarted}</p>
                    <p className="text-xs text-muted-foreground">Checkouts Started</p>
                </div>
            </div>
        </div>
        <div className="flex items-center">
            <div className="flex items-center gap-2">
                <ShoppingBasket className="h-6 w-6 text-muted-foreground" />
                <div>
                    <p className="font-bold">{abandonedCarts}</p>
                    <p className="text-xs text-muted-foreground">Carts Abandoned</p>
                </div>
            </div>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
            <p className="text-sm font-medium">Checkout Conversion</p>
            <p className="text-lg font-bold text-primary">{conversionRate.toFixed(1)}%</p>
        </div>
      </CardContent>
    </Card>
  );
}
