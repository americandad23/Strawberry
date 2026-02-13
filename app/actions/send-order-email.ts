"use server"

interface OrderItem {
  wineId: number
  wineName: string
  quantity: number
  type: "single" | "case"
  price: number
}

interface OrderData {
  customerName: string
  customerEmail: string
  customerPhone: string
  notes: string
  orderItems: OrderItem[]
  total: number
}

export async function sendOrderEmail(data: OrderData) {
  const orderItemsText = data.orderItems
    .map(
      (item) =>
        `- ${item.wineName}: ${item.quantity} x ${item.type === "single" ? "Single Bottle" : "Case (12 bottles)"} @ R${item.price} each = R${item.price * item.quantity}`
    )
    .join("\n")

  const emailBody = `
New Wine Order from Wynland Boerdery Website

CUSTOMER DETAILS:
-----------------
Name: ${data.customerName}
Email: ${data.customerEmail}
Phone: ${data.customerPhone}

ORDER ITEMS:
-----------------
${orderItemsText}

-----------------
TOTAL: R${data.total}

ADDITIONAL NOTES:
-----------------
${data.notes || "None"}

---
This order was submitted via the Wynland Boerdery website.
  `.trim()

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Wynland Boerdery <onboarding@resend.dev>",
        to: "gabriel813111@gmail.com",
        subject: `New Wine Order from ${data.customerName}`,
        text: emailBody,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error("[v0] Resend API error:", error)
      return { success: false, error: "Failed to send email" }
    }

    return { success: true }
  } catch (error) {
    console.error("[v0] Email sending error:", error)
    return { success: false, error: "Failed to send email" }
  }
}
