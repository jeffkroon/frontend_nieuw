"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface KeywordRankingHistoryProps {
  keywordId: string
}

const historyData = [
  { date: "Dec 1", rank: 25, visibility: 15 },
  { date: "Dec 8", rank: 22, visibility: 18 },
  { date: "Dec 15", rank: 18, visibility: 25 },
  { date: "Dec 22", rank: 15, visibility: 32 },
  { date: "Dec 29", rank: 12, visibility: 45 },
  { date: "Jan 5", rank: 8, visibility: 58 },
  { date: "Jan 12", rank: 5, visibility: 72 },
  { date: "Jan 19", rank: 3, visibility: 85 },
]

export function KeywordRankingHistory({ keywordId }: KeywordRankingHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ranking History</CardTitle>
        <CardDescription>Position changes over the last 60 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={historyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[1, 30]} reversed />
            <Tooltip
              formatter={(value, name) => [
                name === "rank" ? `#${value}` : `${value}%`,
                name === "rank" ? "Position" : "Visibility",
              ]}
            />
            <Line
              type="monotone"
              dataKey="rank"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
