"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import {
  fetchProducts,
  formatDate,
  Product,
  ProductStatus,
} from "@/lib/products"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function statusBadgeClass(status: ProductStatus) {
  if (status === "Draft") return "bg-muted text-muted-foreground"
  if (status === "Submitted")
    return "bg-amber-50 text-amber-700 border border-amber-200"
  return "bg-emerald-50 text-emerald-700 border border-emerald-200"
}

export default function ProductsClient() {
  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState<Product[]>([])

  const [q, setQ] = useState("")
  const [category, setCategory] = useState("all")
  const [status, setStatus] = useState<ProductStatus | "all">("all")
  const [sortBy, setSortBy] = useState<"updated" | "name">("updated")

  useEffect(() => {
    let active = true
    setLoading(true)

    fetchProducts().then((data) => {
      if (!active) return
      setProducts(data)
      setLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category))).sort()
  }, [products])

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()

    let out = products.filter((p) => {
      const matchesQuery =
        query.length === 0 ||
        p.name.toLowerCase().includes(query) ||
        p.producer.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)

      const matchesCategory = category === "all" || p.category === category
      const matchesStatus = status === "all" || p.status === status

      return matchesQuery && matchesCategory && matchesStatus
    })

    out.sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name)
      return (
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      )
    })

    return out
  }, [products, q, category, status, sortBy])

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Review producer-declared disclosures in a structured format.
            </p>
          </div>

          <div className="text-xs text-muted-foreground">
            {loading ? "Loading..." : `${filtered.length} result(s)`}
          </div>
        </div>

        <Separator className="my-6" />

        {/* Controls */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="md:col-span-6">
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by product, producer, or category..."
              className="h-10"
            />
          </div>

          <div className="md:col-span-3">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-3">
            <Select
  value={status}
  onValueChange={(v) => setStatus(v as ProductStatus | "all")}
>


              <SelectTrigger className="h-10">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All status</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Submitted">Submitted</SelectItem>
                <SelectItem value="Published">Published</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-3">
            <Select
  value={sortBy}
  onValueChange={(v) => {
    if (v === "updated" || v === "name") setSortBy(v)
  }}
>

              <SelectTrigger className="h-10">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="updated">Sort by updated date</SelectItem>
                <SelectItem value="name">Sort by name</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* List */}
        <div className="mt-6">
          {loading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="rounded-2xl">
                  <CardContent className="p-5 space-y-3">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-40" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <Card className="rounded-2xl border-dashed">
              <CardContent className="p-8 text-center">
                <h2 className="text-base font-semibold">No products found</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting filters or clearing the search.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filtered.map((p) => (
                <Link key={p.id} href={`/products/${p.id}`} className="block">
                  <Card className="rounded-2xl transition-all duration-200 hover:-translate-y-[2px] hover:shadow-md focus-within:ring-2 focus-within:ring-ring">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="text-base font-semibold leading-tight">
                            {p.name}
                          </h2>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {p.category} · {p.producer}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Producer-reported disclosure
                          </p>
                        </div>

                        <Badge
                          className={`${statusBadgeClass(p.status)} rounded-full`}
                          variant="outline"
                        >
                          {p.status}
                        </Badge>
                      </div>

                      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                        <span>Information provided by producer</span>
                        <span>Updated {formatDate(p.updatedAt)}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>

        <p className="mt-10 text-xs text-muted-foreground">
          Hedamo displays producer-declared information and does not verify
          accuracy.
        </p>
      </div>
    </div>
  )
}
