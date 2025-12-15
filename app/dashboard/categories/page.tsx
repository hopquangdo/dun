import { getCategories } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus } from "lucide-react"
import Link from "next/link"
import { CategoriesTable } from "@/components/categories-table"

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Danh mục sản phẩm</h1>
          <p className="text-muted-foreground mt-2">Quản lý danh mục sản phẩm</p>
        </div>
        <Link href="/dashboard/categories/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Thêm danh mục
          </Button>
        </Link>
      </div>

      <Card>
        <CategoriesTable categories={categories} />
      </Card>
    </div>
  )
}
