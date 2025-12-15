"use server"

import { createInventoryAdjustment as dbCreateInventoryAdjustment } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function createInventoryAdjustment(formData: FormData) {
  try {
    const product_id = formData.get("product_id") as string
    const adjustment_type = formData.get("adjustment_type") as
      | "in"
      | "out"
      | "damage"
      | "loss"
      | "return"
      | "correction"
    const quantity = Number.parseFloat(formData.get("quantity") as string)
    const adjustment_date = formData.get("adjustment_date") as string
    const reason = formData.get("reason") as string

    if (!product_id || !adjustment_type || !quantity || quantity <= 0) {
      return { success: false, error: "Vui lòng điền đầy đủ thông tin" }
    }

    await dbCreateInventoryAdjustment({
      product_id,
      adjustment_type,
      quantity,
      adjustment_date: adjustment_date ? new Date(adjustment_date).toISOString() : new Date().toISOString(),
      reason: reason || null,
    })

    revalidatePath("/dashboard/inventory")
    revalidatePath("/dashboard/inventory/history")
    revalidatePath("/dashboard/products")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error creating inventory adjustment:", error)
    return { success: false, error: "Không thể điều chỉnh tồn kho" }
  }
}
