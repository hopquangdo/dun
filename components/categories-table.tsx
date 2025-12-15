"use client"

import type { Category } from "@/lib/db"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2 } from "lucide-react"
import Link from "next/link"
import { deleteCategory } from "@/app/actions/categories"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export function CategoriesTable({ categories }: { categories: Category[] }) {
  const router = useRouter()
  const { toast } = useToast()

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Bạn có chắc chắn muốn xóa danh mục "${name}"?`)) return

    const result = await deleteCategory(id)
    if (result.success) {
      toast({
        title: "Thành công",
        description: "Đã xóa danh mục",
      })
      router.refresh()
    } else {
      toast({
        title: "Lỗi",
        description: result.error || "Không thể xóa danh mục",
        variant: "destructive",
      })
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Tên danh mục</TableHead>
          <TableHead>Mô tả</TableHead>
          <TableHead className="w-[100px]">Thao tác</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {categories.length === 0 ? (
          <TableRow>
            <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
              Chưa có danh mục nào
            </TableCell>
          </TableRow>
        ) : (
          categories.map((category) => (
            <TableRow key={category.id}>
              <TableCell className="font-medium">{category.name}</TableCell>
              <TableCell className="text-muted-foreground">{category.description || "-"}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Link href={`/dashboard/categories/${category.id}/edit`}>
                    <Button variant="ghost" size="icon">
                      <Pencil className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(category.id, category.name)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
