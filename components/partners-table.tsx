"use client"

import type { Partner } from "@/lib/db"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Pencil, Trash2, Phone, Mail, MapPin } from "lucide-react"
import Link from "next/link"
import { deletePartner } from "@/app/actions/partners"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

const partnerTypeLabels = {
  supplier: "Nhà cung cấp",
  customer: "Khách hàng",
  both: "Cả hai",
}

const partnerTypeBadgeVariants = {
  supplier: "default" as const,
  customer: "secondary" as const,
  both: "outline" as const,
}

export function PartnersTable({ partners }: { partners: Partner[] }) {
  const router = useRouter()
  const { toast } = useToast()

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Bạn có chắc chắn muốn xóa đối tác "${name}"?`)) return

    const result = await deletePartner(id)
    if (result.success) {
      toast({
        title: "Thành công",
        description: "Đã xóa đối tác",
      })
      router.refresh()
    } else {
      toast({
        title: "Lỗi",
        description: result.error || "Không thể xóa đối tác",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tên đối tác</TableHead>
            <TableHead>Loại</TableHead>
            <TableHead>Liên hệ</TableHead>
            <TableHead>Địa chỉ</TableHead>
            <TableHead>Mã số thuế</TableHead>
            <TableHead className="w-[100px]">Thao tác</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {partners.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                Chưa có đối tác nào
              </TableCell>
            </TableRow>
          ) : (
            partners.map((partner) => (
              <TableRow key={partner.id}>
                <TableCell className="font-medium">{partner.name}</TableCell>
                <TableCell>
                  <Badge variant={partnerTypeBadgeVariants[partner.type]}>{partnerTypeLabels[partner.type]}</Badge>
                </TableCell>
                <TableCell>
                  <div className="space-y-1 text-sm">
                    {partner.phone && (
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Phone className="w-3 h-3" />
                        <span>{partner.phone}</span>
                      </div>
                    )}
                    {partner.email && (
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Mail className="w-3 h-3" />
                        <span className="truncate max-w-[150px]">{partner.email}</span>
                      </div>
                    )}
                    {!partner.phone && !partner.email && <span className="text-muted-foreground">-</span>}
                  </div>
                </TableCell>
                <TableCell>
                  {partner.address ? (
                    <div className="flex items-start gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2 max-w-[200px]">{partner.address}</span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">-</span>
                  )}
                </TableCell>
                <TableCell className="text-sm">{partner.tax_code || "-"}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Link href={`/dashboard/partners/${partner.id}/edit`}>
                      <Button variant="ghost" size="icon">
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(partner.id, partner.name)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
