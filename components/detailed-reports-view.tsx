"use client"

import type { Transaction } from "@/lib/db"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from "recharts"

type TimeRange = "day" | "week" | "month" | "year"

export function DetailedReportsView({ transactions }: { transactions: Transaction[] }) {
  const [timeRange, setTimeRange] = useState<TimeRange>("month")
  const [reportType, setReportType] = useState<"revenue" | "quantity">("revenue")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  const groupByTime = (transactions: Transaction[], range: TimeRange) => {
    const groups = new Map<string, { sales: number; purchases: number; salesQty: number; purchasesQty: number }>()

    for (const transaction of transactions) {
      const date = new Date(transaction.transaction_date)
      let key = ""

      switch (range) {
        case "day":
          key = date.toLocaleDateString("vi-VN")
          break
        case "week":
          const weekStart = new Date(date)
          weekStart.setDate(date.getDate() - date.getDay())
          key = `Tuần ${weekStart.toLocaleDateString("vi-VN")}`
          break
        case "month":
          key = `${date.getMonth() + 1}/${date.getFullYear()}`
          break
        case "year":
          key = date.getFullYear().toString()
          break
      }

      if (!groups.has(key)) {
        groups.set(key, { sales: 0, purchases: 0, salesQty: 0, purchasesQty: 0 })
      }

      const group = groups.get(key)!
      if (transaction.type === "sale") {
        group.sales += transaction.final_amount
        group.salesQty += 1
      } else {
        group.purchases += transaction.final_amount
        group.purchasesQty += 1
      }
    }

    return Array.from(groups.entries())
      .map(([period, data]) => ({
        period,
        sales: data.sales,
        purchases: data.purchases,
        salesQty: data.salesQty,
        purchasesQty: data.purchasesQty,
        profit: data.sales - data.purchases,
      }))
      .sort((a, b) => a.period.localeCompare(b.period))
  }

  const reportData = groupByTime(transactions, timeRange)

  const totalSales = reportData.reduce((sum, item) => sum + item.sales, 0)
  const totalPurchases = reportData.reduce((sum, item) => sum + item.purchases, 0)
  const totalProfit = totalSales - totalPurchases
  const totalSalesQty = reportData.reduce((sum, item) => sum + item.salesQty, 0)
  const totalPurchasesQty = reportData.reduce((sum, item) => sum + item.purchasesQty, 0)

  const getTimeRangeLabel = (range: TimeRange) => {
    switch (range) {
      case "day":
        return "Ngày"
      case "week":
        return "Tuần"
      case "month":
        return "Tháng"
      case "year":
        return "Năm"
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 max-w-md">
        <div className="space-y-2">
          <Label>Loại báo cáo</Label>
          <Select value={reportType} onValueChange={(value: any) => setReportType(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="revenue">Doanh thu (VNĐ)</SelectItem>
              <SelectItem value="quantity">Số lượng đơn</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Khoảng thời gian</Label>
          <Select value={timeRange} onValueChange={(value: any) => setTimeRange(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Theo ngày</SelectItem>
              <SelectItem value="week">Theo tuần</SelectItem>
              <SelectItem value="month">Theo tháng</SelectItem>
              <SelectItem value="year">Theo năm</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="p-4 bg-muted/30 rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Tổng bán</p>
          <p className="text-xl font-bold text-chart-2">
            {reportType === "revenue" ? formatCurrency(totalSales) : `${totalSalesQty} đơn`}
          </p>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Tổng nhập</p>
          <p className="text-xl font-bold text-destructive">
            {reportType === "revenue" ? formatCurrency(totalPurchases) : `${totalPurchasesQty} đơn`}
          </p>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Lợi nhuận</p>
          <p className="text-xl font-bold text-primary">
            {reportType === "revenue" ? formatCurrency(totalProfit) : `${totalSalesQty - totalPurchasesQty}`}
          </p>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <p className="text-sm text-muted-foreground mb-1">Biên lợi nhuận</p>
          <p className="text-xl font-bold">{totalSales > 0 ? ((totalProfit / totalSales) * 100).toFixed(1) : 0}%</p>
        </div>
      </div>

      <Tabs defaultValue="chart" className="space-y-4">
        <TabsList>
          <TabsTrigger value="chart">Biểu đồ</TabsTrigger>
          <TabsTrigger value="table">Bảng chi tiết</TabsTrigger>
        </TabsList>

        <TabsContent value="chart">
          {reportData.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={reportData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis
                  tickFormatter={reportType === "revenue" ? (value) => `${(value / 1000000).toFixed(0)}M` : undefined}
                />
                <Tooltip
                  formatter={(value: number) => (reportType === "revenue" ? formatCurrency(value) : `${value} đơn`)}
                  labelStyle={{ color: "#000" }}
                />
                <Legend />
                <Bar dataKey={reportType === "revenue" ? "sales" : "salesQty"} name="Bán hàng" fill="#10b981" />
                <Bar
                  dataKey={reportType === "revenue" ? "purchases" : "purchasesQty"}
                  name="Nhập hàng"
                  fill="#ef4444"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[400px] border rounded-lg bg-muted/10">
              <p className="text-muted-foreground">Không có dữ liệu</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="table">
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{getTimeRangeLabel(timeRange)}</TableHead>
                  <TableHead className="text-right">
                    {reportType === "revenue" ? "Doanh thu bán" : "SL đơn bán"}
                  </TableHead>
                  <TableHead className="text-right">
                    {reportType === "revenue" ? "Chi phí nhập" : "SL đơn nhập"}
                  </TableHead>
                  <TableHead className="text-right">{reportType === "revenue" ? "Lợi nhuận" : "Chênh lệch"}</TableHead>
                  {reportType === "revenue" && <TableHead className="text-right">Biên LN %</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {reportData.map((row) => (
                  <TableRow key={row.period}>
                    <TableCell className="font-medium">{row.period}</TableCell>
                    <TableCell className="text-right text-chart-2 font-medium">
                      {reportType === "revenue" ? formatCurrency(row.sales) : row.salesQty}
                    </TableCell>
                    <TableCell className="text-right text-destructive font-medium">
                      {reportType === "revenue" ? formatCurrency(row.purchases) : row.purchasesQty}
                    </TableCell>
                    <TableCell className="text-right font-bold">
                      {reportType === "revenue" ? formatCurrency(row.profit) : row.salesQty - row.purchasesQty}
                    </TableCell>
                    {reportType === "revenue" && (
                      <TableCell className="text-right">
                        {row.sales > 0 ? ((row.profit / row.sales) * 100).toFixed(1) : 0}%
                      </TableCell>
                    )}
                  </TableRow>
                ))}
                {reportData.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={reportType === "revenue" ? 5 : 4}
                      className="text-center py-8 text-muted-foreground"
                    >
                      Không có dữ liệu
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
