import { SerpHistoryHeader } from "@/components/serp/serp-history-header"
import { SerpHistoryTable } from "@/components/serp/serp-history-table"
import { SerpHistoryFilters } from "@/components/serp/serp-history-filters"

export default function SerpHistoryPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SerpHistoryHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <SerpHistoryFilters />
          <SerpHistoryTable />
        </div>
      </main>
    </div>
  )
}
