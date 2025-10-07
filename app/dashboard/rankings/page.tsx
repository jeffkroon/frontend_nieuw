import { RankingsHeader } from "@/components/rankings/rankings-header"
import { RankingsOverview } from "@/components/rankings/rankings-overview"
import { RankingsChart } from "@/components/rankings/rankings-chart"
import { RankingsTable } from "@/components/rankings/rankings-table"
import { RankingFilters } from "@/components/rankings/ranking-filters"

export default function RankingsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <RankingsHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <RankingsOverview />
          <RankingFilters />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RankingsChart />
            </div>
            <div className="space-y-6">
              <RankingsTable />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
