"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { fetchProductById, formatDate, Product } from "@/lib/products"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"

export default function ProductDetailClient() {
  const params = useParams()
  const id = String(params.id)

  const [loading, setLoading] = useState(true)
  const [product, setProduct] = useState<Product | null>(null)

  useEffect(() => {
    let active = true
    setLoading(true)

    fetchProductById(id).then((p) => {
      if (!active) return
      setProduct(p)
      setLoading(false)
    })

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Skeleton className="h-6 w-44" />
        <Skeleton className="mt-5 h-8 w-72" />
        <Skeleton className="mt-2 h-4 w-52" />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Skeleton className="h-44 w-full rounded-2xl" />
          <Skeleton className="h-44 w-full rounded-2xl" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Link href="/products" className="text-sm text-muted-foreground hover:underline">
          ← Back to products
        </Link>
        <div className="mt-6">
          <h1 className="text-xl font-semibold">Product not found</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            This product may not exist or may have been removed.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Link
          href="/products"
          className="text-sm text-muted-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          ← Back to products
        </Link>

        {/* Header */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{product.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {product.category} · {product.producer}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Updated {formatDate(product.updatedAt)}
            </p>
          </div>

          <Badge className="rounded-full bg-muted text-foreground">
            {product.status}
          </Badge>
        </div>

        <Separator className="my-6" />

        {/* Required disclaimer */}
        <Card className="rounded-2xl border">
          <CardContent className="p-5">
            <p className="text-sm font-medium">
              This page presents producer-declared information; it is not certification or verification.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Information and evidence (if attached) are provided by the producer.
            </p>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {/* Disclosure summary */}
          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <h2 className="text-sm font-semibold">Disclosure summary</h2>
              <p className="mt-1 text-sm text-muted-foreground">{product.summary}</p>

              <Separator className="my-4" />

              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Declared by</span>
                  <span className="font-medium">{product.declaredBy}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Declared at</span>
                  <span className="font-medium">{formatDate(product.declaredAt)}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Evidence attached</span>
                  <span className="font-medium">
                    {product.evidenceCount > 0 ? `${product.evidenceCount} file(s)` : "None"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Version history */}
          <Card className="rounded-2xl">
            <CardContent className="p-5">
              <h2 className="text-sm font-semibold">Version history</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Historical producer updates to the disclosure.
              </p>

              <Separator className="my-4" />

              <div className="space-y-3">
                {product.versions.map((v) => (
                  <div
                    key={v.version}
                    className="rounded-xl border p-3 transition-all duration-200 hover:bg-muted/40"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{v.version}</div>
                      <Badge className="rounded-full bg-muted text-foreground">
                        {v.status}
                      </Badge>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {formatDate(v.date)}
                    </div>
                    {v.note ? (
                      <div className="mt-2 text-sm text-muted-foreground">{v.note}</div>
                    ) : null}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <p className="mt-8 text-xs text-muted-foreground">
          Hedamo displays producer-declared information and does not validate accuracy.
        </p>
      </div>
    </div>
  )
}
