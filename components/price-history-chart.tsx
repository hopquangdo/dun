"use client"

import type { Product, Partner, PriceHistory } from "@/lib/db"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from "recharts"

export function PriceHistoryChart({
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

  const productPriceHistory = priceHistory
    .filter((ph) => ph.product_id === selectedProduct)
    .sort((a, b) => new Date(a.effective_date).getTime() - new Date(b.effective_date).getTime())

  // Create chart data grouped by date
  const chartData = productPriceHistory.map((ph) => {
    const supplier = suppliers.find((s) => s.id === ph.supplier_id)
    return {
      date: new Date(ph.effective_date).toLocaleDateString("vi-VN"),
      fullDate: ph.effective_date,
      [supplier?.name || "Unknown"]: ph.purchase_price,
      supplier: supplier?.name || "Unknown",
    }
  })

  // Get unique suppliers for this product
  const productSuppliers = [
    ...new Set(
      productPriceHistory.map((ph) => {
        const supplier = suppliers.find((s) => s.id === ph.supplier_id)
        return supplier?.name || "Unknown"
      }),
    ),
  ]

  const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"]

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

      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
            <Tooltip formatter={(value: number) => formatCurrency(value)} labelStyle={{ color: "#000" }} />
            <Legend />
            {productSuppliers.map((supplier, index) => (
              <Line
                key={supplier}
                type="monotone"
                dataKey={supplier}
                stroke={colors[index % colors.length]}
                strokeWidth={2}
                dot={{ r: 4 }}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-[400px] border rounded-lg bg-muted/10">
          <p className="text-muted-foreground">Chưa có dữ liệu lịch sử giá cho sản phẩm này</p>
        </div>
      )}
    </div>
  )
}
