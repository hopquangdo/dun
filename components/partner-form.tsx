"use client"

import type React from "react"

import type { Partner } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { createPartner, updatePartner } from "@/app/actions/partners"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export function PartnerForm({ partner }: { partner?: Partner }) {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [partnerType, setPartnerType] = useState(partner?.type || "customer")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    formData.set("type", partnerType)

    try {
      let result
      if (partner) {
        result = await updatePartner(partner.id, formData)
      } else {
        result = await createPartner(formData)
      }

      if (result.success) {
        toast({
          title: "Thành công",
          description: partner ? "Đã cập nhật đối tác" : "Đã thêm đối tác mới",
        })
        router.push("/dashboard/partners")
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
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Loại đối tác *</Label>
          <RadioGroup value={partnerType} onValueChange={setPartnerType} className="flex gap-4">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="customer" id="customer" />
              <Label htmlFor="customer" className="font-normal cursor-pointer">
                Khách hàng
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="supplier" id="supplier" />
              <Label htmlFor="supplier" className="font-normal cursor-pointer">
                Nhà cung cấp
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="both" id="both" />
              <Label htmlFor="both" className="font-normal cursor-pointer">
                Cả hai
              </Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Tên đối tác *</Label>
          <Input id="name" name="name" defaultValue={partner?.name} required placeholder="Nhập tên đối tác" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Số điện thoại</Label>
          <Input id="phone" name="phone" type="tel" defaultValue={partner?.phone || ""} placeholder="0901234567" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            defaultValue={partner?.email || ""}
            placeholder="email@example.com"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tax_code">Mã số thuế</Label>
          <Input id="tax_code" name="tax_code" defaultValue={partner?.tax_code || ""} placeholder="0123456789" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Địa chỉ</Label>
        <Textarea
          id="address"
          name="address"
          defaultValue={partner?.address || ""}
          placeholder="Nhập địa chỉ đầy đủ"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Ghi chú</Label>
        <Textarea id="notes" name="notes" defaultValue={partner?.notes || ""} placeholder="Ghi chú thêm" rows={3} />
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Đang xử lý..." : partner ? "Cập nhật" : "Thêm đối tác"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/dashboard/partners")}>
          Hủy
        </Button>
      </div>
    </form>
  )
}
