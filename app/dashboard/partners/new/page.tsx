import { PartnerForm } from "@/components/partner-form"
import { Card } from "@/components/ui/card"

export default function NewPartnerPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Thêm đối tác mới</h1>
        <p className="text-muted-foreground mt-2">Tạo nhà cung cấp hoặc khách hàng mới</p>
      </div>

      <Card className="p-6">
        <PartnerForm />
      </Card>
    </div>
  )
}
