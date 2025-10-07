"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Save, Eye, Send } from "lucide-react"

interface ContentEditorProps {
  contentId: string
}

export function ContentEditor({ contentId }: ContentEditorProps) {
  const [title, setTitle] = useState("Complete Guide to SEO Automation in 2024")
  const [content, setContent] = useState(`# Complete Guide to SEO Automation in 2024

## Introduction

Search Engine Optimization (SEO) has evolved significantly over the years, and automation has become a crucial component for businesses looking to scale their digital marketing efforts effectively.

## What is SEO Automation?

SEO automation refers to the use of tools and software to streamline repetitive SEO tasks, allowing marketers to focus on strategy and high-level optimization decisions.

### Key Benefits

1. **Time Efficiency** - Automate routine tasks like rank tracking and reporting
2. **Consistency** - Ensure regular monitoring and optimization
3. **Scalability** - Handle multiple projects and keywords simultaneously
4. **Data-Driven Insights** - Get actionable recommendations based on data

## Essential SEO Automation Tools

### 1. Keyword Research Automation
- Automated keyword discovery
- Search volume tracking
- Competitor keyword analysis

### 2. Rank Tracking
- Daily position monitoring
- SERP feature tracking
- Competitor rank comparison

### 3. Content Optimization
- On-page SEO analysis
- Content gap identification
- Meta tag optimization

## Implementation Strategy

When implementing SEO automation, consider these key steps:

1. **Audit Current Processes** - Identify manual tasks that can be automated
2. **Choose the Right Tools** - Select tools that integrate well with your workflow
3. **Set Up Monitoring** - Configure alerts and reporting schedules
4. **Regular Review** - Continuously optimize your automation setup

## Conclusion

SEO automation is not about replacing human expertise but enhancing it. The right combination of automated tools and strategic thinking can significantly improve your SEO performance and ROI.`)

  const [isSaving, setIsSaving] = useState(false)

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => setIsSaving(false), 1000)
  }

  return (
    <div className="p-6">
      <Card>
        <CardHeader className="border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-xl font-semibold border-none p-0 focus-visible:ring-0"
              />
              <Badge variant="secondary">Draft</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline" size="sm" onClick={handleSave} disabled={isSaving}>
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? "Saving..." : "Save"}
              </Button>
              <Button size="sm">
                <Send className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[600px] border-none resize-none focus-visible:ring-0 font-mono text-sm"
            placeholder="Start writing your content..."
          />
        </CardContent>
      </Card>
    </div>
  )
}
