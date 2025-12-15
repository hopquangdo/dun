"use server"

import { createPayment as dbCreatePayment } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function createPayment(formData: FormData) {
  try {
    const transaction_id = formData.get("transaction_id") as string
    const amount = Number.parseFloat(formData.get("amount") as string)
    const payment_method = formData.get("payment_method") as "cash" | "bank_transfer" | "card" | "other"
    const payment_date = formData.get("payment_date") as string
    const notes = formData.get("notes") as string

    if (!transaction_id || !amount || amount <= 0 || !payment_method) {
      return { success: false, error: "Vui lòng điền đầy đủ thông tin" }
    }

    await dbCreatePayment({
      transaction_id,
      amount,
      payment_method,
      payment_date: payment_date ? new Date(payment_date).toISOString() : new Date().toISOString(),
      notes: notes || null,
    })

    revalidatePath("/dashboard/payments")
    revalidatePath("/dashboard/sales")
    revalidatePath("/dashboard/purchases")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error creating payment:", error)
    return { success: false, error: "Không thể ghi nhận thanh toán" }
  }
}
