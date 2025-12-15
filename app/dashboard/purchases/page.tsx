import { getTransactions, getPartners } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus } from "lucide-react"
import Link from "next/link"
import { TransactionsTable } from "@/components/transactions-table"

export default async function PurchasesPage() {
  const [transactions, partners] = await Promise.all([getTransactions("purchase"), getPartners()])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Nhập hàng</h1>
          <p className="text-muted-foreground mt-2">Quản lý đơn nhập hàng</p>
        </div>
        <Link href="/dashboard/purchases/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Tạo đơn nhập hàng
          </Button>
        </Link>
      </div>

      <Card>
        <TransactionsTable transactions={transactions} partners={partners} type="purchase" />
      </Card>
    </div>
  )
}
