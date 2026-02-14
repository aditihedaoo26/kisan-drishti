/**
 * Crop Price Cards
 * Grid of price cards with color-coded trend indicators.
 * Green glow = price up, Red highlight = price down.
 */
"use client"

import { useApp } from "@/lib/app-context"
import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  Wheat,
  Grip,
  Flower2,
  Apple,
  CircleDot,
  Egg,
} from "lucide-react"
import type { CropData } from "@/lib/crop-data"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wheat,
  Grip,
  Flower2,
  Apple,
  CircleDot,
  Egg,
}

function CropCard({ crop, index }: { crop: CropData; index: number }) {
  const { language, t } = useApp()
  const isUp = crop.price > crop.previousPrice
  const change = ((crop.price - crop.previousPrice) / crop.previousPrice) * 100
  const Icon = iconMap[crop.icon] || Wheat

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className={`relative overflow-hidden rounded-xl border-2 bg-card p-4 shadow-sm transition-all ${
        isUp
          ? "border-success/30 animate-glow"
          : "border-destructive/30"
      }`}
    >
      {/* Trend background accent */}
      <div
        className={`absolute inset-0 opacity-5 ${
          isUp ? "bg-success" : "bg-destructive"
        }`}
      />

      <div className="relative flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-lg ${
              isUp
                ? "bg-success/10 text-success"
                : "bg-destructive/10 text-destructive"
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground text-base">
              {language === "hi" ? crop.nameHi : crop.name}
            </h3>
            <p className="text-xs text-muted-foreground">{t.perQuintal}</p>
          </div>
        </div>

        {/* Trend arrow */}
        <div
          className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
            isUp
              ? "bg-success/10 text-success"
              : "bg-destructive/10 text-destructive"
          }`}
        >
          {isUp ? (
            <TrendingUp className="h-3.5 w-3.5" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5" />
          )}
          <span>{Math.abs(change).toFixed(1)}%</span>
        </div>
      </div>

      {/* Price */}
      <div className="relative mt-3">
        <span className="text-2xl font-bold text-card-foreground">
          {t.currency === "INR" ? "\u20B9" : "\u20B9"}
          {crop.price.toLocaleString("en-IN")}
        </span>
      </div>
    </motion.div>
  )
}

export function CropPriceCards() {
  const { crops, t } = useApp()

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-foreground">{t.cropPrices}</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {crops.map((crop, i) => (
          <CropCard key={crop.id} crop={crop} index={i} />
        ))}
      </div>
    </section>
  )
}
