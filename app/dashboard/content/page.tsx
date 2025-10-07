import { ContentHeader } from "@/components/content/content-header"
import { ContentStats } from "@/components/content/content-stats"
import { ContentFilters } from "@/components/content/content-filters"
import { ContentGrid } from "@/components/content/content-grid"

export default function ContentPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <ContentHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <ContentStats />
          <ContentFilters />
          <ContentGrid />
        </div>
      </main>
    </div>
  )
}
