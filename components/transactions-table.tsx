"use client"

import type { Transaction, Partner } from "@/lib/db"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Eye } from "lucide-react"
import { deleteTransaction } from "@/app/actions/transactions"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

const statusLabels = {
  draft: "Nháp",
  completed: "Hoàn thành",
  cancelled: "Đã hủy",
}

const statusVariants = {
  draft: "secondary" as const,
  completed: "default" as const,
  cancelled: "destructive" as const,
}

export function TransactionsTable({
  transactions,
  partners,
  type,
}: {
  transactions: Transaction[]
  partners: Partner[]
  type: "purchase" | "sale"
}) {
  const router = useRouter()
  const { toast } = useToast()

  const getPartnerName = (partnerId: string | null) => {
    if (!partnerId) return "-"
    return partners.find((p) => p.id === partnerId)?.name || "-"
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("vi-VN")
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa giao dịch này?")) return

    const result = await deleteTransaction(id)
    if (result.success) {
      toast({
        title: "Thành công",
        description: "Đã xóa giao dịch",
      })
      router.refresh()
    } else {
      toast({
        title: "Lỗi",
        description: result.error || "Không thể xóa giao dịch",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Mã GD</TableHead>
            <TableHead>{type === "sale" ? "Khách hàng" : "Nhà cung cấp"}</TableHead>
            <TableHead>Ngày</TableHead>
            <TableHead className="text-right">Tổng tiền</TableHead>
            <TableHead className="text-right">Giảm giá</TableHead>
            <TableHead className="text-right">Thành tiền</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead className="w-[100px]">Thao tác</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                Chưa có giao dịch nào
              </TableCell>
            </TableRow>
          ) : (
            transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="font-medium">#{transaction.id}</TableCell>
                <TableCell>{getPartnerName(transaction.partner_id)}</TableCell>
                <TableCell>{formatDate(transaction.transaction_date)}</TableCell>
                <TableCell className="text-right">{formatCurrency(transaction.total_amount)}</TableCell>
                <TableCell className="text-right">{formatCurrency(transaction.discount_amount)}</TableCell>
                <TableCell className="text-right font-medium">{formatCurrency(transaction.final_amount)}</TableCell>
                <TableCell>
                  <Badge variant={statusVariants[transaction.status]}>{statusLabels[transaction.status]}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(transaction.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
