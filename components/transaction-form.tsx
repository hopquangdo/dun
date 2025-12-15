"use client"

import type React from "react"
import { useState } from "react"
import type { Product, Partner } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Trash2, Search } from "lucide-react"
import { createTransaction } from "@/app/actions/transactions"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

type TransactionItem = {
  product_id: string
  product_name: string
  quantity: number
  unit_price: number
  subtotal: number
}

export function TransactionForm({
  type,
  products,
  partners,
}: {
  type: "purchase" | "sale"
  products: Product[]
  partners: Partner[]
}) {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedPartner, setSelectedPartner] = useState("")
  const [transactionDate, setTransactionDate] = useState(new Date().toISOString().split("T")[0])
  const [items, setItems] = useState<TransactionItem[]>([])
  const [selectedProduct, setSelectedProduct] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [customUnitPrice, setCustomUnitPrice] = useState<number | null>(null)
  const [discountAmount, setDiscountAmount] = useState(0)
  const [shippingFee, setShippingFee] = useState(0)
  const [shippingPayer, setShippingPayer] = useState<"buyer" | "seller" | "split">("buyer")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.barcode && product.barcode.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const addItem = () => {
    if (!selectedProduct) {
      toast({
        title: "Lỗi",
        description: "Vui lòng chọn sản phẩm",
        variant: "destructive",
      })
      return
    }

    const product = products.find((p) => p.id === selectedProduct)
    if (!product) return

    const defaultPrice = type === "sale" ? product.selling_price : product.purchase_price
    const unitPrice = customUnitPrice !== null ? customUnitPrice : defaultPrice
    const subtotal = quantity * unitPrice

    setItems([
      ...items,
      {
        product_id: product.id,
        product_name: product.name,
        quantity,
        unit_price: unitPrice,
        subtotal,
      },
    ])

    // Reset form
    setSelectedProduct("")
    setQuantity(1)
    setCustomUnitPrice(null)
    setSearchTerm("")
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const totalAmount = items.reduce((sum, item) => sum + item.subtotal, 0)
  let finalAmount = totalAmount - discountAmount

  if (shippingPayer === "buyer") {
    finalAmount += shippingFee
  } else if (shippingPayer === "seller") {
    finalAmount -= shippingFee
  }
  // for split, we don't add/subtract full shipping

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (items.length === 0) {
      toast({
        title: "Lỗi",
        description: "Vui lòng thêm ít nhất một sản phẩm",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    try {
      const result = await createTransaction(type, formData, items)

      if (result.success) {
        toast({
          title: "Thành công",
          description: type === "sale" ? "Đã tạo đơn bán hàng" : "Đã tạo đơn nhập hàng",
        })
        router.push(type === "sale" ? "/dashboard/sales" : "/dashboard/purchases")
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

  const handleProductSelect = (productId: string) => {
    setSelectedProduct(productId)
    const product = products.find((p) => p.id === productId)
    if (product) {
      const defaultPrice = type === "sale" ? product.selling_price : product.purchase_price
      setCustomUnitPrice(defaultPrice)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="partner_id">{type === "sale" ? "Khách hàng" : "Nhà cung cấp"}</Label>
          <Select name="partner_id" value={selectedPartner} onValueChange={setSelectedPartner}>
            <SelectTrigger>
              <SelectValue placeholder={`Chọn ${type === "sale" ? "khách hàng" : "nhà cung cấp"}`} />
            </SelectTrigger>
            <SelectContent>
              {partners.map((partner) => (
                <SelectItem key={partner.id} value={partner.id}>
                  {partner.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="transaction_date">Ngày giao dịch</Label>
          <Input
            id="transaction_date"
            name="transaction_date"
            type="date"
            value={transactionDate}
            onChange={(e) => setTransactionDate(e.target.value)}
          />
        </div>
      </div>

      {/* Add Items */}
      <div className="space-y-4 border rounded-lg p-4 bg-muted/30">
        <h3 className="font-semibold">Thêm sản phẩm</h3>

        <div className="space-y-2">
          <Label>Tìm kiếm sản phẩm</Label>
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Tìm theo tên hoặc mã vạch..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[2fr,1fr,1fr,auto]">
          <div className="space-y-2">
            <Label>Sản phẩm</Label>
            <Select value={selectedProduct} onValueChange={handleProductSelect}>
              <SelectTrigger>
                <SelectValue placeholder="Chọn sản phẩm" />
              </SelectTrigger>
              <SelectContent>
                {filteredProducts.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name} - {formatCurrency(type === "sale" ? product.selling_price : product.purchase_price)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Số lượng</Label>
            <Input
              type="number"
              min="0.001"
              step="0.001"
              value={quantity}
              onChange={(e) => setQuantity(Number.parseFloat(e.target.value) || 1)}
            />
          </div>

          <div className="space-y-2">
            <Label>Đơn giá</Label>
            <Input
              type="number"
              min="0"
              step="1000"
              value={customUnitPrice || 0}
              onChange={(e) => setCustomUnitPrice(Number.parseFloat(e.target.value) || 0)}
              placeholder="Nhập đơn giá"
            />
          </div>

          <div className="flex items-end">
            <Button type="button" onClick={addItem}>
              <Plus className="w-4 h-4 mr-2" />
              Thêm
            </Button>
          </div>
        </div>
      </div>

      {/* Items Table */}
      {items.length > 0 && (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sản phẩm</TableHead>
                <TableHead className="text-right">Số lượng</TableHead>
                <TableHead className="text-right">Đơn giá</TableHead>
                <TableHead className="text-right">Thành tiền</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.product_name}</TableCell>
                  <TableCell className="text-right">{item.quantity}</TableCell>
                  <TableCell className="text-right">{formatCurrency(item.unit_price)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(item.subtotal)}</TableCell>
                  <TableCell>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeItem(index)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Summary */}
      <div className="space-y-4 border rounded-lg p-4 bg-muted/30">
        <div className="grid gap-4 md:grid-cols-2 md:ml-auto md:max-w-md">
          <div className="flex justify-between md:col-span-2">
            <span className="text-muted-foreground">Tổng tiền:</span>
            <span className="font-medium">{formatCurrency(totalAmount)}</span>
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="discount_amount">Giảm giá</Label>
            <Input
              id="discount_amount"
              name="discount_amount"
              type="number"
              min="0"
              step="1000"
              value={discountAmount}
              onChange={(e) => setDiscountAmount(Number.parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="shipping_fee">Phí vận chuyển</Label>
            <Input
              id="shipping_fee"
              name="shipping_fee"
              type="number"
              min="0"
              step="1000"
              value={shippingFee}
              onChange={(e) => setShippingFee(Number.parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Người trả phí ship</Label>
            <RadioGroup
              name="shipping_payer"
              value={shippingPayer}
              onValueChange={(value: any) => setShippingPayer(value)}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="buyer" id="buyer" />
                <Label htmlFor="buyer" className="font-normal">
                  {type === "sale" ? "Khách hàng trả" : "Chúng tôi trả"}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="seller" id="seller" />
                <Label htmlFor="seller" className="font-normal">
                  {type === "sale" ? "Chúng tôi trả" : "NCC trả"}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="split" id="split" />
                <Label htmlFor="split" className="font-normal">
                  Chia đôi
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex justify-between text-lg font-bold md:col-span-2">
            <span>Thành tiền:</span>
            <span className="text-primary">{formatCurrency(finalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes">Ghi chú</Label>
        <Textarea id="notes" name="notes" placeholder="Ghi chú thêm" rows={3} />
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Đang xử lý..." : "Tạo giao dịch"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push(type === "sale" ? "/dashboard/sales" : "/dashboard/purchases")}
        >
          Hủy
        </Button>
      </div>
    </form>
  )
}
