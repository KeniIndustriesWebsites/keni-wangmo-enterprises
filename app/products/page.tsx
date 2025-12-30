"use client";
import Link from "next/link"
import Image from "next/image"

import productData from "@/lib/productImages.json"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"

import * as React from "react"


export default function Products() {
  // Flatten all products with category info
  const categories = productData.categories || [];
  const allProducts = categories.flatMap((cat) =>
    cat.products.map((prod) => ({ ...prod, category: cat.name, categoryId: cat.id, categoryType: cat.type }))
  );

  // Get unique category options
  const categoryOptions = categories.map((cat) => ({ id: cat.id, name: cat.name }));

  const [selectedCategory, setSelectedCategory] = React.useState<string | undefined>(undefined);

  const filteredProducts = allProducts.filter((p) => {
    return !selectedCategory || p.categoryId === selectedCategory;
  });

  return (
    <div className="space-y-20">
      <section className="bg-secondary/70 pt-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Collections</p>
          <h1 className="text-4xl font-semibold text-balance sm:text-5xl">Curated, compliant equipment programs.</h1>
          <p className="text-muted-foreground">
            Whether you are building a pastry lab, airline catering kitchen, or boutique coffee bar, we source modular kits
            that respect workflow, hygiene, and energy efficiency.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap gap-4 mb-8">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-100">
              <SelectValue placeholder="Filter by Category" />
            </SelectTrigger>
            <SelectContent className="backdrop-blur-md bg-background/80 max-h-60 overflow-y-auto">
              <SelectItem value={undefined}> -  All Categories</SelectItem>
              {categoryOptions.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Card key={product.id}>
              <CardHeader>
                <CardTitle>{product.name}</CardTitle>
                <CardDescription>{product.category} &mdash; {product.productType}</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Product images can be rendered here if available */}
                {product.images && product.images.length > 0 ? (
                  <img src={product.images[0]} alt={product.name} className="w-full h-40 object-contain rounded-lg" />
                ) : (
                  <div className="w-full h-40 flex items-center justify-center bg-muted rounded-lg text-muted-foreground text-xs">No image</div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl rounded-[2.5rem] border border-border/70 bg-gradient-to-br from-foreground via-foreground/95 to-foreground/85 px-8 py-12 text-background">
        <div className="flex flex-col gap-6 text-center">
          <h2 className="text-3xl font-semibold">Need a full BOQ?</h2>
          <p className="text-sm text-background/70">
            Share the menu mix, number of covers, and daily production cycles. We will revert with a structured bill of
            quantities, brand suggestions, and phased delivery roadmap.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/contact" className="rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground">
              Send brief
            </Link>
            <Link href="/about" className="rounded-full border border-background/40 px-6 py-3 text-sm font-semibold text-background">
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
