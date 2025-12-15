import { getTransactions, getProducts, getPartners, getPayments, getDebtSummary } from "@/lib/db"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SalesReportChart } from "@/components/sales-report-chart"
import { TopProductsTable } from "@/components/top-products-table"
import { PartnerReportTable } from "@/components/partner-report-table"
import { DetailedReportsView } from "@/components/detailed-reports-view"

export default async function ReportsPage() {
  const [transactions, products, partners, payments, debtSummary] = await Promise.all([
    getTransactions(),
    getProducts(),
    getPartners(),
    getPayments(),
    getDebtSummary(),
  ])

  const sales = transactions.filter((t) => t.type === "sale")
  const purchases = transactions.filter((t) => t.type === "purchase")

  const totalRevenue = sales.reduce((sum, t) => sum + t.final_amount, 0)
  const totalCost = purchases.reduce((sum, t) => sum + t.final_amount, 0)
  const totalProfit = totalRevenue - totalCost

  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Báo cáo & Phân tích</h1>
        <p className="text-muted-foreground mt-2">Thống kê kinh doanh và phân tích dữ liệu</p>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Tổng doanh thu</p>
            <p className="text-2xl font-bold text-chart-2">{formatCurrency(totalRevenue)}</p>
            <p className="text-xs text-muted-foreground">{sales.length} đơn bán</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Tổng chi phí</p>
            <p className="text-2xl font-bold text-destructive">{formatCurrency(totalCost)}</p>
            <p className="text-xs text-muted-foreground">{purchases.length} đơn nhập</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Lợi nhuận</p>
            <p className="text-2xl font-bold text-primary">{formatCurrency(totalProfit)}</p>
            <p className="text-xs text-muted-foreground">
              {totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : 0}% biên lợi nhuận
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Đã thu</p>
            <p className="text-2xl font-bold">{formatCurrency(totalPaid)}</p>
            <p className="text-xs text-muted-foreground">{payments.length} giao dịch</p>
          </div>
        </Card>
      </div>

      {/* Detailed Reports */}
      <Tabs defaultValue="detailed" className="space-y-4">
        <TabsList>
          <TabsTrigger value="detailed">Báo cáo chi tiết</TabsTrigger>
          <TabsTrigger value="sales">Doanh thu</TabsTrigger>
          <TabsTrigger value="products">Sản phẩm</TabsTrigger>
          <TabsTrigger value="partners">Đối tác</TabsTrigger>
          <TabsTrigger value="inventory">Tồn kho</TabsTrigger>
        </TabsList>

        <TabsContent value="detailed">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Báo cáo doanh thu & số lượng theo thời gian</h3>
            <DetailedReportsView transactions={transactions} />
          </Card>
        </TabsContent>

        <TabsContent value="sales">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Biểu đồ doanh thu theo thời gian</h3>
            <SalesReportChart transactions={transactions} />
          </Card>
        </TabsContent>

        <TabsContent value="products">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Sản phẩm bán chạy</h3>
            <TopProductsTable transactions={sales} products={products} />
          </Card>
        </TabsContent>

        <TabsContent value="partners">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Báo cáo theo đối tác</h3>
            <PartnerReportTable transactions={transactions} partners={partners} />
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Tình trạng tồn kho</h3>
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Tổng sản phẩm</p>
                  <p className="text-2xl font-bold">{products.length}</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Sản phẩm sắp hết</p>
                  <p className="text-2xl font-bold text-destructive">
                    {products.filter((p) => p.current_stock <= p.min_stock).length}
                  </p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Giá trị tồn kho</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(products.reduce((sum, p) => sum + p.current_stock * p.purchase_price, 0))}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-sm">Sản phẩm cần nhập thêm</h4>
                <div className="border rounded-lg overflow-hidden">
                  {products
                    .filter((p) => p.current_stock <= p.min_stock)
                    .map((product) => (
                      <div key={product.id} className="flex justify-between items-center p-3 border-b last:border-b-0">
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Tồn: {product.current_stock} {product.unit}
                          </p>
                        </div>
                        <span className="text-sm text-destructive font-medium">
                          Cần nhập: {Math.max(0, product.min_stock * 2 - product.current_stock)} {product.unit}
                        </span>
                      </div>
                    ))}
                  {products.filter((p) => p.current_stock <= p.min_stock).length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">Tất cả sản phẩm đều đủ tồn kho</div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
