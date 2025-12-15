import { getPartnerById } from "@/lib/db"
import { PartnerForm } from "@/components/partner-form"
import { Card } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function EditPartnerPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const partner = await getPartnerById(id)

  if (!partner) {
    notFound()
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Chỉnh sửa đối tác</h1>
        <p className="text-muted-foreground mt-2">Cập nhật thông tin đối tác</p>
      </div>

      <Card className="p-6">
        <PartnerForm partner={partner} />
      </Card>
    </div>
  )
}
