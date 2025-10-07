import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Target, Trophy, AlertTriangle } from "lucide-react"

export function RankingsOverview() {
  const stats = [
    {
      title: "Average Position",
      value: "8.3",
      change: "-1.2",
      trend: "up",
      description: "Improved from last week",
      icon: Target,
    },
    {
      title: "Top 3 Rankings",
      value: "89",
      change: "+12",
      trend: "up",
      description: "Keywords in top 3",
      icon: Trophy,
    },
    {
      title: "Top 10 Rankings",
      value: "342",
      change: "+18",
      trend: "up",
      description: "Keywords in top 10",
      icon: TrendingUp,
    },
    {
      title: "Position Drops",
      value: "23",
      change: "-5",
      trend: "up",
      description: "Keywords that dropped",
      icon: AlertTriangle,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="flex items-center space-x-1 text-xs mt-1">
              {stat.trend === "up" ? (
                <TrendingUp className="h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
              <span className={stat.trend === "up" ? "text-green-600" : "text-red-600"}>{stat.change}</span>
              <span className="text-slate-500">{stat.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
