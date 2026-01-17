# Hedamo – Product Disclosure UI (Frontend Assignment)

This project implements a product listing + product detail interface for a disclosure-based system.
All data displayed is producer-declared and is not verification or certification.

## Key Features

- Product list view:
  - Name, category, producer, status, last updated timestamp
  - Search (product / producer / category)
  - Filters (category, status)
  - Sorting (updated date, name)
  - Loading + empty states
- Product detail view:
  - Disclosure summary (declared by, declared date, evidence count)
  - Version history (2+ versions)
  - Mandatory disclaimer:
    "This page presents producer-declared information; it is not certification or verification."

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui

## Local Setup

```bash
npm install
npm run dev
