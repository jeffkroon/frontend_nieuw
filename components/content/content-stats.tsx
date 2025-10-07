import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Edit, CheckCircle, Clock } from "lucide-react"

export function ContentStats() {
  const stats = [
    {
      title: "Total Drafts",
      value: "23",
      description: "All content pieces",
      icon: FileText,
      color: "text-blue-600",
    },
    {
      title: "In Progress",
      value: "8",
      description: "Being worked on",
      icon: Edit,
      color: "text-yellow-600",
    },
    {
      title: "Ready to Publish",
      value: "5",
      description: "Completed drafts",
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "Scheduled",
      value: "3",
      description: "Auto-publish queue",
      icon: Clock,
      color: "text-purple-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <p className="text-xs text-slate-500">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
