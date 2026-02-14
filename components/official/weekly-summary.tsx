/**
 * Weekly Summary Panel
 * Quick stats for market officials: total updates, most changed crop, stability index.
 */
"use client"

import { useApp } from "@/lib/app-context"
import { motion } from "framer-motion"
import { RefreshCw, TrendingUp, Activity } from "lucide-react"

export function WeeklySummary() {
  const { t, totalUpdates, mostChangedCrop, crops, language } = useApp()

  // Calculate a simple stability index based on average price change %
  const avgChange =
    crops.reduce((sum, crop) => {
      return sum + Math.abs((crop.price - crop.previousPrice) / crop.previousPrice) * 100
    }, 0) / crops.length

  const isStable = avgChange < 7

  const stats = [
    {
      label: t.totalUpdates,
      value: totalUpdates.toString(),
      icon: RefreshCw,
      color: "bg-primary/10 text-primary",
    },
    {
      label: t.mostChanged,
      value: language === "hi"
        ? crops.find((c) => c.name === mostChangedCrop)?.nameHi || mostChangedCrop
        : mostChangedCrop,
      icon: TrendingUp,
      color: "bg-accent/10 text-accent",
    },
    {
      label: t.stabilityIndex,
      value: isStable ? t.stable : t.volatile,
      icon: Activity,
      color: isStable
        ? "bg-primary/10 text-primary"
        : "bg-destructive/10 text-destructive",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm"
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${stat.color}`}
          >
            <stat.icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
            <p className="text-xl font-bold text-card-foreground">{stat.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
