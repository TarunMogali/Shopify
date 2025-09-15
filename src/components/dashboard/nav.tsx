
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { AppLogo } from "@/components/icons";
import { LayoutDashboard, Settings, Package, ShoppingCart, Users, LifeBuoy } from "lucide-react";
import { Button } from "../ui/button";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/orders", label: "Orders", icon: ShoppingCart },
  { href: "/dashboard/customers", label: "Customers", icon: Users },
  { href: "/dashboard/products", label: "Products", icon: Package },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
  { href: "/dashboard/support", label: "Support", icon: LifeBuoy },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-4">
          <AppLogo className="text-primary w-8 h-8" />
          <span className="text-lg font-semibold text-sidebar-foreground">
            Insights Pilot
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1">
        <SidebarMenu className="p-2">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
                <Link href={item.href} className="w-full">
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className="w-full justify-start"
                  >
                    <item.icon className="w-4 h-4 mr-2" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 border-t border-sidebar-border mt-auto">
         <div className="flex flex-col gap-2 p-2 text-xs text-sidebar-foreground/70">
            <Link href="/dashboard/support">
              <Button variant="ghost" className="w-full justify-start">Help & Support</Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" className="w-full justify-start">Logout</Button>
            </Link>
        </div>
      </SidebarFooter>
    </div>
  );
}
