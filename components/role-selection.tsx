/**
 * Role Selection Screen
 * Landing page with large, accessible buttons for Farmer / Market Official.
 * Includes app branding, tagline, and language toggle.
 */
"use client"

import { useApp } from "@/lib/app-context"
import { LanguageToggle } from "@/components/language-toggle"
import { motion } from "framer-motion"
import { Sprout, TrendingUp, BarChart3, Shield } from "lucide-react"

export function RoleSelection() {
  const { t, setRole } = useApp()

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top bar with language toggle */}
      <header className="flex items-center justify-end p-4">
        <LanguageToggle />
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg text-center"
        >
          {/* Logo / Brand */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg"
          >
            <Sprout className="h-10 w-10" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance"
          >
            {t.appName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-2 text-muted-foreground text-lg"
          >
            {t.tagline}
          </motion.p>

          {/* Role selection heading */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-10 mb-6"
          >
            <h2 className="text-xl font-semibold text-foreground">{t.selectRole}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t.roleDescription}</p>
          </motion.div>

          {/* Role Buttons */}
          <div className="flex flex-col gap-4">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setRole("farmer")}
              className="group flex items-center gap-4 rounded-xl border-2 border-primary/20 bg-card p-6 text-left shadow-sm transition-colors hover:border-primary hover:bg-primary/5"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <TrendingUp className="h-7 w-7" />
              </div>
              <div>
                <span className="text-lg font-semibold text-foreground">{t.loginAsFarmer}</span>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {t.language === "भाषा" ? "फसल भाव, लाभ कैलकुलेटर और बाज़ार अंतर्दृष्टि" : "Crop prices, profit calculator & market insights"}
                </p>
              </div>
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setRole("official")}
              className="group flex items-center gap-4 rounded-xl border-2 border-primary/20 bg-card p-6 text-left shadow-sm transition-colors hover:border-primary hover:bg-primary/5"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Shield className="h-7 w-7" />
              </div>
              <div>
                <span className="text-lg font-semibold text-foreground">{t.loginAsOfficial}</span>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {t.language === "भाषा" ? "मूल्य प्रबंधन, रुझान विश्लेषण और रिपोर्ट" : "Price management, trend analysis & reports"}
                </p>
              </div>
            </motion.button>
          </div>

          {/* Feature highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-10 flex items-center justify-center gap-6 text-xs text-muted-foreground"
          >
            <span className="flex items-center gap-1">
              <BarChart3 className="h-3.5 w-3.5" />
              Real-time Data
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5" />
              Market Trends
            </span>
            <span className="flex items-center gap-1">
              <Sprout className="h-3.5 w-3.5" />
              6 Crops
            </span>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
