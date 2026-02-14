/**
 * Language Toggle Component
 * Switches between English and Hindi with smooth transitions.
 * Shared across both dashboards.
 */
"use client"

import { useApp } from "@/lib/app-context"
import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LanguageToggle() {
  const { language, setLanguage, t } = useApp()

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLanguage(language === "en" ? "hi" : "en")}
      className="gap-2 border-primary/20 text-foreground hover:bg-primary/10 hover:text-foreground"
    >
      <Globe className="h-4 w-4" />
      <span>{language === "en" ? t.hindi : t.english}</span>
    </Button>
  )
}
