"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, AlertCircle, Target, Eye } from "lucide-react"

interface ContentSidebarProps {
  contentId: string
}

export function ContentSidebar({ contentId }: ContentSidebarProps) {
  const seoScore = 78
  const wordCount = 1247
  const targetWordCount = 1500

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">SEO Score</CardTitle>
          <CardDescription>Overall optimization rating</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-slate-900">{seoScore}/100</span>
              <Badge variant={seoScore >= 80 ? "default" : seoScore >= 60 ? "secondary" : "destructive"}>
                {seoScore >= 80 ? "Good" : seoScore >= 60 ? "Fair" : "Needs Work"}
              </Badge>
            </div>
            <Progress value={seoScore} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Content Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600">Word Count</span>
            <span className="font-medium">{wordCount.toLocaleString()}</span>
          </div>
          <Progress value={(wordCount / targetWordCount) * 100} className="h-2" />
          <p className="text-xs text-slate-500">Target: {targetWordCount.toLocaleString()} words</p>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm">Title optimized</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm">Meta description present</span>
            </div>
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <span className="text-sm">Add more internal links</span>
            </div>
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <span className="text-sm">Missing alt text for images</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Target Keywords</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <Label>Primary Keyword</Label>
            <Input defaultValue="seo automation" />
          </div>
          <div className="space-y-2">
            <Label>Secondary Keywords</Label>
            <div className="flex flex-wrap gap-1">
              <Badge variant="outline">seo tools 2024</Badge>
              <Badge variant="outline">automated seo</Badge>
              <Badge variant="outline">seo software</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Publishing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Status</Label>
            <Select defaultValue="draft">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="ready">Ready to Publish</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Project</Label>
            <Select defaultValue="blog">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="blog">Tech Blog</SelectItem>
                <SelectItem value="ecommerce">E-commerce Store</SelectItem>
                <SelectItem value="local">Local Business</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Author</Label>
            <Input defaultValue="John Doe" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Performance Prediction</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-slate-400" />
              <span className="text-sm">Ranking Potential</span>
            </div>
            <Badge variant="secondary">High</Badge>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Eye className="h-4 w-4 text-slate-400" />
              <span className="text-sm">Est. Traffic</span>
            </div>
            <span className="text-sm font-medium">2.1K visits/mo</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
