
import { getMockData } from "@/lib/mock-data";
import { StatCards } from "@/components/dashboard/stat-cards";
import { OrdersChart } from "@/components/dashboard/orders-chart";
import { TopCustomers } from "@/components/dashboard/top-customers";
import { AIInsights } from "@/components/dashboard/ai-insights";
import { BonusEventsCard } from "@/components/dashboard/bonus-events-card";

export default function DashboardPage() {
  const { totalRevenue, totalCustomers, totalOrders, abandonedCarts, checkoutsStarted, ordersByDate, topCustomersBySpend } = getMockData();

  return (
    <div className="space-y-4">
      <StatCards
        totalRevenue={totalRevenue}
        totalCustomers={totalCustomers}
        totalOrders={totalOrders}
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <OrdersChart data={ordersByDate} />
        <div className="lg:col-span-3 space-y-4">
            <TopCustomers data={topCustomersBySpend} />
            <BonusEventsCard abandonedCarts={abandonedCarts} checkoutsStarted={checkoutsStarted} />
        </div>
      </div>
      <AIInsights />
    </div>
  );
}
