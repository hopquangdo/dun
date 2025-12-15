"use server"

import {
  createCategory as dbCreateCategory,
  updateCategory as dbUpdateCategory,
  deleteCategory as dbDeleteCategory,
} from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function createCategory(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const description = formData.get("description") as string

    if (!name) {
      return { success: false, error: "Tên danh mục là bắt buộc" }
    }

    await dbCreateCategory({
      name,
      description: description || null,
    })

    revalidatePath("/dashboard/categories")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error creating category:", error)
    return { success: false, error: "Không thể tạo danh mục" }
  }
}

export async function updateCategory(id: string, formData: FormData) {
  try {
    const name = formData.get("name") as string
    const description = formData.get("description") as string

    if (!name) {
      return { success: false, error: "Tên danh mục là bắt buộc" }
    }

    const result = await dbUpdateCategory(id, {
      name,
      description: description || null,
    })

    if (!result) {
      return { success: false, error: "Không tìm thấy danh mục" }
    }

    revalidatePath("/dashboard/categories")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error updating category:", error)
    return { success: false, error: "Không thể cập nhật danh mục" }
  }
}

export async function deleteCategory(id: string) {
  try {
    const result = await dbDeleteCategory(id)

    if (!result) {
      return { success: false, error: "Không tìm thấy danh mục" }
    }

    revalidatePath("/dashboard/categories")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error deleting category:", error)
    return { success: false, error: "Không thể xóa danh mục" }
  }
}
