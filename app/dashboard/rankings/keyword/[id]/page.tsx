import { KeywordRankingDetail } from "@/components/rankings/keyword-ranking-detail"
import { KeywordRankingHistory } from "@/components/rankings/keyword-ranking-history"
import { KeywordCompetitors } from "@/components/rankings/keyword-competitors"
import { KeywordSerpFeatures } from "@/components/rankings/keyword-serp-features"

interface KeywordDetailPageProps {
  params: {
    id: string
  }
}

export default function KeywordDetailPage({ params }: KeywordDetailPageProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <a href="/dashboard" className="text-sm text-slate-600 hover:text-slate-900">
                Dashboard
              </a>
              <span className="text-slate-400">/</span>
              <a href="/dashboard/rankings" className="text-sm text-slate-600 hover:text-slate-900">
                Rankings
              </a>
              <span className="text-slate-400">/</span>
              <h1 className="text-lg font-semibold text-slate-900">Keyword Details</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <KeywordRankingDetail keywordId={params.id} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <KeywordRankingHistory keywordId={params.id} />
            <KeywordCompetitors keywordId={params.id} />
          </div>

          <KeywordSerpFeatures keywordId={params.id} />
        </div>
      </main>
    </div>
  )
}
