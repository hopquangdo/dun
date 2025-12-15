"use client"

import type { Product, Category } from "@/lib/db"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Pencil, Trash2 } from "lucide-react"
import Link from "next/link"
import { deleteProduct } from "@/app/actions/products"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export function ProductsTable({
  products,
  categories,
}: {
  products: Product[]
  categories: Category[]
}) {
  const router = useRouter()
  const { toast } = useToast()

  const getCategoryName = (categoryId: string | null) => {
    if (!categoryId) return "-"
    return categories.find((c) => c.id === categoryId)?.name || "-"
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${name}"?`)) return

    const result = await deleteProduct(id)
    if (result.success) {
      toast({
        title: "Thành công",
        description: "Đã xóa sản phẩm",
      })
      router.refresh()
    } else {
      toast({
        title: "Lỗi",
        description: result.error || "Không thể xóa sản phẩm",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tên sản phẩm</TableHead>
            <TableHead>Danh mục</TableHead>
            <TableHead>Đơn vị</TableHead>
            <TableHead className="text-right">Giá nhập</TableHead>
            <TableHead className="text-right">Giá bán</TableHead>
            <TableHead className="text-right">Tồn kho</TableHead>
            <TableHead className="w-[100px]">Thao tác</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                Chưa có sản phẩm nào
              </TableCell>
            </TableRow>
          ) : (
            products.map((product) => {
              const isLowStock = product.current_stock <= product.min_stock
              return (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{getCategoryName(product.category_id)}</TableCell>
                  <TableCell>{product.unit}</TableCell>
                  <TableCell className="text-right">{formatCurrency(product.purchase_price)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(product.selling_price)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <span>{product.current_stock}</span>
                      {isLowStock && (
                        <Badge variant="destructive" className="text-xs">
                          Thấp
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Link href={`/dashboard/products/${product.id}/edit`}>
                        <Button variant="ghost" size="icon">
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id, product.name)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}
