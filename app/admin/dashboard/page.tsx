"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Download, FileSpreadsheet, FileText, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface OrderItem {
  wine: string
  type: "Single Bottle" | "Case (12)"
  quantity: number
  price: number
}

interface Order {
  id: string
  date: string
  customerName: string
  customerEmail: string
  customerPhone: string
  items: OrderItem[]
  total: number
  status: "Pending" | "Confirmed" | "Shipped" | "Delivered"
  notes?: string
}

const fakeOrders: Order[] = [
  {
    id: "ORD-001",
    date: "2026-01-28",
    customerName: "Jan van der Merwe",
    customerEmail: "jan.vdm@email.co.za",
    customerPhone: "+27 82 123 4567",
    items: [
      { wine: "Kanonkop Pinotage 2018", type: "Case (12)", quantity: 1, price: 2640 },
      { wine: "Meerlust Rubicon 2017", type: "Single Bottle", quantity: 3, price: 1050 },
    ],
    total: 3690,
    status: "Confirmed",
    notes: "Please deliver before 5pm",
  },
  {
    id: "ORD-002",
    date: "2026-01-27",
    customerName: "Sarah Johnson",
    customerEmail: "sarah.j@gmail.com",
    customerPhone: "+27 83 456 7890",
    items: [
      { wine: "Rust en Vrede Estate 2016", type: "Single Bottle", quantity: 6, price: 2100 },
    ],
    total: 2100,
    status: "Shipped",
  },
  {
    id: "ORD-003",
    date: "2026-01-26",
    customerName: "Pieter Botha",
    customerEmail: "pbotha@work.co.za",
    customerPhone: "+27 84 789 0123",
    items: [
      { wine: "Kanonkop Pinotage 1985", type: "Single Bottle", quantity: 2, price: 1500 },
      { wine: "Meerlust Rubicon 1982", type: "Single Bottle", quantity: 1, price: 950 },
      { wine: "Rust en Vrede 1979", type: "Single Bottle", quantity: 1, price: 1200 },
    ],
    total: 3650,
    status: "Delivered",
    notes: "Vintage collection for anniversary",
  },
  {
    id: "ORD-004",
    date: "2026-01-25",
    customerName: "Emma Nkosi",
    customerEmail: "emma.nkosi@outlook.com",
    customerPhone: "+27 72 234 5678",
    items: [
      { wine: "Warwick Trilogy 2019", type: "Case (12)", quantity: 2, price: 4560 },
    ],
    total: 4560,
    status: "Pending",
    notes: "Corporate gift order",
  },
  {
    id: "ORD-005",
    date: "2026-01-24",
    customerName: "David Miller",
    customerEmail: "dmiller@email.com",
    customerPhone: "+27 81 345 6789",
    items: [
      { wine: "Simonsig Tiara 2017", type: "Single Bottle", quantity: 4, price: 1000 },
      { wine: "Kanonkop Pinotage 2018", type: "Single Bottle", quantity: 2, price: 440 },
    ],
    total: 1440,
    status: "Confirmed",
  },
  {
    id: "ORD-006",
    date: "2026-01-23",
    customerName: "Anna Pretorius",
    customerEmail: "anna.p@gmail.com",
    customerPhone: "+27 73 567 8901",
    items: [
      { wine: "Alto Rouge 1978", type: "Single Bottle", quantity: 1, price: 850 },
      { wine: "Blaauwklippen 1983", type: "Single Bottle", quantity: 1, price: 720 },
      { wine: "Delheim Grand Reserve 1980", type: "Single Bottle", quantity: 2, price: 1600 },
    ],
    total: 3170,
    status: "Delivered",
  },
  {
    id: "ORD-007",
    date: "2026-01-22",
    customerName: "Michael Thompson",
    customerEmail: "mthompson@business.co.za",
    customerPhone: "+27 82 678 9012",
    items: [
      { wine: "Meerlust Rubicon 2017", type: "Case (12)", quantity: 1, price: 4200 },
      { wine: "Warwick Trilogy 2019", type: "Case (12)", quantity: 1, price: 2280 },
    ],
    total: 6480,
    status: "Shipped",
    notes: "Restaurant order - need invoice",
  },
  {
    id: "ORD-008",
    date: "2026-01-21",
    customerName: "Lisa van Wyk",
    customerEmail: "lisa.vw@email.co.za",
    customerPhone: "+27 84 890 1234",
    items: [
      { wine: "Simonsig Tiara 2017", type: "Single Bottle", quantity: 6, price: 1500 },
    ],
    total: 1500,
    status: "Delivered",
  },
]

