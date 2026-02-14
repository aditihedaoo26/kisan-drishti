/**
 * Trend Overview Chart
 * Line chart comparing multiple crops over the week.
 * Includes volatility indicator.
 */
"use client"

import { useApp } from "@/lib/app-context"
import { weeklyPriceData } from "@/lib/crop-data"
import { motion } from "framer-motion"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { BarChart3 } from "lucide-react"

export function TrendOverviewChart() {
  const { t, language } = useApp()

  const chartData = weeklyPriceData.map((d) => ({
    name: language === "hi" ? d.dayHi : d.day,
    [language === "hi" ? "गेहूं" : "Wheat"]: d.wheat,
    [language === "hi" ? "चावल" : "Rice"]: d.rice,
    [language === "hi" ? "सरसों" : "Mustard"]: d.mustard,
    [language === "hi" ? "टमाटर" : "Tomato"]: d.tomato,
    [language === "hi" ? "प्याज" : "Onion"]: d.onion,
    [language === "hi" ? "आलू" : "Potato"]: d.potato,
  }))

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="mb-4 flex items-center gap-2">
        <BarChart3 className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-bold text-foreground">{t.trendOverview}</h2>
      </div>

      <div className="rounded-xl border bg-card p-4 shadow-sm md:p-6">
        <div className="h-72 w-full md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(140, 15%, 88%)" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: "hsl(150, 10%, 40%)" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "hsl(150, 10%, 40%)" }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 100%)",
                  borderColor: "hsl(140, 15%, 88%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Line type="monotone" dataKey={language === "hi" ? "गेहूं" : "Wheat"} stroke="hsl(142, 52%, 36%)" strokeWidth={2} dot={{ r: 2 }} />
              <Line type="monotone" dataKey={language === "hi" ? "चावल" : "Rice"} stroke="hsl(200, 60%, 45%)" strokeWidth={2} dot={{ r: 2 }} />
              <Line type="monotone" dataKey={language === "hi" ? "सरसों" : "Mustard"} stroke="hsl(38, 92%, 50%)" strokeWidth={2} dot={{ r: 2 }} />
              <Line type="monotone" dataKey={language === "hi" ? "टमाटर" : "Tomato"} stroke="hsl(0, 72%, 51%)" strokeWidth={2} dot={{ r: 2 }} />
              <Line type="monotone" dataKey={language === "hi" ? "प्याज" : "Onion"} stroke="hsl(270, 50%, 55%)" strokeWidth={2} dot={{ r: 2 }} />
              <Line type="monotone" dataKey={language === "hi" ? "आलू" : "Potato"} stroke="hsl(30, 60%, 50%)" strokeWidth={2} dot={{ r: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.section>
  )
}
