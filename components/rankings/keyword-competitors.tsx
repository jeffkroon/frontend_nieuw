import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, TrendingUp, TrendingDown } from "lucide-react"

interface KeywordCompetitorsProps {
  keywordId: string
}

const competitors = [
  {
    position: 1,
    domain: "competitor1.com",
    url: "/seo-automation-guide",
    title: "Complete SEO Automation Guide 2024",
    change: 0,
    trend: "stable",
  },
  {
    position: 2,
    domain: "seotools.com",
    url: "/automation-tools",
    title: "Best SEO Automation Tools",
    change: 1,
    trend: "up",
  },
  {
    position: 4,
    domain: "marketing.example.com",
    url: "/seo-software",
    title: "Top SEO Software Solutions",
    change: -2,
    trend: "down",
  },
  {
    position: 5,
    domain: "blog.competitor.com",
    url: "/automation-review",
    title: "SEO Automation Tools Review",
    change: 3,
    trend: "up",
  },
]

export function KeywordCompetitors({ keywordId }: KeywordCompetitorsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Competitors</CardTitle>
        <CardDescription>Other sites ranking for this keyword</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {competitors.map((competitor) => (
            <div
              key={competitor.position}
              className="flex items-center justify-between p-3 border border-slate-200 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <Badge variant="outline">#{competitor.position}</Badge>
                <div className="flex-1">
                  <p className="font-medium text-slate-900 text-sm">{competitor.title}</p>
                  <p className="text-xs text-green-600">{competitor.domain}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {competitor.change !== 0 && (
                  <div className="flex items-center space-x-1">
                    {competitor.trend === "up" ? (
                      <TrendingUp className="h-3 w-3 text-green-500" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-500" />
                    )}
                    <span className={`text-xs ${competitor.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {Math.abs(competitor.change)}
                    </span>
                  </div>
                )}
                <Button variant="ghost" size="sm">
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
