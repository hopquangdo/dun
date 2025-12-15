import { getCategoryById } from "@/lib/db"
import { CategoryForm } from "@/components/category-form"
import { Card } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const category = await getCategoryById(id)

  if (!category) {
    notFound()
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Chỉnh sửa danh mục</h1>
        <p className="text-muted-foreground mt-2">Cập nhật thông tin danh mục</p>
      </div>

      <Card className="p-6">
        <CategoryForm category={category} />
      </Card>
    </div>
  )
}
