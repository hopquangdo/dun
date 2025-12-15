"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DollarSign } from "lucide-react"
import { useState } from "react"
import { PaymentDialog } from "@/components/payment-dialog"

type DebtTransaction = {
  id: string
  type: "purchase" | "sale"
  partner_id: string | null
  partner_name: string
  total: number
  paid: number
  debt: number
  transaction_date: string
}

export function DebtTable({
  transactions,
  type,
}: {
  transactions: DebtTransaction[]
  type: "receivables" | "payables" | "all"
}) {
  const [selectedTransaction, setSelectedTransaction] = useState<DebtTransaction | null>(null)
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("vi-VN")
  }

  const handleAddPayment = (transaction: DebtTransaction) => {
    setSelectedTransaction(transaction)
    setIsPaymentDialogOpen(true)
  }

  return (
    <>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mã GD</TableHead>
              {type === "all" && <TableHead>Loại</TableHead>}
              <TableHead>{type === "payables" ? "Nhà cung cấp" : "Khách hàng"}</TableHead>
              <TableHead>Ngày</TableHead>
              <TableHead className="text-right">Tổng tiền</TableHead>
              <TableHead className="text-right">Đã thanh toán</TableHead>
              <TableHead className="text-right">Còn nợ</TableHead>
              <TableHead className="w-[100px]">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={type === "all" ? 8 : 7} className="text-center text-muted-foreground py-8">
                  Không có công nợ
                </TableCell>
              </TableRow>
            ) : (
              transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">#{transaction.id}</TableCell>
                  {type === "all" && (
                    <TableCell>
                      <Badge variant={transaction.type === "sale" ? "default" : "secondary"}>
                        {transaction.type === "sale" ? "Bán hàng" : "Nhập hàng"}
                      </Badge>
                    </TableCell>
                  )}
                  <TableCell>{transaction.partner_name}</TableCell>
                  <TableCell>{formatDate(transaction.transaction_date)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(transaction.total)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(transaction.paid)}</TableCell>
                  <TableCell className="text-right font-medium text-destructive">
                    {formatCurrency(transaction.debt)}
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline" onClick={() => handleAddPayment(transaction)}>
                      <DollarSign className="w-4 h-4 mr-1" />
                      Thanh toán
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {selectedTransaction && (
        <PaymentDialog
          transaction={selectedTransaction}
          open={isPaymentDialogOpen}
          onOpenChange={setIsPaymentDialogOpen}
        />
      )}
    </>
  )
}
