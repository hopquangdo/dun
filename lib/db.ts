// Mock database functions - replace with actual database calls when integration is added
// These functions simulate database operations for development

export type Category = {
  id: string
  name: string
  description: string | null
  created_at: string
  updated_at: string
}

export type Product = {
  id: string
  name: string
  category_id: string | null
  supplier_id: string | null
  unit: string
  purchase_price: number
  selling_price: number
  current_stock: number
  min_stock: number
  barcode: string | null
  description: string | null
  created_at: string
  updated_at: string
}

export type Partner = {
  id: string
  name: string
  type: "supplier" | "customer" | "both"
  phone: string | null
  email: string | null
  address: string | null
  tax_code: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export type Transaction = {
  id: string
  type: "purchase" | "sale"
  partner_id: string | null
  transaction_date: string
  total_amount: number
  discount_amount: number
  shipping_fee: number
  shipping_payer: "buyer" | "seller" | "split" | null
  final_amount: number
  notes: string | null
  status: "draft" | "completed" | "cancelled"
  created_at: string
  updated_at: string
}

export type TransactionItem = {
  id: string
  transaction_id: string
  product_id: string | null
  product_name: string
  quantity: number
  unit_price: number
  subtotal: number
  created_at: string
}

export type InventoryAdjustment = {
  id: string
  product_id: string
  adjustment_type: "in" | "out" | "damage" | "loss" | "return" | "correction"
  quantity: number
  reason: string | null
  adjustment_date: string
  created_at: string
}

export type Payment = {
  id: string
  transaction_id: string
  payment_date: string
  amount: number
  payment_method: "cash" | "bank_transfer" | "card" | "other"
  notes: string | null
  created_at: string
}

export type PriceHistory = {
  id: string
  product_id: string
  supplier_id: string | null
  purchase_price: number
  selling_price: number
  effective_date: string
  notes: string | null
  created_at: string
}

// Mock data storage
const categories: Category[] = [
  {
    id: "1",
    name: "Điện tử",
    description: "Thiết bị điện tử và phụ kiện",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Thực phẩm",
    description: "Thực phẩm và đồ uống",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Văn phòng phẩm",
    description: "Dụng cụ văn phòng",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const products: Product[] = [
  {
    id: "1",
    name: "Laptop Dell XPS 13",
    category_id: "1",
    supplier_id: "1",
    unit: "Cái",
    purchase_price: 20000000,
    selling_price: 25000000,
    current_stock: 5,
    min_stock: 2,
    barcode: "LAP001",
    description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Bàn phím cơ",
    category_id: "1",
    supplier_id: "1",
    unit: "Cái",
    purchase_price: 500000,
    selling_price: 750000,
    current_stock: 15,
    min_stock: 5,
    barcode: "KEY001",
    description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const partners: Partner[] = [
  {
    id: "1",
    name: "Công ty TNHH ABC",
    type: "supplier",
    phone: "0901234567",
    email: "abc@company.com",
    address: "123 Đường Lê Lợi, Q1, TP.HCM",
    tax_code: "0123456789",
    notes: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Siêu thị XYZ",
    type: "customer",
    phone: "0907654321",
    email: "xyz@store.com",
    address: "456 Đường Nguyễn Huệ, Q1, TP.HCM",
    tax_code: null,
    notes: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Nhà cung cấp DEF",
    type: "both",
    phone: "0909876543",
    email: "def@supplier.com",
    address: "789 Đường Trần Hưng Đạo, Q5, TP.HCM",
    tax_code: "9876543210",
    notes: "Đối tác lâu năm",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const transactions: Transaction[] = [
  {
    id: "1",
    type: "sale",
    partner_id: "2",
    transaction_date: new Date().toISOString(),
    total_amount: 25000000,
    discount_amount: 0,
    shipping_fee: 100000,
    shipping_payer: "buyer",
    final_amount: 25100000,
    notes: null,
    status: "completed",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const transactionItems: TransactionItem[] = [
  {
    id: "1",
    transaction_id: "1",
    product_id: "1",
    product_name: "Laptop Dell XPS 13",
    quantity: 1,
    unit_price: 25000000,
    subtotal: 25000000,
    created_at: new Date().toISOString(),
  },
]

const inventoryAdjustments: InventoryAdjustment[] = []

const payments: Payment[] = []

const priceHistory: PriceHistory[] = []

// Category functions
export async function getCategories(): Promise<Category[]> {
  return categories
}

export async function getCategoryById(id: string): Promise<Category | null> {
  return categories.find((c) => c.id === id) || null
}

export async function createCategory(data: Omit<Category, "id" | "created_at" | "updated_at">): Promise<Category> {
  const newCategory: Category = {
    ...data,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  categories.push(newCategory)
  return newCategory
}

export async function updateCategory(
  id: string,
  data: Partial<Omit<Category, "id" | "created_at">>,
): Promise<Category | null> {
  const index = categories.findIndex((c) => c.id === id)
  if (index === -1) return null

  categories[index] = {
    ...categories[index],
    ...data,
    updated_at: new Date().toISOString(),
  }
  return categories[index]
}

export async function deleteCategory(id: string): Promise<boolean> {
  const index = categories.findIndex((c) => c.id === id)
  if (index === -1) return false

  categories.splice(index, 1)
  return true
}

// Product functions
export async function getProducts(): Promise<Product[]> {
  return products
}

export async function getProductById(id: string): Promise<Product | null> {
  return products.find((p) => p.id === id) || null
}

export async function createProduct(data: Omit<Product, "id" | "created_at" | "updated_at">): Promise<Product> {
  const newProduct: Product = {
    ...data,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  products.push(newProduct)
  return newProduct
}

export async function updateProduct(
  id: string,
  data: Partial<Omit<Product, "id" | "created_at">>,
): Promise<Product | null> {
  const index = products.findIndex((p) => p.id === id)
  if (index === -1) return null

  products[index] = {
    ...products[index],
    ...data,
    updated_at: new Date().toISOString(),
  }
  return products[index]
}

export async function deleteProduct(id: string): Promise<boolean> {
  const index = products.findIndex((p) => p.id === id)
  if (index === -1) return false

  products.splice(index, 1)
  return true
}

// Partner functions
export async function getPartners(): Promise<Partner[]> {
  return partners
}

export async function getSuppliers(): Promise<Partner[]> {
  return partners.filter((p) => p.type === "supplier" || p.type === "both")
}

export async function getCustomers(): Promise<Partner[]> {
  return partners.filter((p) => p.type === "customer" || p.type === "both")
}

export async function getPartnerById(id: string): Promise<Partner | null> {
  return partners.find((p) => p.id === id) || null
}

// Transaction functions
export async function getTransactions(type?: "purchase" | "sale"): Promise<Transaction[]> {
  if (type) {
    return transactions.filter((t) => t.type === type)
  }
  return transactions
}

export async function getTransactionById(id: string): Promise<Transaction | null> {
  return transactions.find((t) => t.id === id) || null
}

export async function getTransactionItems(transactionId: string): Promise<TransactionItem[]> {
  return transactionItems.filter((ti) => ti.transaction_id === transactionId)
}

export async function createTransaction(
  data: Omit<Transaction, "id" | "created_at" | "updated_at">,
  items: Omit<TransactionItem, "id" | "transaction_id" | "created_at">[],
): Promise<Transaction> {
  const newTransaction: Transaction = {
    ...data,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  transactions.push(newTransaction)

  // Add transaction items
  for (const item of items) {
    const newItem: TransactionItem = {
      ...item,
      id: (Date.now() + Math.random()).toString(),
      transaction_id: newTransaction.id,
      created_at: new Date().toISOString(),
    }
    transactionItems.push(newItem)
  }

  return newTransaction
}

export async function updateTransaction(
  id: string,
  data: Partial<Omit<Transaction, "id" | "created_at">>,
): Promise<Transaction | null> {
  const index = transactions.findIndex((t) => t.id === id)
  if (index === -1) return null

  transactions[index] = {
    ...transactions[index],
    ...data,
    updated_at: new Date().toISOString(),
  }
  return transactions[index]
}

export async function deleteTransaction(id: string): Promise<boolean> {
  const index = transactions.findIndex((t) => t.id === id)
  if (index === -1) return false

  transactions.splice(index, 1)
  // Also delete transaction items
  const itemIndices = transactionItems.map((ti, idx) => (ti.transaction_id === id ? idx : -1)).filter((i) => i !== -1)
  for (let i = itemIndices.length - 1; i >= 0; i--) {
    transactionItems.splice(itemIndices[i], 1)
  }
  return true
}

// Inventory adjustment functions
export async function getInventoryAdjustments(): Promise<InventoryAdjustment[]> {
  return inventoryAdjustments
}

export async function getInventoryAdjustmentsByProduct(productId: string): Promise<InventoryAdjustment[]> {
  return inventoryAdjustments.filter((adj) => adj.product_id === productId)
}

export async function createInventoryAdjustment(
  data: Omit<InventoryAdjustment, "id" | "created_at">,
): Promise<InventoryAdjustment> {
  const newAdjustment: InventoryAdjustment = {
    ...data,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
  }
  inventoryAdjustments.push(newAdjustment)

  // Update product stock
  const product = products.find((p) => p.id === data.product_id)
  if (product) {
    if (data.adjustment_type === "in" || data.adjustment_type === "return") {
      product.current_stock += data.quantity
    } else {
      product.current_stock -= data.quantity
    }
  }

  return newAdjustment
}

export async function deleteInventoryAdjustment(id: string): Promise<boolean> {
  const index = inventoryAdjustments.findIndex((adj) => adj.id === id)
  if (index === -1) return false

  inventoryAdjustments.splice(index, 1)
  return true
}

// Payment functions
export async function getPayments(): Promise<Payment[]> {
  return payments
}

export async function getPaymentsByTransaction(transactionId: string): Promise<Payment[]> {
  return payments.filter((p) => p.transaction_id === transactionId)
}

export async function createPayment(data: Omit<Payment, "id" | "created_at">): Promise<Payment> {
  const newPayment: Payment = {
    ...data,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
  }
  payments.push(newPayment)
  return newPayment
}

export async function deletePayment(id: string): Promise<boolean> {
  const index = payments.findIndex((p) => p.id === id)
  if (index === -1) return false

  payments.splice(index, 1)
  return true
}

// Price history functions
export async function getPriceHistory(): Promise<PriceHistory[]> {
  return priceHistory
}

export async function getPriceHistoryByProduct(productId: string): Promise<PriceHistory[]> {
  return priceHistory.filter((ph) => ph.product_id === productId)
}

export async function createPriceHistory(data: Omit<PriceHistory, "id" | "created_at">): Promise<PriceHistory> {
  const newPriceHistory: PriceHistory = {
    ...data,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
  }
  priceHistory.push(newPriceHistory)
  return newPriceHistory
}

// Debt calculation functions
export async function getDebtSummary(): Promise<{
  receivables: number
  payables: number
  transactions: Array<{
    id: string
    type: "purchase" | "sale"
    partner_id: string | null
    partner_name: string
    total: number
    paid: number
    debt: number
    transaction_date: string
  }>
}> {
  const allTransactions = await getTransactions()
  let totalReceivables = 0
  let totalPayables = 0
  const debtTransactions = []

  for (const transaction of allTransactions) {
    const transactionPayments = payments.filter((p) => p.transaction_id === transaction.id)
    const totalPaid = transactionPayments.reduce((sum, p) => sum + p.amount, 0)
    const debt = transaction.final_amount - totalPaid

    if (debt > 0) {
      const partner = await getPartnerById(transaction.partner_id || "")
      debtTransactions.push({
        id: transaction.id,
        type: transaction.type,
        partner_id: transaction.partner_id,
        partner_name: partner?.name || "Không xác định",
        total: transaction.final_amount,
        paid: totalPaid,
        debt,
        transaction_date: transaction.transaction_date,
      })

      if (transaction.type === "sale") {
        totalReceivables += debt
      } else {
        totalPayables += debt
      }
    }
  }

  return {
    receivables: totalReceivables,
    payables: totalPayables,
    transactions: debtTransactions,
  }
}

export async function createPartner(data: Omit<Partner, "id" | "created_at" | "updated_at">): Promise<Partner> {
  const newPartner: Partner = {
    ...data,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  partners.push(newPartner)
  return newPartner
}

export async function updatePartner(
  id: string,
  data: Partial<Omit<Partner, "id" | "created_at">>,
): Promise<Partner | null> {
  const index = partners.findIndex((p) => p.id === id)
  if (index === -1) return null

  partners[index] = {
    ...partners[index],
    ...data,
    updated_at: new Date().toISOString(),
  }
  return partners[index]
}

export async function deletePartner(id: string): Promise<boolean> {
  const index = partners.findIndex((p) => p.id === id)
  if (index === -1) return false

  partners.splice(index, 1)
  return true
}
