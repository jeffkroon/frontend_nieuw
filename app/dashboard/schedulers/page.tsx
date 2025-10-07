import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Plus, Play, Pause, Settings } from "lucide-react"

const schedulers = [
  {
    id: 1,
    name: "Daily Rank Tracking",
    description: "Track keyword positions daily for all projects",
    frequency: "Daily at 6:00 AM",
    lastRun: "2024-01-15 06:00",
    nextRun: "2024-01-16 06:00",
    status: "active",
    enabled: true,
  },
  {
    id: 2,
    name: "Weekly SERP Analysis",
    description: "Comprehensive SERP analysis for top keywords",
    frequency: "Weekly on Monday",
    lastRun: "2024-01-15 08:00",
    nextRun: "2024-01-22 08:00",
    status: "active",
    enabled: true,
  },
  {
    id: 3,
    name: "Monthly Content Audit",
    description: "Generate content opportunities and suggestions",
    frequency: "Monthly on 1st",
    lastRun: "2024-01-01 10:00",
    nextRun: "2024-02-01 10:00",
    status: "idle",
    enabled: false,
  },
]

export default function SchedulersPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Schedulers</h1>
          <p className="text-muted-foreground">Manage automated SEO tasks and their execution schedules.</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>New Schedule</span>
        </Button>
      </div>

      <div className="grid gap-4">
        {schedulers.map((scheduler) => (
          <Card key={scheduler.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{scheduler.name}</CardTitle>
                  <CardDescription>{scheduler.description}</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={scheduler.status === "active" ? "default" : "secondary"}>{scheduler.status}</Badge>
                  <Switch checked={scheduler.enabled} />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Frequency</p>
                    <p className="font-medium">{scheduler.frequency}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Last Run</p>
                    <p className="font-medium">{scheduler.lastRun}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Next Run</p>
                    <p className="font-medium">{scheduler.nextRun}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    {scheduler.status === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
