"use server"

import {
  createProduct as dbCreateProduct,
  updateProduct as dbUpdateProduct,
  deleteProduct as dbDeleteProduct,
} from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function createProduct(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const category_id = formData.get("category_id") as string
    const unit = formData.get("unit") as string
    const purchase_price = Number.parseFloat(formData.get("purchase_price") as string)
    const selling_price = Number.parseFloat(formData.get("selling_price") as string)
    const current_stock = Number.parseFloat(formData.get("current_stock") as string) || 0
    const min_stock = Number.parseFloat(formData.get("min_stock") as string) || 0
    const barcode = formData.get("barcode") as string
    const description = formData.get("description") as string

    if (!name || !unit || isNaN(selling_price)) {
      return { success: false, error: "Vui lòng điền đầy đủ thông tin bắt buộc" }
    }

    await dbCreateProduct({
      name,
      category_id: category_id || null,
      unit,
      purchase_price: isNaN(purchase_price) ? 0 : purchase_price,
      selling_price,
      current_stock,
      min_stock,
      barcode: barcode || null,
      description: description || null,
    })

    revalidatePath("/dashboard/products")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error creating product:", error)
    return { success: false, error: "Không thể tạo sản phẩm" }
  }
}

export async function updateProduct(id: string, formData: FormData) {
  try {
    const name = formData.get("name") as string
    const category_id = formData.get("category_id") as string
    const unit = formData.get("unit") as string
    const purchase_price = Number.parseFloat(formData.get("purchase_price") as string)
    const selling_price = Number.parseFloat(formData.get("selling_price") as string)
    const current_stock = Number.parseFloat(formData.get("current_stock") as string) || 0
    const min_stock = Number.parseFloat(formData.get("min_stock") as string) || 0
    const barcode = formData.get("barcode") as string
    const description = formData.get("description") as string

    if (!name || !unit || isNaN(selling_price)) {
      return { success: false, error: "Vui lòng điền đầy đủ thông tin bắt buộc" }
    }

    const result = await dbUpdateProduct(id, {
      name,
      category_id: category_id || null,
      unit,
      purchase_price: isNaN(purchase_price) ? 0 : purchase_price,
      selling_price,
      current_stock,
      min_stock,
      barcode: barcode || null,
      description: description || null,
    })

    if (!result) {
      return { success: false, error: "Không tìm thấy sản phẩm" }
    }

    revalidatePath("/dashboard/products")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error updating product:", error)
    return { success: false, error: "Không thể cập nhật sản phẩm" }
  }
}

export async function deleteProduct(id: string) {
  try {
    const result = await dbDeleteProduct(id)

    if (!result) {
      return { success: false, error: "Không tìm thấy sản phẩm" }
    }

    revalidatePath("/dashboard/products")
    return { success: true }
  } catch (error) {
    console.error("[v0] Error deleting product:", error)
    return { success: false, error: "Không thể xóa sản phẩm" }
  }
}
