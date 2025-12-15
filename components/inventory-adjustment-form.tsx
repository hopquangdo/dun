"use client"

import type React from "react"
import { useState } from "react"
import type { Product } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createInventoryAdjustment } from "@/app/actions/inventory"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

const adjustmentTypes = [
  { value: "in", label: "Nhập thêm", description: "Tăng tồn kho (nhập hàng bổ sung)" },
  { value: "out", label: "Xuất kho", description: "Giảm tồn kho (xuất sử dụng)" },
  { value: "damage", label: "Hàng hỏng", description: "Giảm tồn kho (hàng bị hỏng)" },
  { value: "loss", label: "Mất hàng", description: "Giảm tồn kho (mất mát, thất thoát)" },
  { value: "return", label: "Trả hàng", description: "Tăng tồn kho (khách trả lại)" },
  { value: "correction", label: "Điều chỉnh", description: "Điều chỉnh do kiểm kê" },
]

export function InventoryAdjustmentForm({ products }: { products: Product[] }) {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState("")
  const [adjustmentType, setAdjustmentType] = useState("")

  const selectedProductData = products.find((p) => p.id === selectedProduct)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    try {
      const result = await createInventoryAdjustment(formData)

      if (result.success) {
        toast({
          title: "Thành công",
          description: "Đã điều chỉnh tồn kho",
        })
        router.push("/dashboard/inventory")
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
        <Label htmlFor="product_id">Sản phẩm *</Label>
        <Select name="product_id" value={selectedProduct} onValueChange={setSelectedProduct} required>
          <SelectTrigger>
            <SelectValue placeholder="Chọn sản phẩm" />
          </SelectTrigger>
          <SelectContent>
            {products.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name} - Tồn: {product.current_stock} {product.unit}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedProductData && (
        <div className="p-4 bg-muted rounded-lg space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tồn kho hiện tại:</span>
            <span className="font-medium">
              {selectedProductData.current_stock} {selectedProductData.unit}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tồn kho tối thiểu:</span>
            <span className="font-medium">
              {selectedProductData.min_stock} {selectedProductData.unit}
            </span>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="adjustment_type">Loại điều chỉnh *</Label>
        <Select name="adjustment_type" value={adjustmentType} onValueChange={setAdjustmentType} required>
          <SelectTrigger>
            <SelectValue placeholder="Chọn loại điều chỉnh" />
          </SelectTrigger>
          <SelectContent>
            {adjustmentTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                <div>
                  <div className="font-medium">{type.label}</div>
                  <div className="text-xs text-muted-foreground">{type.description}</div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="quantity">Số lượng *</Label>
        <Input
          id="quantity"
          name="quantity"
          type="number"
          step="0.001"
          min="0.001"
          required
          placeholder="Nhập số lượng"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="adjustment_date">Ngày điều chỉnh *</Label>
        <Input
          id="adjustment_date"
          name="adjustment_date"
          type="date"
          defaultValue={new Date().toISOString().split("T")[0]}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="reason">Lý do</Label>
        <Textarea id="reason" name="reason" placeholder="Nhập lý do điều chỉnh" rows={4} />
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Đang xử lý..." : "Điều chỉnh tồn kho"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/dashboard/inventory")}>
          Hủy
        </Button>
      </div>
    </form>
  )
}
