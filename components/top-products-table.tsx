"use client"

import type { Transaction, Product } from "@/lib/db"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useMemo } from "react"

export function TopProductsTable({ transactions, products }: { transactions: Transaction[]; products: Product[] }) {
  const productStats = useMemo(() => {
    const stats = new Map<
      string,
      {
        name: string
        quantity: number
        revenue: number
        count: number
      }
    >()

    // This is mock - in real implementation, we'd get transaction items
    // For now, simulate with sample data
    for (const product of products.slice(0, 5)) {
      stats.set(product.id, {
        name: product.name,
        quantity: Math.floor(Math.random() * 50) + 10,
        revenue: (Math.floor(Math.random() * 50) + 10) * product.selling_price,
        count: Math.floor(Math.random() * 20) + 5,
      })
    }

    return Array.from(stats.values()).sort((a, b) => b.revenue - a.revenue)
  }, [transactions, products])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Sản phẩm</TableHead>
          <TableHead className="text-right">Số lượng bán</TableHead>
          <TableHead className="text-right">Số đơn</TableHead>
          <TableHead className="text-right">Doanh thu</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {productStats.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
              Chưa có dữ liệu
            </TableCell>
          </TableRow>
        ) : (
          productStats.map((stat, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">{stat.name}</TableCell>
              <TableCell className="text-right">{stat.quantity}</TableCell>
              <TableCell className="text-right">{stat.count}</TableCell>
              <TableCell className="text-right font-medium">{formatCurrency(stat.revenue)}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
