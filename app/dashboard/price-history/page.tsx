import { getProducts, getPartners, getPriceHistory } from "@/lib/db"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PriceComparisonTable } from "@/components/price-comparison-table"
import { PriceHistoryChart } from "@/components/price-history-chart"

export default async function PriceHistoryPage() {
  const [products, suppliers, priceHistory] = await Promise.all([getProducts(), getPartners(), getPriceHistory()])

  const supplierList = suppliers.filter((p) => p.type === "supplier" || p.type === "both")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Lịch sử giá & So sánh</h1>
        <p className="text-muted-foreground mt-2">Theo dõi biến động giá và so sánh giá từ các nhà cung cấp</p>
      </div>

      <Tabs defaultValue="comparison" className="space-y-4">
        <TabsList>
          <TabsTrigger value="comparison">So sánh giá NCC</TabsTrigger>
          <TabsTrigger value="history">Lịch sử biến động</TabsTrigger>
        </TabsList>

        <TabsContent value="comparison">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">So sánh giá từ các nhà cung cấp</h3>
            <PriceComparisonTable products={products} suppliers={supplierList} priceHistory={priceHistory} />
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Biểu đồ biến động giá theo thời gian</h3>
            <PriceHistoryChart products={products} suppliers={supplierList} priceHistory={priceHistory} />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
