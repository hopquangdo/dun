import { getProducts } from "@/lib/db"
import { InventoryAdjustmentForm } from "@/components/inventory-adjustment-form"
import { Card } from "@/components/ui/card"

export default async function InventoryAdjustPage() {
  const products = await getProducts()

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Điều chỉnh tồn kho</h1>
        <p className="text-muted-foreground mt-2">Thêm mới phiếu điều chỉnh tồn kho</p>
      </div>

      <Card className="p-6">
        <InventoryAdjustmentForm products={products} />
      </Card>
    </div>
  )
}
