"use client"

import type { Transaction } from "@/lib/db"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

export function SalesReportChart({ transactions }: { transactions: Transaction[] }) {
  // Group transactions by month
  const monthlyData = new Map<string, { sales: number; purchases: number }>()

  for (const transaction of transactions) {
    const date = new Date(transaction.transaction_date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`

    const current = monthlyData.get(monthKey) || { sales: 0, purchases: 0 }

    if (transaction.type === "sale") {
      current.sales += transaction.final_amount
    } else {
      current.purchases += transaction.final_amount
    }

    monthlyData.set(monthKey, current)
  }

  // Convert to array and format
  const chartData = Array.from(monthlyData.entries())
    .map(([month, data]) => ({
      month: new Date(month + "-01").toLocaleDateString("vi-VN", { month: "short", year: "numeric" }),
      "Doanh thu": data.sales,
      "Chi phí": data.purchases,
      "Lợi nhuận": data.sales - data.purchases,
    }))
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-6) // Last 6 months

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      notation: "compact",
      compactDisplay: "short",
    }).format(value)
  }

  if (chartData.length === 0) {
    return (
      <div className="h-[300px] flex items-center justify-center text-muted-foreground">
        Chưa có dữ liệu để hiển thị
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="month" className="text-xs" />
        <YAxis tickFormatter={formatCurrency} className="text-xs" />
        <Tooltip
          formatter={(value: number) => formatCurrency(value)}
          contentStyle={{
            backgroundColor: "hsl(var(--background))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "8px",
          }}
        />
        <Legend />
        <Bar dataKey="Doanh thu" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="Chi phí" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="Lợi nhuận" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
