import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ecommerce Development | Online Store & Shopping Cart - Sarpyx",
  description: "Custom ecommerce development: online stores, shopping cart, payment gateways, inventory. High-converting ecommerce websites. Get a quote.",
  keywords: ["ecommerce development", "online store", "shopping cart", "ecommerce website", "online shop development"],
}

export default function EcommerceLayout({ children }: { children: React.ReactNode }) {
  return children
}
