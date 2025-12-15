import { CategoryForm } from "@/components/category-form"
import { Card } from "@/components/ui/card"

export default function NewCategoryPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Thêm danh mục mới</h1>
        <p className="text-muted-foreground mt-2">Tạo danh mục sản phẩm mới</p>
      </div>

      <Card className="p-6">
        <CategoryForm />
      </Card>
    </div>
  )
}
