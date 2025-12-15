import { getProducts, getPartners } from "@/lib/db"
import { TransactionForm } from "@/components/transaction-form"
import { Card } from "@/components/ui/card"

export default async function NewSalePage() {
  const [products, partners] = await Promise.all([getProducts(), getPartners()])
  const customers = partners.filter((p) => p.type === "customer" || p.type === "both")

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tạo đơn bán hàng</h1>
        <p className="text-muted-foreground mt-2">Thêm đơn hàng bán mới</p>
      </div>

      <Card className="p-6">
        <TransactionForm type="sale" products={products} partners={customers} />
      </Card>
    </div>
  )
}
