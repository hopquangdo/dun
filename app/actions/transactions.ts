"use server"

import { createTransaction as dbCreateTransaction, deleteTransaction as dbDeleteTransaction } from "@/lib/db"
import { revalidatePath } from "next/cache"

type TransactionItem = {
  product_id: string
  product_name: string
  quantity: number
  unit_price: number
  subtotal: number
}

export async function createTransaction(type: "purchase" | "sale", formData: FormData, items: TransactionItem[]) {
  try {
    const partner_id = formData.get("partner_id") as string
    const transaction_date = formData.get("transaction_date") as string
    const discount_amount = Number.parseFloat((formData.get("discount_amount") as string) || "0")
    const notes = formData.get("notes") as string

    if (items.length === 0) {
      return { success: false, error: "Vui lòng thêm ít nhất một sản phẩm" }
    }

    const total_amount = items.reduce((sum, item) => sum + item.subtotal, 0)
    const final_amount = total_amount - discount_amount

    await dbCreateTransaction(
      {
        type,
        partner_id: partner_id || null,
        transaction_date: transaction_date ? new Date(transaction_date).toISOString() : new Date().toISOString(),
        total_amount,
        discount_amount,
        final_amount,
        notes: notes || null,
        status: "completed",
      },
      items,
    )

    revalidatePath(type === "sale" ? "/dashboard/sales" : "/dashboard/purchases")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error creating transaction:", error)
    return { success: false, error: "Không thể tạo giao dịch" }
  }
}

export async function deleteTransaction(id: string) {
  try {
    const result = await dbDeleteTransaction(id)

    if (!result) {
      return { success: false, error: "Không tìm thấy giao dịch" }
    }

    revalidatePath("/dashboard/sales")
    revalidatePath("/dashboard/purchases")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error deleting transaction:", error)
    return { success: false, error: "Không thể xóa giao dịch" }
  }
}
