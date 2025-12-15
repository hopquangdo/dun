import { getInventoryAdjustments, getProducts } from "@/lib/db"
import { Card } from "@/components/ui/card"
import { InventoryHistoryTable } from "@/components/inventory-history-table"

export default async function InventoryHistoryPage() {
  const [adjustments, products] = await Promise.all([getInventoryAdjustments(), getProducts()])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Lịch sử điều chỉnh</h1>
        <p className="text-muted-foreground mt-2">Xem lịch sử các lần điều chỉnh tồn kho</p>
      </div>

      <Card>
        <InventoryHistoryTable adjustments={adjustments} products={products} />
      </Card>
    </div>
  )
}
