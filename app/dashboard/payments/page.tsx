import { getDebtSummary } from "@/lib/db"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react"
import { DebtTable } from "@/components/debt-table"

export default async function PaymentsPage() {
  const debtSummary = await getDebtSummary()

  const receivables = debtSummary.transactions.filter((t) => t.type === "sale")
  const payables = debtSummary.transactions.filter((t) => t.type === "purchase")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Quản lý công nợ</h1>
        <p className="text-muted-foreground mt-2">Theo dõi công nợ phải thu và phải trả</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-chart-2/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-chart-2" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Phải thu</p>
              <p className="text-2xl font-bold text-chart-2">{formatCurrency(debtSummary.receivables)}</p>
              <p className="text-xs text-muted-foreground mt-1">{receivables.length} giao dịch</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-destructive/20 rounded-lg">
              <TrendingDown className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Phải trả</p>
              <p className="text-2xl font-bold text-destructive">{formatCurrency(debtSummary.payables)}</p>
              <p className="text-xs text-muted-foreground mt-1">{payables.length} giao dịch</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Chênh lệch</p>
              <p className="text-2xl font-bold">{formatCurrency(debtSummary.receivables - debtSummary.payables)}</p>
              <p className="text-xs text-muted-foreground mt-1">Thu - Trả</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Debt Tables */}
      <Tabs defaultValue="receivables" className="space-y-4">
        <TabsList>
          <TabsTrigger value="receivables">Phải thu ({receivables.length})</TabsTrigger>
          <TabsTrigger value="payables">Phải trả ({payables.length})</TabsTrigger>
          <TabsTrigger value="all">Tất cả ({debtSummary.transactions.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="receivables">
          <Card>
            <DebtTable transactions={receivables} type="receivables" />
          </Card>
        </TabsContent>

        <TabsContent value="payables">
          <Card>
            <DebtTable transactions={payables} type="payables" />
          </Card>
        </TabsContent>

        <TabsContent value="all">
          <Card>
            <DebtTable transactions={debtSummary.transactions} type="all" />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
