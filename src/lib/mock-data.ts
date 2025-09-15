
import { addDays, format, subDays } from "date-fns";

type OrderData = {
  date: string;
  orders: number;
};

type TopCustomerData = {
  name: string;
  email: string;
  spend: number;
};

type ProductData = {
  id: string;
  name: string;
  inventory: number;
  price: number;
  status: "active" | "archived" | "draft";
};

type CustomerData = {
  id: string;
  name: string;
  email: string;
  totalSpent: number;
  joinDate: string;
};

type OrderDetail = {
  id: string;
  customerName: string;
  customerEmail: string;
  date: string;
  status: "pending" | "shipped" | "delivered" | "cancelled";
  amount: number;
}

type MockData = {
  totalRevenue: number;
  totalCustomers: number;
  totalOrders: number;
  abandonedCarts: number;
  checkoutsStarted: number;
  ordersByDate: OrderData[];
  topCustomersBySpend: TopCustomerData[];
  products: ProductData[];
  customers: CustomerData[];
  orders: OrderDetail[];
};

let cachedMockData: MockData | null = null;

function generateMockData(): MockData {
  if (cachedMockData) {
    return cachedMockData;
  }

  const ordersByDate: OrderData[] = [];
  let totalOrders = 0;
  let totalRevenue = 0;

  for (let i = 30; i >= 0; i--) {
    const date = addDays(new Date(), -i);
    const orders = Math.floor(Math.random() * 20) + 5;
    totalOrders += orders;
    totalRevenue += orders * (Math.random() * 150 + 20);
    ordersByDate.push({
      date: format(date, "yyyy-MM-dd"),
      orders: orders,
    });
  }

  const customerNames = ["Liam Johnson", "Olivia Smith", "Noah Williams", "Emma Brown", "Ava Jones", "William Garcia", "Sophia Miller", "James Davis", "Isabella Rodriguez", "Oliver Martinez"];

  const topCustomersBySpend: TopCustomerData[] = customerNames.slice(0, 5).map((name, index) => ({
    name,
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    spend: 5430 - index * 450,
  })).sort((a, b) => b.spend - a.spend);
  
  const customers: CustomerData[] = customerNames.map((name, index) => ({
    id: `cust-${index + 1}`,
    name,
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    totalSpent: Math.floor(Math.random() * 5000) + 500,
    joinDate: format(subDays(new Date(), Math.floor(Math.random() * 365)), "yyyy-MM-dd"),
  }));

  const products: ProductData[] = [
    { id: "prod-001", name: "Eco-friendly Water Bottle", inventory: 150, price: 25.0, status: "active" },
    { id: "prod-002", name: "Organic Cotton T-Shirt", inventory: 300, price: 35.0, status: "active" },
    { id: "prod-003", name: "Recycled-Material Backpack", inventory: 75, price: 80.0, status: "active" },
    { id: "prod-004", name: "Bamboo Toothbrush Set", inventory: 500, price: 15.0, status: "draft" },
    { id: "prod-005", name: "Solar-Powered Charger", inventory: 50, price: 120.0, status: "active" },
    { id: "prod-006", name: "Handmade Ceramic Mug", inventory: 200, price: 45.0, status: "archived" },
  ];

  const orderStatuses: OrderDetail['status'][] = ["pending", "shipped", "delivered", "cancelled"];

  const orders: OrderDetail[] = Array.from({ length: 50 }, (_, i) => {
    const customer = customers[Math.floor(Math.random() * customers.length)];
    return {
      id: `ord-${1001 + i}`,
      customerName: customer.name,
      customerEmail: customer.email,
      date: format(subDays(new Date(), Math.floor(Math.random() * 90)), "yyyy-MM-dd"),
      status: orderStatuses[Math.floor(Math.random() * orderStatuses.length)],
      amount: parseFloat((Math.random() * 200 + 20).toFixed(2)),
    }
  });


  cachedMockData = {
    totalRevenue: totalRevenue,
    totalCustomers: customers.length,
    totalOrders: totalOrders,
    abandonedCarts: 78,
    checkoutsStarted: 123,
    ordersByDate,
    topCustomersBySpend,
    products,
    customers,
    orders,
  };

  return cachedMockData;
}

export function getMockData(): MockData {
  return generateMockData();
}
