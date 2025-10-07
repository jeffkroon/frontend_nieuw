"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Edit, Eye, Calendar, Target } from "lucide-react"

const contentDrafts = [
  {
    id: "1",
    title: "Complete Guide to SEO Automation in 2024",
    description: "Comprehensive guide covering the latest SEO automation tools and techniques for modern businesses.",
    status: "ready",
    type: "blog",
    project: "Tech Blog",
    wordCount: 2450,
    targetKeywords: ["seo automation", "seo tools 2024", "automated seo"],
    createdAt: "2024-01-10",
    updatedAt: "2024-01-15",
    scheduledFor: null,
    author: "John Doe",
  },
  {
    id: "2",
    title: "Best Keyword Research Tools for E-commerce",
    description: "In-depth comparison of keyword research tools specifically for e-commerce businesses.",
    status: "in-progress",
    type: "blog",
    project: "E-commerce Store",
    wordCount: 1200,
    targetKeywords: ["keyword research tools", "ecommerce seo", "product keywords"],
    createdAt: "2024-01-12",
    updatedAt: "2024-01-14",
    scheduledFor: null,
    author: "Jane Smith",
  },
  {
    id: "3",
    title: "Local SEO Optimization Checklist",
    description: "Step-by-step checklist for optimizing local business websites for search engines.",
    status: "draft",
    type: "page",
    project: "Local Business",
    wordCount: 800,
    targetKeywords: ["local seo", "local business optimization", "google my business"],
    createdAt: "2024-01-08",
    updatedAt: "2024-01-08",
    scheduledFor: null,
    author: "Mike Johnson",
  },
  {
    id: "4",
    title: "SERP Analysis: Understanding Search Results",
    description: "Learn how to analyze search engine results pages to improve your SEO strategy.",
    status: "ready",
    type: "blog",
    project: "Tech Blog",
    wordCount: 1850,
    targetKeywords: ["serp analysis", "search results analysis", "seo strategy"],
    createdAt: "2024-01-05",
    updatedAt: "2024-01-13",
    scheduledFor: "2024-01-20",
    author: "Sarah Wilson",
  },
  {
    id: "5",
    title: "Content Optimization for Voice Search",
    description: "Strategies for optimizing content to rank well in voice search results.",
    status: "in-progress",
    type: "blog",
    project: "Tech Blog",
    wordCount: 950,
    targetKeywords: ["voice search seo", "voice search optimization", "conversational keywords"],
    createdAt: "2024-01-11",
    updatedAt: "2024-01-15",
    scheduledFor: null,
    author: "Alex Chen",
  },
  {
    id: "6",
    title: "E-commerce Product Page SEO Template",
    description: "Optimized template for e-commerce product pages with SEO best practices built-in.",
    status: "published",
    type: "product",
    project: "E-commerce Store",
    wordCount: 650,
    targetKeywords: ["product page seo", "ecommerce optimization", "product descriptions"],
    createdAt: "2024-01-03",
    updatedAt: "2024-01-09",
    scheduledFor: null,
    author: "Lisa Brown",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "ready":
      return "bg-green-100 text-green-800"
    case "in-progress":
      return "bg-yellow-100 text-yellow-800"
    case "draft":
      return "bg-gray-100 text-gray-800"
    case "published":
      return "bg-blue-100 text-blue-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case "blog":
      return Edit
    case "page":
      return Eye
    case "product":
      return Target
    default:
      return Edit
  }
}

export function ContentGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {contentDrafts.map((draft) => {
        const TypeIcon = getTypeIcon(draft.type)
        return (
          <Card key={draft.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <TypeIcon className="h-4 w-4 text-slate-400" />
                  <Badge className={getStatusColor(draft.status)}>{draft.status}</Badge>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
              <CardTitle className="text-lg leading-tight">{draft.title}</CardTitle>
              <CardDescription className="text-sm">{draft.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Project:</span>
                <span className="font-medium">{draft.project}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Word Count:</span>
                <span className="font-medium">{draft.wordCount.toLocaleString()}</span>
              </div>

              <div className="space-y-2">
                <span className="text-sm text-slate-600">Target Keywords:</span>
                <div className="flex flex-wrap gap-1">
                  {draft.targetKeywords.slice(0, 2).map((keyword) => (
                    <Badge key={keyword} variant="outline" className="text-xs">
                      {keyword}
                    </Badge>
                  ))}
                  {draft.targetKeywords.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{draft.targetKeywords.length - 2}
                    </Badge>
                  )}
                </div>
              </div>

              {draft.scheduledFor && (
                <div className="flex items-center space-x-2 text-sm text-purple-600">
                  <Calendar className="h-3 w-3" />
                  <span>Scheduled: {new Date(draft.scheduledFor).toLocaleDateString()}</span>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>By {draft.author}</span>
                  <span>Updated {new Date(draft.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button size="sm" className="flex-1">
                  Edit
                </Button>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
