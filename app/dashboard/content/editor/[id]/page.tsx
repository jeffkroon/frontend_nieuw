import { ContentEditor } from "@/components/content/content-editor"
import { ContentSidebar } from "@/components/content/content-sidebar"

interface ContentEditorPageProps {
  params: {
    id: string
  }
}

export default function ContentEditorPage({ params }: ContentEditorPageProps) {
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
              <a href="/dashboard/content" className="text-sm text-slate-600 hover:text-slate-900">
                Content
              </a>
              <span className="text-slate-400">/</span>
              <h1 className="text-lg font-semibold text-slate-900">Editor</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <main className="flex-1">
          <ContentEditor contentId={params.id} />
        </main>
        <aside className="w-80 border-l border-slate-200 bg-white">
          <ContentSidebar contentId={params.id} />
        </aside>
      </div>
    </div>
  )
}
