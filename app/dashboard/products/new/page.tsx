import { getCategories, getSuppliers } from "@/lib/db"
import { ProductForm } from "@/components/product-form"
import { Card } from "@/components/ui/card"

export default async function NewProductPage() {
  const categories = await getCategories()
  const suppliers = await getSuppliers()

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Thêm sản phẩm mới</h1>
        <p className="text-muted-foreground mt-2">Tạo sản phẩm mới trong hệ thống</p>
      </div>

      <Card className="p-6">
        <ProductForm categories={categories} suppliers={suppliers} />
      </Card>
    </div>
  )
}
