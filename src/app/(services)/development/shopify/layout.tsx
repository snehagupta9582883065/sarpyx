import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Shopify Development | Custom Stores & Migration - Sarpyx",
  description: "Shopify development: custom themes, Shopify Plus, migration from WooCommerce/Magento. Build high-converting Shopify stores. Certified partners.",
  keywords: ["Shopify development", "Shopify store", "Shopify Plus", "ecommerce migration", "Shopify agency"],
}

export default function ShopifyLayout({ children }: { children: React.ReactNode }) {
  return children
}
