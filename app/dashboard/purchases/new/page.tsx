import { getProducts, getPartners } from "@/lib/db"
import { TransactionForm } from "@/components/transaction-form"
import { Card } from "@/components/ui/card"

export default async function NewPurchasePage() {
  const [products, partners] = await Promise.all([getProducts(), getPartners()])
  const suppliers = partners.filter((p) => p.type === "supplier" || p.type === "both")

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tạo đơn nhập hàng</h1>
        <p className="text-muted-foreground mt-2">Thêm đơn nhập hàng mới</p>
      </div>

      <Card className="p-6">
        <TransactionForm type="purchase" products={products} partners={suppliers} />
      </Card>
    </div>
  )
}
