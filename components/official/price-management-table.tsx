/**
 * Price Management Table
 * Editable crop prices for market officials.
 * Updates are reflected instantly in farmer dashboard (shared context).
 */
"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { Save, Pencil, TrendingUp, TrendingDown } from "lucide-react"

export function PriceManagementTable() {
  const { crops, updateCropPrice, language, t } = useApp()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")

  const handleEdit = (cropId: string, currentPrice: number) => {
    setEditingId(cropId)
    setEditValue(currentPrice.toString())
  }

  const handleSave = (cropId: string) => {
    const newPrice = parseFloat(editValue)
    if (isNaN(newPrice) || newPrice <= 0) return

    updateCropPrice(cropId, newPrice)
    setEditingId(null)
    toast.success(t.priceUpdated)
  }

  const handleKeyDown = (e: React.KeyboardEvent, cropId: string) => {
    if (e.key === "Enter") handleSave(cropId)
    if (e.key === "Escape") setEditingId(null)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h2 className="mb-4 text-xl font-bold text-foreground">{t.priceManagement}</h2>

      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        {/* Table header */}
        <div className="grid grid-cols-12 gap-2 border-b bg-muted/50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <div className="col-span-4 sm:col-span-3">
            {language === "hi" ? "फसल" : "Crop"}
          </div>
          <div className="col-span-3 sm:col-span-3 text-right">
            {language === "hi" ? "वर्तमान भाव" : "Current Price"}
          </div>
          <div className="col-span-2 sm:col-span-3 text-right">
            {language === "hi" ? "बदलाव" : "Change"}
          </div>
          <div className="col-span-3 text-right">
            {language === "hi" ? "कार्रवाई" : "Action"}
          </div>
        </div>

        {/* Table rows */}
        {crops.map((crop, index) => {
          const isUp = crop.price > crop.previousPrice
          const change =
            ((crop.price - crop.previousPrice) / crop.previousPrice) * 100
          const isEditing = editingId === crop.id

          return (
            <motion.div
              key={crop.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="grid grid-cols-12 gap-2 items-center border-b last:border-b-0 px-4 py-3 transition-colors hover:bg-muted/30"
            >
              {/* Crop name */}
              <div className="col-span-4 sm:col-span-3">
                <span className="font-medium text-card-foreground">
                  {language === "hi" ? crop.nameHi : crop.name}
                </span>
              </div>

              {/* Current price (editable) */}
              <div className="col-span-3 sm:col-span-3 text-right">
                {isEditing ? (
                  <input
                    type="number"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, crop.id)}
                    className="w-full max-w-[120px] ml-auto rounded border bg-background px-2 py-1 text-right text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                    autoFocus
                  />
                ) : (
                  <span className="font-semibold text-card-foreground">
                    {"\u20B9"}{crop.price.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              {/* Change */}
              <div className="col-span-2 sm:col-span-3 text-right">
                <span
                  className={`inline-flex items-center gap-1 text-sm font-medium ${
                    isUp ? "text-success" : "text-destructive"
                  }`}
                >
                  {isUp ? (
                    <TrendingUp className="h-3.5 w-3.5" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5" />
                  )}
                  {Math.abs(change).toFixed(1)}%
                </span>
              </div>

              {/* Action */}
              <div className="col-span-3 flex justify-end">
                {isEditing ? (
                  <button
                    onClick={() => handleSave(crop.id)}
                    className="flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {t.save}
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(crop.id, crop.price)}
                    className="flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {t.updatePrice}
                  </button>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.section>
  )
}
