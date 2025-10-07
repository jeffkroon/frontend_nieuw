import { SchedulerHeader } from "@/components/scheduler/scheduler-header"
import { SchedulerStats } from "@/components/scheduler/scheduler-stats"
import { SchedulerList } from "@/components/scheduler/scheduler-list"
import { ActiveJobs } from "@/components/scheduler/active-jobs"

export default function SchedulerPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SchedulerHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <SchedulerStats />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <SchedulerList />
            </div>
            <ActiveJobs />
          </div>
        </div>
      </main>
    </div>
  )
}
