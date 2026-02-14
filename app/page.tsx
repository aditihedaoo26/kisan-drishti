/**
 * KISAN-DRISHTI - Main Entry Point
 * 
 * Routes to the appropriate view based on user role:
 * - null  -> Role Selection screen
 * - farmer -> Farmer Dashboard
 * - official -> Market Official Dashboard
 */
"use client"

import { useApp } from "@/lib/app-context"
import { RoleSelection } from "@/components/role-selection"
import { FarmerDashboard } from "@/components/farmer/farmer-dashboard"
import { MarketDashboard } from "@/components/official/market-dashboard"
import { AnimatePresence, motion } from "framer-motion"

export default function Page() {
  const { role } = useApp()

  return (
    <AnimatePresence mode="wait">
      {role === null && (
        <motion.div
          key="role-selection"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <RoleSelection />
        </motion.div>
      )}
      {role === "farmer" && (
        <motion.div
          key="farmer-dashboard"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <FarmerDashboard />
        </motion.div>
      )}
      {role === "official" && (
        <motion.div
          key="market-dashboard"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <MarketDashboard />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
