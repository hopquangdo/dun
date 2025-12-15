"use client"

import type { Transaction, Partner } from "@/lib/db"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useMemo } from "react"

export function PartnerReportTable({ transactions, partners }: { transactions: Transaction[]; partners: Partner[] }) {
  const partnerStats = useMemo(() => {
    const stats = new Map<
      string,
      {
        name: string
        type: "supplier" | "customer" | "both"
        salesCount: number
        salesAmount: number
        purchaseCount: number
        purchaseAmount: number
      }
    >()

    for (const partner of partners) {
      stats.set(partner.id, {
        name: partner.name,
        type: partner.type,
        salesCount: 0,
        salesAmount: 0,
        purchaseCount: 0,
        purchaseAmount: 0,
      })
    }

    for (const transaction of transactions) {
      if (!transaction.partner_id) continue

      const stat = stats.get(transaction.partner_id)
      if (!stat) continue

      if (transaction.type === "sale") {
        stat.salesCount++
        stat.salesAmount += transaction.final_amount
      } else {
        stat.purchaseCount++
        stat.purchaseAmount += transaction.final_amount
      }
    }

    return Array.from(stats.values())
      .filter((s) => s.salesCount > 0 || s.purchaseCount > 0)
      .sort((a, b) => b.salesAmount + b.purchaseAmount - (a.salesAmount + a.purchaseAmount))
  }, [transactions, partners])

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
          <TableHead>Đối tác</TableHead>
          <TableHead>Loại</TableHead>
          <TableHead className="text-right">Đơn bán</TableHead>
          <TableHead className="text-right">Doanh thu</TableHead>
          <TableHead className="text-right">Đơn nhập</TableHead>
          <TableHead className="text-right">Chi phí</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {partnerStats.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
              Chưa có dữ liệu
            </TableCell>
          </TableRow>
        ) : (
          partnerStats.map((stat, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">{stat.name}</TableCell>
              <TableCell>
                <Badge variant={stat.type === "customer" ? "default" : "secondary"}>
                  {stat.type === "customer" ? "Khách hàng" : stat.type === "supplier" ? "Nhà cung cấp" : "Cả hai"}
                </Badge>
              </TableCell>
              <TableCell className="text-right">{stat.salesCount || "-"}</TableCell>
              <TableCell className="text-right">
                {stat.salesAmount > 0 ? formatCurrency(stat.salesAmount) : "-"}
              </TableCell>
              <TableCell className="text-right">{stat.purchaseCount || "-"}</TableCell>
              <TableCell className="text-right">
                {stat.purchaseAmount > 0 ? formatCurrency(stat.purchaseAmount) : "-"}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
