"use client"

import type React from "react"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createPayment } from "@/app/actions/payments"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

type DebtTransaction = {
  id: string
  type: "purchase" | "sale"
  partner_name: string
  total: number
  paid: number
  debt: number
  transaction_date: string
}

export function PaymentDialog({
  transaction,
  open,
  onOpenChange,
}: {
  transaction: DebtTransaction
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [amount, setAmount] = useState(transaction.debt)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    formData.set("transaction_id", transaction.id)
    formData.set("payment_method", paymentMethod)

    try {
      const result = await createPayment(formData)

      if (result.success) {
        toast({
          title: "Thành công",
          description: "Đã ghi nhận thanh toán",
        })
        onOpenChange(false)
        router.refresh()
      } else {
        toast({
          title: "Lỗi",
          description: result.error || "Có lỗi xảy ra",
          variant: "destructive",
        })
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Ghi nhận thanh toán</DialogTitle>
          <DialogDescription>
            Giao dịch #{transaction.id} - {transaction.partner_name}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="p-4 bg-muted rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tổng tiền:</span>
              <span className="font-medium">{formatCurrency(transaction.total)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Đã thanh toán:</span>
              <span className="font-medium">{formatCurrency(transaction.paid)}</span>
            </div>
            <div className="flex justify-between text-base font-bold border-t pt-2">
              <span>Còn nợ:</span>
              <span className="text-destructive">{formatCurrency(transaction.debt)}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Số tiền thanh toán *</Label>
              <Input
                id="amount"
                name="amount"
                type="number"
                min="1"
                max={transaction.debt}
                value={amount}
                onChange={(e) => setAmount(Number.parseFloat(e.target.value))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="payment_method">Phương thức thanh toán *</Label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Tiền mặt</SelectItem>
                  <SelectItem value="bank_transfer">Chuyển khoản</SelectItem>
                  <SelectItem value="card">Thẻ</SelectItem>
                  <SelectItem value="other">Khác</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="payment_date">Ngày thanh toán *</Label>
              <Input
                id="payment_date"
                name="payment_date"
                type="date"
                defaultValue={new Date().toISOString().split("T")[0]}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Ghi chú</Label>
              <Textarea id="notes" name="notes" placeholder="Ghi chú thêm" rows={3} />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? "Đang xử lý..." : "Xác nhận"}
              </Button>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Hủy
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
