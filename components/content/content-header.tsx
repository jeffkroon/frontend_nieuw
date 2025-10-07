"use client"

import { Button } from "@/components/ui/button"
import { Plus, Upload, Download } from "lucide-react"
import { useState } from "react"
import { CreateContentDialog } from "./create-content-dialog"
import Link from "next/link"

export function ContentHeader() {
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="text-sm text-slate-600 hover:text-slate-900">
              Dashboard
            </Link>
            <span className="text-slate-400">/</span>
            <h1 className="text-lg font-semibold text-slate-900">Content Drafts</h1>
          </div>

          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm" onClick={() => setShowCreateDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Draft
            </Button>
          </div>
        </div>
      </div>

      <CreateContentDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} />
    </header>
  )
}
