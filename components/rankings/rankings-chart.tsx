"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const chartData = [
  { date: "Jan 1", avgRank: 12.5, topKeywords: 45, visibility: 68 },
  { date: "Jan 8", avgRank: 11.8, topKeywords: 52, visibility: 72 },
  { date: "Jan 15", avgRank: 10.2, topKeywords: 68, visibility: 78 },
  { date: "Jan 22", avgRank: 9.7, topKeywords: 74, visibility: 82 },
  { date: "Jan 29", avgRank: 8.9, topKeywords: 89, visibility: 85 },
  { date: "Feb 5", avgRank: 8.3, topKeywords: 95, visibility: 88 },
]

export function RankingsChart() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Ranking Trends</CardTitle>
          <CardDescription>Track your keyword performance over time</CardDescription>
        </div>
        <Select defaultValue="30days">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">7 days</SelectItem>
            <SelectItem value="30days">30 days</SelectItem>
            <SelectItem value="90days">90 days</SelectItem>
            <SelectItem value="1year">1 year</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="avgRank"
              stroke="#ef4444"
              strokeWidth={2}
              name="Avg Position"
              dot={{ fill: "#ef4444" }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="topKeywords"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Top 10 Keywords"
              dot={{ fill: "#3b82f6" }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="visibility"
              stroke="#10b981"
              strokeWidth={2}
              name="Visibility %"
              dot={{ fill: "#10b981" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
