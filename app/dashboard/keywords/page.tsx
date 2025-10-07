import { KeywordsHeader } from "@/components/keywords/keywords-header"
import { KeywordsTable } from "@/components/keywords/keywords-table"
import { KeywordsStats } from "@/components/keywords/keywords-stats"
import { KeywordFilters } from "@/components/keywords/keyword-filters"

export default function KeywordsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <KeywordsHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <KeywordsStats />
          <KeywordFilters />
          <KeywordsTable />
        </div>
      </main>
    </div>
  )
}
