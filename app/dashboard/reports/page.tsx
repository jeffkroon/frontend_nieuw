import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Calendar, Clock } from "lucide-react"

const reports = [
  {
    id: 1,
    title: "Monthly SEO Performance Report",
    description: "Comprehensive analysis of keyword rankings and traffic trends",
    type: "PDF",
    date: "2024-01-15",
    status: "ready",
    size: "2.4 MB",
  },
  {
    id: 2,
    title: "Competitor Analysis Report",
    description: "Detailed comparison with top 5 competitors in your niche",
    type: "HTML",
    date: "2024-01-10",
    status: "ready",
    size: "1.8 MB",
  },
  {
    id: 3,
    title: "Content Opportunities Report",
    description: "AI-generated content suggestions based on keyword gaps",
    type: "PDF",
    date: "2024-01-08",
    status: "ready",
    size: "3.1 MB",
  },
  {
    id: 4,
    title: "Weekly Ranking Changes",
    description: "Summary of position changes for all tracked keywords",
    type: "HTML",
    date: "2024-01-05",
    status: "processing",
    size: "—",
  },
]

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Reports</h1>
        <p className="text-muted-foreground">Download and manage your SEO performance reports.</p>
      </div>

      <div className="grid gap-4">
        {reports.map((report) => (
          <Card key={report.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{report.title}</CardTitle>
                  <CardDescription>{report.description}</CardDescription>
                </div>
                <Badge variant={report.status === "ready" ? "default" : "secondary"} className="ml-4">
                  {report.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <FileText className="h-4 w-4" />
                    <span>{report.type}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(report.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{report.size}</span>
                  </div>
                </div>
                <Button size="sm" disabled={report.status !== "ready"} className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
