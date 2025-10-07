"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Minus, ExternalLink } from "lucide-react"

const topMovers = [
  {
    keyword: "seo automation tools",
    currentRank: 3,
    previousRank: 8,
    change: 5,
    trend: "up",
    project: "E-commerce Store",
    searchVolume: 8900,
  },
  {
    keyword: "keyword research software",
    currentRank: 7,
    previousRank: 5,
    change: -2,
    trend: "down",
    project: "Tech Blog",
    searchVolume: 5400,
  },
  {
    keyword: "serp analysis tool",
    currentRank: 12,
    previousRank: 17,
    change: 5,
    trend: "up",
    project: "E-commerce Store",
    searchVolume: 3200,
  },
  {
    keyword: "content optimization",
    currentRank: 8,
    previousRank: 8,
    change: 0,
    trend: "stable",
    project: "Local Business",
    searchVolume: 4100,
  },
  {
    keyword: "rank tracking software",
    currentRank: 15,
    previousRank: 11,
    change: -4,
    trend: "down",
    project: "Tech Blog",
    searchVolume: 2800,
  },
]

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case "up":
      return TrendingUp
    case "down":
      return TrendingDown
    default:
      return Minus
  }
}

const getTrendColor = (trend: string) => {
  switch (trend) {
    case "up":
      return "text-green-500"
    case "down":
      return "text-red-500"
    default:
      return "text-slate-400"
  }
}

export function RankingsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Movers</CardTitle>
        <CardDescription>Biggest ranking changes this week</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topMovers.map((keyword, index) => {
            const TrendIcon = getTrendIcon(keyword.trend)
            const trendColor = getTrendColor(keyword.trend)

            return (
              <div key={index} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-slate-900">{keyword.keyword}</span>
                    <Badge variant="outline" className="text-xs">
                      #{keyword.currentRank}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-slate-500">
                    <span>{keyword.project}</span>
                    <span>{keyword.searchVolume.toLocaleString()} vol</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <TrendIcon className={`h-4 w-4 ${trendColor}`} />
                    {keyword.change !== 0 && (
                      <span className={`text-sm font-medium ${trendColor}`}>{Math.abs(keyword.change)}</span>
                    )}
                  </div>
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
