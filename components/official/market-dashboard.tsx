/**
 * Market Official Dashboard
 * Professional admin interface with:
 * - Editable price management table
 * - Price trend overview chart
 * - Weekly summary stats panel
 */
"use client"

import { useApp } from "@/lib/app-context"
import { LanguageToggle } from "@/components/language-toggle"
import { PriceManagementTable } from "@/components/official/price-management-table"
import { TrendOverviewChart } from "@/components/official/trend-overview-chart"
import { WeeklySummary } from "@/components/official/weekly-summary"
import { motion } from "framer-motion"
import { Sprout, LogOut, Shield } from "lucide-react"

export function MarketDashboard() {
  const { t, setRole } = useApp()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-foreground leading-tight">{t.appName}</h1>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Shield className="h-3 w-3" />
                {t.officialDashboard}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              onClick={() => setRole(null)}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-destructive/20 px-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
              aria-label={t.logout}
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">{t.logout}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col gap-8"
        >
          {/* Welcome */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-lg font-semibold text-foreground"
          >
            {t.welcomeOfficial}
          </motion.p>

          {/* Weekly Summary Stats */}
          <WeeklySummary />

          {/* Price Management Table */}
          <PriceManagementTable />

          {/* Trend Overview Chart */}
          <TrendOverviewChart />
        </motion.div>
      </main>
    </div>
  )
}
