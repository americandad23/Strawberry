"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Minus, Trash2, Loader2 } from "lucide-react"
import { sendOrderEmail } from "@/app/actions/send-order-email"

interface Wine {
  id: number
  name: string
  singlePrice: number
  casePrice: number
}

interface OrderItem {
  wineId: number
  wineName: string
  quantity: number
  type: "single" | "case"
  price: number
}

export function WineOrderForm({ wines }: { wines: Wine[] }) {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([])
  const [customerName, setCustomerName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [notes, setNotes] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addToOrder = (wine: Wine, type: "single" | "case") => {
    const existingIndex = orderItems.findIndex(
      (item) => item.wineId === wine.id && item.type === type
    )

    if (existingIndex >= 0) {
      const updated = [...orderItems]
      updated[existingIndex].quantity += 1
      setOrderItems(updated)
    } else {
      setOrderItems([
        ...orderItems,
        {
          wineId: wine.id,
          wineName: wine.name,
          quantity: 1,
          type,
          price: type === "single" ? wine.singlePrice : wine.casePrice,
        },
      ])
    }
  }

  const updateQuantity = (index: number, delta: number) => {
    const updated = [...orderItems]
    updated[index].quantity += delta
    if (updated[index].quantity <= 0) {
      updated.splice(index, 1)
    }
    setOrderItems(updated)
  }

  const removeItem = (index: number) => {
    const updated = [...orderItems]
    updated.splice(index, 1)
    setOrderItems(updated)
  }

  const total = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const result = await sendOrderEmail({
      customerName,
      customerEmail,
      customerPhone,
      notes,
      orderItems,
      total,
    })

    setIsLoading(false)

    if (result.success) {
      setSubmitted(true)
    } else {
      setError("There was an issue submitting your order. Please try again or contact us directly.")
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl font-bold text-foreground mb-2">Order Submitted!</h3>
        <p className="text-muted-foreground">
          Thank you for your order. We will contact you shortly to confirm the details.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Wine Selection */}
      <div>
        <h3 className="font-semibold text-foreground mb-4">Select Wines</h3>
        <div className="space-y-3">
          {wines.map((wine) => (
            <div
              key={wine.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-secondary/30 rounded-lg"
            >
              <div className="flex-1">
                <p className="font-medium text-foreground">{wine.name}</p>
                <p className="text-sm text-muted-foreground">
                  R{wine.singlePrice} / bottle | R{wine.casePrice} / case
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addToOrder(wine, "single")}
                  className="text-xs"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Bottle
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addToOrder(wine, "case")}
                  className="text-xs"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Case
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary */}
      {orderItems.length > 0 && (
        <div>
          <h3 className="font-semibold text-foreground mb-4">Your Order</h3>
          <div className="space-y-2 mb-4">
            {orderItems.map((item, index) => (
              <div
                key={`${item.wineId}-${item.type}`}
                className="flex items-center justify-between gap-4 p-3 bg-card border border-border rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground text-sm">{item.wineName}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.type === "single" ? "Single Bottle" : "Case (12 bottles)"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 bg-transparent"
                    onClick={() => updateQuantity(index, -1)}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 bg-transparent"
                    onClick={() => updateQuantity(index, 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    onClick={() => removeItem(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <p className="font-semibold text-primary w-24 text-right">
                  R{item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center p-4 bg-primary/10 rounded-lg">
            <span className="font-semibold text-foreground">Total</span>
            <span className="text-xl font-bold text-primary">R{total}</span>
          </div>
        </div>
      )}

      {/* Customer Details */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground">Your Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              required
              className="mt-1"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              required
              className="mt-1"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="notes">Additional Notes</Label>
          <Textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any special requests or delivery instructions..."
            className="mt-1"
            rows={3}
          />
        </div>
      </div>

      {error && (
        <p className="text-destructive text-sm text-center">{error}</p>
      )}

      <Button
        type="submit"
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        disabled={orderItems.length === 0 || isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Order"
        )}
      </Button>
    </form>
  )
}
