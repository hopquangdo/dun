import { getProductById, getCategories, getSuppliers } from "@/lib/db"
import { ProductForm } from "@/components/product-form"
import { Card } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const [product, categories, suppliers] = await Promise.all([getProductById(id), getCategories(), getSuppliers()])

  if (!product) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Chỉnh sửa sản phẩm</h1>
        <p className="text-muted-foreground mt-2">Cập nhật thông tin sản phẩm</p>
      </div>

      <Card className="p-6">
        <ProductForm product={product} categories={categories} suppliers={suppliers} />
      </Card>
    </div>
  )
}
