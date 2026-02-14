/**
 * Insights Section
 * Weekly price trend chart (Recharts) + recommendation & volatility cards.
 * Smooth fade-in animations on scroll.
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
import {
  TrendingUp,
  AlertTriangle,
  Lightbulb,
} from "lucide-react"

export function Insights() {
  const { t, language } = useApp()

  // Transform data for locale
  const chartData = weeklyPriceData.map((d) => ({
    name: language === "hi" ? d.dayHi : d.day,
    [language === "hi" ? "गेहूं" : "Wheat"]: d.wheat,
    [language === "hi" ? "चावल" : "Rice"]: d.rice,
    [language === "hi" ? "सरसों" : "Mustard"]: d.mustard,
    [language === "hi" ? "टमाटर" : "Tomato"]: d.tomato,
  }))

  const wheatKey = language === "hi" ? "गेहूं" : "Wheat"
  const riceKey = language === "hi" ? "चावल" : "Rice"
  const mustardKey = language === "hi" ? "सरसों" : "Mustard"
  const tomatoKey = language === "hi" ? "टमाटर" : "Tomato"

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <h2 className="mb-4 text-xl font-bold text-foreground">{t.insights}</h2>

      {/* Weekly Price Trend Chart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl border bg-card p-4 shadow-sm md:p-6"
      >
        <h3 className="mb-4 text-base font-semibold text-card-foreground">{t.weeklyPriceTrend}</h3>
        <div className="h-64 w-full md:h-72">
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
                tickFormatter={(value) => `${value}`}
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
              <Line
                type="monotone"
                dataKey={wheatKey}
                stroke="hsl(142, 52%, 36%)"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey={riceKey}
                stroke="hsl(200, 60%, 45%)"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey={mustardKey}
                stroke="hsl(38, 92%, 50%)"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey={tomatoKey}
                stroke="hsl(0, 72%, 51%)"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Recommendation + Volatility Cards */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Recommendation Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="flex gap-3 rounded-xl border bg-card p-4 shadow-sm"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground">{t.recommendation}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {t.recommendationText}
            </p>
          </div>
        </motion.div>

        {/* Most Volatile Crop Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          className="flex gap-3 rounded-xl border border-destructive/20 bg-card p-4 shadow-sm"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground">
              {t.volatileMarket}: {t.mostVolatileCrop}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {t.volatilityNote}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
