"use client"

import type { Product, Category } from "@/lib/db"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export function InventoryTable({
  products,
  categories,
}: {
  products: Product[]
  categories: Category[]
}) {
  const [searchTerm, setSearchTerm] = useState("")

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

  const getStockStatus = (currentStock: number, minStock: number) => {
    if (currentStock <= 0) return { label: "Hết hàng", variant: "destructive" as const }
    if (currentStock <= minStock) return { label: "Sắp hết", variant: "destructive" as const }
    if (currentStock <= minStock * 2) return { label: "Thấp", variant: "secondary" as const }
    return { label: "Đủ", variant: "default" as const }
  }

  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const totalStockValue = products.reduce((sum, product) => sum + product.current_stock * product.purchase_price, 0)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex-1 max-w-sm">
          <Input
            placeholder="Tìm kiếm sản phẩm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Tổng giá trị tồn kho</div>
          <div className="text-2xl font-bold text-primary">{formatCurrency(totalStockValue)}</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Sản phẩm</TableHead>
              <TableHead>Danh mục</TableHead>
              <TableHead>Đơn vị</TableHead>
              <TableHead className="text-right">Tồn kho</TableHead>
              <TableHead className="text-right">Tồn tối thiểu</TableHead>
              <TableHead className="text-right">Giá nhập</TableHead>
              <TableHead className="text-right">Giá trị</TableHead>
              <TableHead>Trạng thái</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                  {searchTerm ? "Không tìm thấy sản phẩm" : "Chưa có sản phẩm nào"}
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((product) => {
                const status = getStockStatus(product.current_stock, product.min_stock)
                const stockValue = product.current_stock * product.purchase_price
                return (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{getCategoryName(product.category_id)}</TableCell>
                    <TableCell>{product.unit}</TableCell>
                    <TableCell className="text-right font-medium">{product.current_stock}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{product.min_stock}</TableCell>
                    <TableCell className="text-right">{formatCurrency(product.purchase_price)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(stockValue)}</TableCell>
                    <TableCell>
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
