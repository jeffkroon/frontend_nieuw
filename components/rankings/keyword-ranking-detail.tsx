import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Eye, Target, Calendar } from "lucide-react"

interface KeywordRankingDetailProps {
  keywordId: string
}

export function KeywordRankingDetail({ keywordId }: KeywordRankingDetailProps) {
  // Mock data - in real app, fetch based on keywordId
  const keywordData = {
    keyword: "seo automation tools",
    currentRank: 3,
    previousRank: 8,
    bestRank: 2,
    worstRank: 25,
    searchVolume: 8900,
    difficulty: 65,
    cpc: 2.45,
    project: "E-commerce Store",
    url: "https://example.com/seo-automation-tools",
    lastUpdated: "2024-01-15 14:30:00",
    trackingSince: "2023-06-15",
  }

  const change = keywordData.previousRank - keywordData.currentRank
  const isImproved = change > 0

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl">{keywordData.keyword}</CardTitle>
            <p className="text-sm text-slate-600 mt-1">{keywordData.project}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="text-lg px-3 py-1">
              #{keywordData.currentRank}
            </Badge>
            <div className="flex items-center space-x-1">
              {isImproved ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <span className={`text-sm font-medium ${isImproved ? "text-green-600" : "text-red-600"}`}>
                {Math.abs(change)} positions
              </span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Eye className="h-4 w-4 text-slate-400" />
              <span className="text-sm text-slate-600">Search Volume</span>
            </div>
            <p className="text-lg font-semibold">{keywordData.searchVolume.toLocaleString()}/mo</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-slate-400" />
              <span className="text-sm text-slate-600">Difficulty</span>
            </div>
            <p className="text-lg font-semibold">{keywordData.difficulty}%</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-slate-400" />
              <span className="text-sm text-slate-600">Best Rank</span>
            </div>
            <p className="text-lg font-semibold">#{keywordData.bestRank}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-slate-400" />
              <span className="text-sm text-slate-600">Tracking Since</span>
            </div>
            <p className="text-lg font-semibold">{new Date(keywordData.trackingSince).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600">Ranking URL</p>
              <p className="text-sm text-blue-600 hover:underline cursor-pointer">{keywordData.url}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-600">Last Updated</p>
              <p className="text-sm text-slate-900">{new Date(keywordData.lastUpdated).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
