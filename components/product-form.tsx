"use client"

import type React from "react"

import type { Product, Category, Partner } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createProduct, updateProduct } from "@/app/actions/products"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export function ProductForm({
  product,
  categories,
  suppliers,
}: {
  product?: Product
  categories: Category[]
  suppliers: Partner[]
}) {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(product?.category_id || "")
  const [selectedSupplier, setSelectedSupplier] = useState(product?.supplier_id || "")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    formData.set("category_id", selectedCategory)
    formData.set("supplier_id", selectedSupplier)

    try {
      let result
      if (product) {
        result = await updateProduct(product.id, formData)
      } else {
        result = await createProduct(formData)
      }

      if (result.success) {
        toast({
          title: "Thành công",
          description: product ? "Đã cập nhật sản phẩm" : "Đã thêm sản phẩm mới",
        })
        router.push("/dashboard/products")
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
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Tên sản phẩm *</Label>
          <Input id="name" name="name" defaultValue={product?.name} required placeholder="Nhập tên sản phẩm" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category_id">Danh mục</Label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Chọn danh mục" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="supplier_id">Nhà cung cấp *</Label>
          <Select value={selectedSupplier} onValueChange={setSelectedSupplier} required>
            <SelectTrigger>
              <SelectValue placeholder="Chọn nhà cung cấp" />
            </SelectTrigger>
            <SelectContent>
              {suppliers.map((supplier) => (
                <SelectItem key={supplier.id} value={supplier.id}>
                  {supplier.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="unit">Đơn vị tính *</Label>
          <Input id="unit" name="unit" defaultValue={product?.unit} required placeholder="VD: Cái, Kg, Hộp..." />
        </div>

        <div className="space-y-2">
          <Label htmlFor="barcode">Mã vạch</Label>
          <Input id="barcode" name="barcode" defaultValue={product?.barcode || ""} placeholder="Nhập mã vạch" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="purchase_price">Giá nhập *</Label>
          <Input
            id="purchase_price"
            name="purchase_price"
            type="number"
            step="0.01"
            defaultValue={product?.purchase_price || 0}
            required
            placeholder="0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="selling_price">Giá bán *</Label>
          <Input
            id="selling_price"
            name="selling_price"
            type="number"
            step="0.01"
            defaultValue={product?.selling_price}
            required
            placeholder="0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="current_stock">Tồn kho hiện tại</Label>
          <Input
            id="current_stock"
            name="current_stock"
            type="number"
            step="0.001"
            defaultValue={product?.current_stock || 0}
            placeholder="0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="min_stock">Tồn kho tối thiểu</Label>
          <Input
            id="min_stock"
            name="min_stock"
            type="number"
            step="0.001"
            defaultValue={product?.min_stock || 0}
            placeholder="0"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Mô tả</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={product?.description || ""}
          placeholder="Nhập mô tả sản phẩm"
          rows={4}
        />
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Đang xử lý..." : product ? "Cập nhật" : "Thêm sản phẩm"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/dashboard/products")}>
          Hủy
        </Button>
      </div>
    </form>
  )
}
