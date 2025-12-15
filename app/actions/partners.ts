"use server"

import {
  createPartner as dbCreatePartner,
  updatePartner as dbUpdatePartner,
  deletePartner as dbDeletePartner,
} from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function createPartner(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const type = formData.get("type") as "supplier" | "customer" | "both"
    const phone = formData.get("phone") as string
    const email = formData.get("email") as string
    const address = formData.get("address") as string
    const tax_code = formData.get("tax_code") as string
    const notes = formData.get("notes") as string

    if (!name || !type) {
      return { success: false, error: "Tên và loại đối tác là bắt buộc" }
    }

    await dbCreatePartner({
      name,
      type,
      phone: phone || null,
      email: email || null,
      address: address || null,
      tax_code: tax_code || null,
      notes: notes || null,
    })

    revalidatePath("/dashboard/partners")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error creating partner:", error)
    return { success: false, error: "Không thể tạo đối tác" }
  }
}

export async function updatePartner(id: string, formData: FormData) {
  try {
    const name = formData.get("name") as string
    const type = formData.get("type") as "supplier" | "customer" | "both"
    const phone = formData.get("phone") as string
    const email = formData.get("email") as string
    const address = formData.get("address") as string
    const tax_code = formData.get("tax_code") as string
    const notes = formData.get("notes") as string

    if (!name || !type) {
      return { success: false, error: "Tên và loại đối tác là bắt buộc" }
    }

    const result = await dbUpdatePartner(id, {
      name,
      type,
      phone: phone || null,
      email: email || null,
      address: address || null,
      tax_code: tax_code || null,
      notes: notes || null,
    })

    if (!result) {
      return { success: false, error: "Không tìm thấy đối tác" }
    }

    revalidatePath("/dashboard/partners")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error updating partner:", error)
    return { success: false, error: "Không thể cập nhật đối tác" }
  }
}

export async function deletePartner(id: string) {
  try {
    const result = await dbDeletePartner(id)

    if (!result) {
      return { success: false, error: "Không tìm thấy đối tác" }
    }

    revalidatePath("/dashboard/partners")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error deleting partner:", error)
    return { success: false, error: "Không thể xóa đối tác" }
  }
}
