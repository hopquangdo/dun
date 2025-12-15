import { getPartners } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus } from "lucide-react"
import Link from "next/link"
import { PartnersTable } from "@/components/partners-table"

export default async function PartnersPage() {
  const partners = await getPartners()

  const suppliers = partners.filter((p) => p.type === "supplier" || p.type === "both")
  const customers = partners.filter((p) => p.type === "customer" || p.type === "both")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Đối tác</h1>
          <p className="text-muted-foreground mt-2">Quản lý nhà cung cấp và khách hàng</p>
        </div>
        <Link href="/dashboard/partners/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Thêm đối tác
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">Tất cả ({partners.length})</TabsTrigger>
          <TabsTrigger value="suppliers">Nhà cung cấp ({suppliers.length})</TabsTrigger>
          <TabsTrigger value="customers">Khách hàng ({customers.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <PartnersTable partners={partners} />
          </Card>
        </TabsContent>

        <TabsContent value="suppliers">
          <Card>
            <PartnersTable partners={suppliers} />
          </Card>
        </TabsContent>

        <TabsContent value="customers">
          <Card>
            <PartnersTable partners={customers} />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
