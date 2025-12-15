"use client"

import type { Product, Partner, PriceHistory } from "@/lib/db"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { TrendingDown, TrendingUp } from "lucide-react"

export function PriceComparisonTable({
  products,
  suppliers,
  priceHistory,
}: {
  products: Product[]
  suppliers: Partner[]
  priceHistory: PriceHistory[]
}) {
  const [selectedProduct, setSelectedProduct] = useState(products[0]?.id || "")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  const productPriceHistory = priceHistory.filter((ph) => ph.product_id === selectedProduct)

  // Group by supplier and get latest price
  const supplierPrices = new Map<string, { price: number; date: string; history: PriceHistory[] }>()

  for (const supplier of suppliers) {
    const supplierHistory = productPriceHistory.filter((ph) => ph.supplier_id === supplier.id)
    if (supplierHistory.length > 0) {
      const sorted = [...supplierHistory].sort(
        (a, b) => new Date(b.effective_date).getTime() - new Date(a.effective_date).getTime(),
      )
      supplierPrices.set(supplier.id, {
        price: sorted[0].purchase_price,
        date: sorted[0].effective_date,
        history: sorted,
      })
    }
  }

  // Find current product supplier and price
  const currentProduct = products.find((p) => p.id === selectedProduct)
  const currentSupplier = suppliers.find((s) => s.id === currentProduct?.supplier_id)

  // Find min and max prices
  const prices = Array.from(supplierPrices.values()).map((sp) => sp.price)
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0

  return (
    <div className="space-y-4">
      <div className="space-y-2 max-w-sm">
        <Label>Chọn sản phẩm</Label>
        <Select value={selectedProduct} onValueChange={setSelectedProduct}>
          <SelectTrigger>
            <SelectValue placeholder="Chọn sản phẩm" />
          </SelectTrigger>
          <SelectContent>
            {products.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {currentProduct && (
        <div className="p-4 bg-muted/30 rounded-lg space-y-2">
          <p className="text-sm text-muted-foreground">Giá hiện tại</p>
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">{currentProduct.name}</p>
              {currentSupplier && <p className="text-sm text-muted-foreground">NCC: {currentSupplier.name}</p>}
            </div>
            <p className="text-xl font-bold text-primary">{formatCurrency(currentProduct.purchase_price)}</p>
          </div>
        </div>
      )}

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nhà cung cấp</TableHead>
              <TableHead className="text-right">Giá nhập</TableHead>
              <TableHead className="text-right">Cập nhật lần cuối</TableHead>
              <TableHead className="text-right">Số lần thay đổi</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {suppliers.map((supplier) => {
              const supplierData = supplierPrices.get(supplier.id)
              if (!supplierData) {
                return (
                  <TableRow key={supplier.id}>
                    <TableCell className="font-medium">{supplier.name}</TableCell>
                    <TableCell className="text-right text-muted-foreground" colSpan={4}>
                      Chưa có dữ liệu giá
                    </TableCell>
                  </TableRow>
                )
              }

              const isMinPrice = supplierData.price === minPrice && prices.length > 1
              const isMaxPrice = supplierData.price === maxPrice && prices.length > 1
              const isCurrent = supplier.id === currentProduct?.supplier_id

              return (
                <TableRow key={supplier.id} className={isCurrent ? "bg-primary/5" : ""}>
                  <TableCell className="font-medium">
                    {supplier.name}
                    {isCurrent && (
                      <Badge variant="secondary" className="ml-2">
                        Đang dùng
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={isMinPrice ? "text-chart-2 font-bold" : isMaxPrice ? "text-destructive" : ""}>
                      {formatCurrency(supplierData.price)}
                    </span>
                  </TableCell>
                  <TableCell className="text-right text-sm text-muted-foreground">
                    {new Date(supplierData.date).toLocaleDateString("vi-VN")}
                  </TableCell>
                  <TableCell className="text-right">{supplierData.history.length}</TableCell>
                  <TableCell>
                    {isMinPrice && (
                      <Badge variant="default" className="bg-chart-2">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        Tốt nhất
                      </Badge>
                    )}
                    {isMaxPrice && (
                      <Badge variant="destructive">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Cao nhất
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              )
            })}
            {supplierPrices.size === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  Chưa có dữ liệu lịch sử giá cho sản phẩm này
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {supplierPrices.size > 1 && (
        <div className="p-4 bg-muted/30 rounded-lg">
          <p className="text-sm font-medium mb-2">Phân tích giá</p>
          <div className="grid gap-2 md:grid-cols-3">
            <div>
              <p className="text-xs text-muted-foreground">Giá thấp nhất</p>
              <p className="text-lg font-bold text-chart-2">{formatCurrency(minPrice)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Giá cao nhất</p>
              <p className="text-lg font-bold text-destructive">{formatCurrency(maxPrice)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Chênh lệch</p>
              <p className="text-lg font-bold">{formatCurrency(maxPrice - minPrice)}</p>
              <p className="text-xs text-muted-foreground">
                ({(((maxPrice - minPrice) / minPrice) * 100).toFixed(1)}%)
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
