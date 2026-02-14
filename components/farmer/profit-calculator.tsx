/**
 * Profit Calculator
 * Select crop + enter weight -> instant earnings estimate.
 * Animated number display for visual impact.
 */
"use client"

import { useState, useEffect } from "react"
import { useApp } from "@/lib/app-context"
import { motion, AnimatePresence } from "framer-motion"
import { Calculator, ChevronDown } from "lucide-react"

export function ProfitCalculator() {
  const { crops, language, t } = useApp()
  const [selectedCropId, setSelectedCropId] = useState("")
  const [weight, setWeight] = useState("")
  const [earnings, setEarnings] = useState<number | null>(null)
  const [displayedEarnings, setDisplayedEarnings] = useState(0)

  // Animated number counter
  useEffect(() => {
    if (earnings === null) {
      setDisplayedEarnings(0)
      return
    }
    const target = earnings
    const duration = 600
    const startTime = Date.now()
    const startValue = displayedEarnings

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayedEarnings(Math.round(startValue + (target - startValue) * eased))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [earnings])

  const handleCalculate = () => {
    const crop = crops.find((c) => c.id === selectedCropId)
    if (!crop || !weight) return
    // Price is per quintal (100 kg), weight is in kg
    const result = (crop.price / 100) * parseFloat(weight)
    setEarnings(Math.round(result))
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-xl border bg-card p-6 shadow-sm"
    >
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Calculator className="h-5 w-5" />
        </div>
        <h2 className="text-xl font-bold text-card-foreground">{t.profitCalculator}</h2>
      </div>

      <div className="flex flex-col gap-4">
        {/* Crop selector */}
        <div className="relative">
          <select
            value={selectedCropId}
            onChange={(e) => setSelectedCropId(e.target.value)}
            className="w-full appearance-none rounded-lg border bg-background px-4 py-3 pr-10 text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">{t.selectCrop}</option>
            {crops.map((crop) => (
              <option key={crop.id} value={crop.id}>
                {language === "hi" ? crop.nameHi : crop.name} - {"\u20B9"}{crop.price.toLocaleString("en-IN")}/{t.perQuintal}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>

        {/* Weight input */}
        <input
          type="number"
          placeholder={t.enterWeight}
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="w-full rounded-lg border bg-background px-4 py-3 text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          min="0"
        />

        {/* Calculate button */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={handleCalculate}
          disabled={!selectedCropId || !weight}
          className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-opacity disabled:opacity-50"
        >
          {t.calculate}
        </motion.button>

        {/* Earnings display */}
        <AnimatePresence>
          {earnings !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden rounded-lg border-2 border-primary/20 bg-primary/5 p-4 text-center"
            >
              <p className="text-sm font-medium text-muted-foreground">{t.estimatedEarnings}</p>
              <p className="mt-1 text-3xl font-bold text-primary">
                {"\u20B9"}{displayedEarnings.toLocaleString("en-IN")}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
