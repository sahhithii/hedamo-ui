export type ProductStatus = "Draft" | "Submitted" | "Published"

export type ProductVersion = {
  version: string
  date: string
  status: ProductStatus
  note?: string
}

export type Product = {
  id: string
  name: string
  category: string
  producer: string
  status: ProductStatus
  updatedAt: string
  declaredBy: string
  declaredAt: string
  evidenceCount: number
  versions: ProductVersion[]
  summary: string
}

const PRODUCTS: Product[] = [
  {
    id: "p-001",
    name: "ForestFiber Tissue Roll",
    category: "Paper Goods",
    producer: "NorthRidge Mills",
    status: "Published",
    updatedAt: "2026-01-14T10:22:00Z",
    declaredBy: "NorthRidge Mills",
    declaredAt: "2026-01-10T08:10:00Z",
    evidenceCount: 3,
    summary:
      "Producer-reported composition and sourcing disclosure for tissue roll product line.",
    versions: [
      { version: "v1.0", date: "2026-01-10T08:10:00Z", status: "Submitted" },
      {
        version: "v1.1",
        date: "2026-01-14T10:22:00Z",
        status: "Published",
        note: "Disclosure published by producer.",
      },
    ],
  },
  {
    id: "p-002",
    name: "CalmClean Hand Wash",
    category: "Personal Care",
    producer: "LuneLab Co.",
    status: "Submitted",
    updatedAt: "2026-01-13T16:40:00Z",
    declaredBy: "LuneLab Co.",
    declaredAt: "2026-01-12T09:00:00Z",
    evidenceCount: 1,
    summary: "Producer-declared ingredient overview and batch handling details.",
    versions: [
      {
        version: "v1.0",
        date: "2026-01-12T09:00:00Z",
        status: "Draft",
        note: "Initial draft created by producer.",
      },
      {
        version: "v1.1",
        date: "2026-01-13T16:40:00Z",
        status: "Submitted",
        note: "Disclosure submitted for publication.",
      },
    ],
  },
  {
    id: "p-003",
    name: "PureSpring Bottle 500ml",
    category: "Beverage",
    producer: "PureSpring Waters",
    status: "Draft",
    updatedAt: "2026-01-11T12:15:00Z",
    declaredBy: "PureSpring Waters",
    declaredAt: "2026-01-11T12:15:00Z",
    evidenceCount: 0,
    summary: "Draft disclosure for packaging format and sourcing statements.",
    versions: [
      {
        version: "v0.9",
        date: "2026-01-09T10:00:00Z",
        status: "Draft",
        note: "Early draft (internal producer revision).",
      },
      {
        version: "v1.0",
        date: "2026-01-11T12:15:00Z",
        status: "Draft",
        note: "Draft updated with packaging details.",
      },
    ],
  },
  {
    id: "p-004",
    name: "CivicShield Surface Spray",
    category: "Household",
    producer: "CivicShield Labs",
    status: "Published",
    updatedAt: "2026-01-09T18:30:00Z",
    declaredBy: "CivicShield Labs",
    declaredAt: "2026-01-06T11:20:00Z",
    evidenceCount: 2,
    summary: "Producer-reported formulation summary and usage disclosure.",
    versions: [
      {
        version: "v1.0",
        date: "2026-01-06T11:20:00Z",
        status: "Submitted",
      },
      {
        version: "v1.2",
        date: "2026-01-09T18:30:00Z",
        status: "Published",
      },
    ],
  },
]

export async function fetchProducts(): Promise<Product[]> {
  await new Promise((r) => setTimeout(r, 450))
  return PRODUCTS
}

export async function fetchProductById(id: string): Promise<Product | null> {
  await new Promise((r) => setTimeout(r, 350))
  return PRODUCTS.find((p) => p.id === id) ?? null
}

/** ✅ Safe formatter: never shows "Invalid Date" */
export function formatDate(iso: string | undefined | null) {
  if (!iso) return "—"
  const d = new Date(iso)
  if (isNaN(d.getTime())) return "—"
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
}
