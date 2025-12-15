import { getProducts, getCategories } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus } from "lucide-react"
import Link from "next/link"
import { InventoryTable } from "@/components/inventory-table"

export default async function InventoryPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quản lý tồn kho</h1>
          <p className="text-muted-foreground mt-2">Theo dõi và điều chỉnh tồn kho</p>
        </div>
        <Link href="/dashboard/inventory/adjust">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Điều chỉnh tồn kho
          </Button>
        </Link>
      </div>

      <Card>
        <InventoryTable products={products} categories={categories} />
      </Card>
    </div>
  )
}