export default function AdminDashboard() {
  const [orders] = useState<Order[]>(fakeOrders)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const pendingOrders = orders.filter((o) => o.status === "Pending").length
  const completedOrders = orders.filter((o) => o.status === "Delivered").length

  const generateCSV = () => {
    const headers = ["Order ID", "Date", "Customer Name", "Email", "Phone", "Items", "Total (R)", "Status", "Notes"]
    const rows = orders.map((order) => [
      order.id,
      order.date,
      order.customerName,
      order.customerEmail,
      order.customerPhone,
      order.items.map((i) => `${i.wine} (${i.type} x${i.quantity})`).join("; "),
      order.total.toString(),
      order.status,
      order.notes || "",
    ])

    const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `wynland-orders-${new Date().toISOString().split("T")[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const generatePDF = () => {
    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Wynland Boerdery - Order Report</title>
        <style>
          body { font-family: Georgia, serif; padding: 40px; color: #333; }
          h1 { color: #2d5a3d; border-bottom: 2px solid #2d5a3d; padding-bottom: 10px; }
          h2 { color: #2d5a3d; margin-top: 30px; }
          .summary { display: flex; gap: 40px; margin: 20px 0; }
          .summary-item { background: #f5f0e8; padding: 15px 25px; border-radius: 8px; }
          .summary-item h3 { margin: 0; font-size: 14px; color: #666; }
          .summary-item p { margin: 5px 0 0; font-size: 24px; font-weight: bold; color: #2d5a3d; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          th { background: #2d5a3d; color: white; }
          tr:nth-child(even) { background: #f9f9f9; }
          .status { padding: 4px 8px; border-radius: 4px; font-size: 12px; }
          .status-pending { background: #fef3c7; color: #92400e; }
          .status-confirmed { background: #dbeafe; color: #1e40af; }
          .status-shipped { background: #e0e7ff; color: #3730a3; }
          .status-delivered { background: #d1fae5; color: #065f46; }
          .footer { margin-top: 40px; text-align: center; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <h1>Wynland Boerdery - Order Report</h1>
        <p>Generated: ${new Date().toLocaleDateString("en-ZA", { dateStyle: "full" })}</p>
        
        <div class="summary">
          <div class="summary-item">
            <h3>Total Orders</h3>
            <p>${orders.length}</p>
          </div>
          <div class="summary-item">
            <h3>Total Revenue</h3>
            <p>R ${totalRevenue.toLocaleString()}</p>
          </div>
          <div class="summary-item">
            <h3>Pending</h3>
            <p>${pendingOrders}</p>
          </div>
          <div class="summary-item">
            <h3>Completed</h3>
            <p>${completedOrders}</p>
          </div>
        </div>

        <h2>Order Details</h2>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Contact</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${orders
              .map(
                (order) => `
              <tr>
                <td>${order.id}</td>
                <td>${order.date}</td>
                <td>${order.customerName}</td>
                <td>${order.customerEmail}<br/>${order.customerPhone}</td>
                <td>${order.items.map((i) => `${i.wine} (${i.type} x${i.quantity})`).join("<br/>")}</td>
                <td>R ${order.total.toLocaleString()}</td>
                <td><span class="status status-${order.status.toLowerCase()}">${order.status}</span></td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>

        <div class="footer">
          <p>Wynland Boerdery | Mooiberge Strawberry Farm | Stellenbosch Winelands</p>
        </div>
      </body>
      </html>
    `

    printWindow.document.write(htmlContent)
    printWindow.document.close()
    printWindow.onload = () => {
      printWindow.print()
    }
  }

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "Pending":
        return "bg-amber-100 text-amber-800"
      case "Confirmed":
        return "bg-blue-100 text-blue-800"
      case "Shipped":
        return "bg-indigo-100 text-indigo-800"
      case "Delivered":
        return "bg-emerald-100 text-emerald-800"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to website
            </Link>
            <h1 className="font-serif text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Wine order management</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={generateCSV} variant="outline" className="gap-2 bg-transparent">
              <FileSpreadsheet className="h-4 w-4" />
              Export CSV
            </Button>
            <Button onClick={generatePDF} className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
              <FileText className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">{orders.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">R {totalRevenue.toLocaleString()}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-amber-600">{pendingOrders}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-emerald-600">{completedOrders}</p>
            </CardContent>
          </Card>
        </div>

        {/* Orders Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Recent Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{order.customerName}</p>
                          <p className="text-sm text-muted-foreground">{order.customerEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {order.items.slice(0, 2).map((item, i) => (
                            <p key={i}>
                              {item.wine.length > 25 ? `${item.wine.substring(0, 25)}...` : item.wine}
                            </p>
                          ))}
                          {order.items.length > 2 && (
                            <p className="text-muted-foreground">+{order.items.length - 2} more</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">R {order.total.toLocaleString()}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(order)}>
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Order Detail Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Order {selectedOrder.id}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{selectedOrder.date}</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(null)}>
                  Close
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Customer Information</h3>
                  <div className="bg-muted/50 rounded-lg p-4 space-y-1">
                    <p>
                      <span className="text-muted-foreground">Name:</span> {selectedOrder.customerName}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Email:</span> {selectedOrder.customerEmail}
                    </p>
                    <p>
                      <span className="text-muted-foreground">Phone:</span> {selectedOrder.customerPhone}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Order Items</h3>
                  <div className="space-y-2">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center bg-muted/50 rounded-lg p-3">
                        <div>
                          <p className="font-medium">{item.wine}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.type} x {item.quantity}
                          </p>
                        </div>
                        <p className="font-semibold">R {item.price.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center border-t pt-4">
                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOrder.status)}`}
                    >
                      {selectedOrder.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total</p>
                    <p className="text-2xl font-bold text-primary">R {selectedOrder.total.toLocaleString()}</p>
                  </div>
                </div>

                {selectedOrder.notes && (
                  <div>
                    <h3 className="font-semibold mb-2">Notes</h3>
                    <p className="bg-muted/50 rounded-lg p-4 text-muted-foreground">{selectedOrder.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
