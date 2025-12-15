import { Card } from "@/components/ui/card"
import { Package, Users, ShoppingCart, TrendingUp, AlertTriangle, DollarSign } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bảng điều khiển</h1>
        <p className="text-muted-foreground mt-2">Tổng quan về hoạt động kinh doanh</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tổng sản phẩm</p>
              <p className="text-2xl font-bold">245</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-chart-2/20 rounded-lg">
              <ShoppingCart className="w-6 h-6 text-chart-2" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Đơn hàng hôm nay</p>
              <p className="text-2xl font-bold">18</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-chart-3/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-chart-3" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Doanh thu tháng</p>
              <p className="text-2xl font-bold">125M</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-chart-1/20 rounded-lg">
              <Users className="w-6 h-6 text-chart-1" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Đối tác</p>
              <p className="text-2xl font-bold">89</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Alerts and Quick Info */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            <h2 className="font-semibold">Cảnh báo tồn kho</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm">Bút bi Thiên Long</span>
              <span className="text-sm font-medium text-destructive">Còn 15 cây</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm">Laptop Dell XPS 13</span>
              <span className="text-sm font-medium text-destructive">Còn 2 cái</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm">Bàn phím cơ</span>
              <span className="text-sm font-medium text-destructive">Còn 5 cái</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-chart-1" />
            <h2 className="font-semibold">Công nợ</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-muted-foreground">Phải thu</span>
                <span className="text-sm font-semibold text-chart-2">45,000,000đ</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-chart-2 w-[60%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-muted-foreground">Phải trả</span>
                <span className="text-sm font-semibold text-destructive">28,000,000đ</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-destructive w-[40%]" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
