import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, AlertCircle } from "lucide-react"

interface KeywordSerpFeaturesProps {
  keywordId: string
}

const serpFeatures = [
  {
    feature: "Featured Snippet",
    present: true,
    owner: "competitor1.com",
    opportunity: "high",
    description: "FAQ-style featured snippet about SEO automation benefits",
  },
  {
    feature: "People Also Ask",
    present: true,
    owner: "Multiple domains",
    opportunity: "medium",
    description: "4 related questions about SEO tools and automation",
  },
  {
    feature: "Video Results",
    present: false,
    owner: null,
    opportunity: "high",
    description: "No video content in top 10 - opportunity for video SEO",
  },
  {
    feature: "Image Pack",
    present: true,
    owner: "seotools.com",
    opportunity: "low",
    description: "Screenshots of SEO tool interfaces",
  },
  {
    feature: "Local Pack",
    present: false,
    owner: null,
    opportunity: "low",
    description: "Not applicable for this keyword type",
  },
  {
    feature: "Shopping Results",
    present: false,
    owner: null,
    opportunity: "medium",
    description: "Could target with SEO tool product listings",
  },
]

const getOpportunityColor = (opportunity: string) => {
  switch (opportunity) {
    case "high":
      return "bg-green-100 text-green-800"
    case "medium":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function KeywordSerpFeatures({ keywordId }: KeywordSerpFeaturesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>SERP Features Analysis</CardTitle>
        <CardDescription>Rich results and optimization opportunities</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {serpFeatures.map((feature) => (
            <div key={feature.feature} className="p-4 border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {feature.present ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-slate-400" />
                  )}
                  <span className="font-medium text-slate-900">{feature.feature}</span>
                </div>
                <Badge className={getOpportunityColor(feature.opportunity)}>{feature.opportunity}</Badge>
              </div>

              {feature.owner && (
                <p className="text-sm text-slate-600 mb-2">
                  <span className="font-medium">Owner:</span> {feature.owner}
                </p>
              )}

              <p className="text-sm text-slate-600">{feature.description}</p>

              {feature.opportunity === "high" && (
                <div className="mt-3 p-2 bg-blue-50 rounded flex items-start space-x-2">
                  <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-blue-800">
                    High opportunity - consider optimizing content for this SERP feature
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
