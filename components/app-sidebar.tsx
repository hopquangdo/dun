"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  TrendingDown,
  Wallet,
  PackageOpen,
  BarChart3,
  History,
  TrendingUp,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar"

const menuItems = [
  {
    title: "Tổng quan",
    items: [{ title: "Bảng điều khiển", icon: LayoutDashboard, href: "/dashboard" }],
  },
  {
    title: "Quản lý",
    items: [
      { title: "Sản phẩm", icon: Package, href: "/dashboard/products" },
      { title: "Danh mục", icon: PackageOpen, href: "/dashboard/categories" },
      { title: "Đối tác", icon: Users, href: "/dashboard/partners" },
    ],
  },
  {
    title: "Giao dịch",
    items: [
      { title: "Bán hàng", icon: ShoppingCart, href: "/dashboard/sales" },
      { title: "Nhập hàng", icon: TrendingDown, href: "/dashboard/purchases" },
      { title: "Thanh toán", icon: Wallet, href: "/dashboard/payments" },
    ],
  },
  {
    title: "Kho hàng",
    items: [
      { title: "Tồn kho", icon: Package, href: "/dashboard/inventory" },
      { title: "Lịch sử điều chỉnh", icon: History, href: "/dashboard/inventory/history" },
    ],
  },
  {
    title: "Báo cáo",
    items: [
      { title: "Báo cáo", icon: BarChart3, href: "/dashboard/reports" },
      { title: "Lịch sử giá", icon: TrendingUp, href: "/dashboard/price-history" },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Package className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg">QuanLyBH</h1>
            <p className="text-xs text-muted-foreground">Quản lý bán hàng</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {menuItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link href={item.href}>
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
