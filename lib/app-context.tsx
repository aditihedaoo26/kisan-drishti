/**
 * KISAN-DRISHTI - Application Context
 * 
 * Shared state management using React Context.
 * Manages: crop prices, language, role, and update tracking.
 * No backend required -- all state lives in memory.
 */
"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import { initialCropData, type CropData } from "@/lib/crop-data"
import en from "@/lib/locales/en"
import hi from "@/lib/locales/hi"

export type Language = "en" | "hi"
export type Role = "farmer" | "official" | null

interface AppState {
  // Language
  language: Language
  setLanguage: (lang: Language) => void
  t: typeof en

  // Role & navigation
  role: Role
  setRole: (role: Role) => void

  // Crop data (shared between farmer & official)
  crops: CropData[]
  updateCropPrice: (cropId: string, newPrice: number) => void

  // Stats for official dashboard
  totalUpdates: number
  mostChangedCrop: string
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const [role, setRole] = useState<Role>(null)
  const [crops, setCrops] = useState<CropData[]>(initialCropData)
  const [totalUpdates, setTotalUpdates] = useState(0)
  const [mostChangedCrop, setMostChangedCrop] = useState("Wheat")

  // Translation lookup based on current language
  const t = language === "en" ? en : hi

  // Update a crop's price (from market official dashboard)
  const updateCropPrice = useCallback((cropId: string, newPrice: number) => {
    setCrops((prev) =>
      prev.map((crop) =>
        crop.id === cropId
          ? { ...crop, previousPrice: crop.price, price: newPrice }
          : crop
      )
    )
    setTotalUpdates((prev) => prev + 1)

    // Determine most changed crop by % difference
    const target = crops.find((c) => c.id === cropId)
    if (target) {
      setMostChangedCrop(target.name)
    }
  }, [crops])

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        role,
        setRole,
        crops,
        updateCropPrice,
        totalUpdates,
        mostChangedCrop,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
