"use client"

import type React from "react"

import type { Category } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createCategory, updateCategory } from "@/app/actions/categories"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export function CategoryForm({ category }: { category?: Category }) {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    try {
      let result
      if (category) {
        result = await updateCategory(category.id, formData)
      } else {
        result = await createCategory(formData)
      }

      if (result.success) {
        toast({
          title: "Thành công",
          description: category ? "Đã cập nhật danh mục" : "Đã thêm danh mục mới",
        })
        router.push("/dashboard/categories")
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
      <div className="space-y-2">
        <Label htmlFor="name">Tên danh mục *</Label>
        <Input id="name" name="name" defaultValue={category?.name} required placeholder="Nhập tên danh mục" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Mô tả</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={category?.description || ""}
          placeholder="Nhập mô tả danh mục"
          rows={4}
        />
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Đang xử lý..." : category ? "Cập nhật" : "Thêm danh mục"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/dashboard/categories")}>
          Hủy
        </Button>
      </div>
    </form>
  )
}
