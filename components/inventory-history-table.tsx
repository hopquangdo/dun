"use client"

import type { InventoryAdjustment, Product } from "@/lib/db"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const adjustmentTypeLabels = {
  in: "Nhập thêm",
  out: "Xuất kho",
  damage: "Hàng hỏng",
  loss: "Mất hàng",
  return: "Trả hàng",
  correction: "Điều chỉnh",
}

const adjustmentTypeVariants = {
  in: "default" as const,
  out: "secondary" as const,
  damage: "destructive" as const,
  loss: "destructive" as const,
  return: "default" as const,
  correction: "outline" as const,
}

export function InventoryHistoryTable({
  adjustments,
  products,
}: {
  adjustments: InventoryAdjustment[]
  products: Product[]
}) {
  const getProductName = (productId: string) => {
    return products.find((p) => p.id === productId)?.name || "Không xác định"
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const sortedAdjustments = [...adjustments].sort(
    (a, b) => new Date(b.adjustment_date).getTime() - new Date(a.adjustment_date).getTime(),
  )

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ngày điều chỉnh</TableHead>
            <TableHead>Sản phẩm</TableHead>
            <TableHead>Loại</TableHead>
            <TableHead className="text-right">Số lượng</TableHead>
            <TableHead>Lý do</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedAdjustments.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                Chưa có lịch sử điều chỉnh
              </TableCell>
            </TableRow>
          ) : (
            sortedAdjustments.map((adjustment) => (
              <TableRow key={adjustment.id}>
                <TableCell>{formatDate(adjustment.adjustment_date)}</TableCell>
                <TableCell className="font-medium">{getProductName(adjustment.product_id)}</TableCell>
                <TableCell>
                  <Badge variant={adjustmentTypeVariants[adjustment.adjustment_type]}>
                    {adjustmentTypeLabels[adjustment.adjustment_type]}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-medium">
                  {adjustment.adjustment_type === "in" || adjustment.adjustment_type === "return" ? "+" : "-"}
                  {adjustment.quantity}
                </TableCell>
                <TableCell className="max-w-xs truncate">{adjustment.reason || "-"}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
