/**
 * Voice Assistant Simulation
 * Floating mic button with pulse animation.
 * Shows simulated "listening" and "response" states.
 */
"use client"

import { useState, useEffect, useCallback } from "react"
import { useApp } from "@/lib/app-context"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, X } from "lucide-react"

type VoiceState = "idle" | "listening" | "responding"

export function VoiceAssistant() {
  const { t, language } = useApp()
  const [state, setState] = useState<VoiceState>("idle")
  const [showPanel, setShowPanel] = useState(false)

  const handleMicClick = useCallback(() => {
    if (state === "idle") {
      setShowPanel(true)
      setState("listening")
    }
  }, [state])

  // Simulate listening -> response cycle
  useEffect(() => {
    if (state === "listening") {
      const timer = setTimeout(() => setState("responding"), 2000)
      return () => clearTimeout(timer)
    }
    if (state === "responding") {
      const timer = setTimeout(() => {
        // Keep showing response
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [state])

  const handleClose = () => {
    setShowPanel(false)
    setState("idle")
  }

  return (
    <>
      {/* Floating Mic Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleMicClick}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
        aria-label={t.voiceAssistant}
      >
        {state === "listening" && (
          <>
            <span className="absolute inset-0 rounded-full bg-primary animate-pulse-ring" />
            <span className="absolute inset-0 rounded-full bg-primary animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
          </>
        )}
        <Mic className="relative h-6 w-6" />
      </motion.button>

      {/* Voice Panel Overlay */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-lg rounded-t-2xl border bg-card p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-card-foreground">{t.voiceAssistant}</h3>
              <button
                onClick={handleClose}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted transition-colors"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col items-center gap-4 py-4">
              {/* Mic icon with animation */}
              <div className="relative">
                {state === "listening" && (
                  <>
                    <span className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" />
                    <span className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" style={{ animationDelay: "0.7s" }} />
                  </>
                )}
                <div
                  className={`relative flex h-16 w-16 items-center justify-center rounded-full transition-colors ${
                    state === "listening"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Mic className="h-7 w-7" />
                </div>
              </div>

              {/* Status Text */}
              {state === "listening" && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm font-medium text-primary"
                >
                  {t.listening}
                </motion.p>
              )}

              {/* Response */}
              {state === "responding" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full rounded-lg bg-primary/5 border border-primary/20 p-4"
                >
                  <p className="text-sm leading-relaxed text-card-foreground">
                    {language === "hi" ? t.voiceResponseHi : t.voiceResponse}
                  </p>
                </motion.div>
              )}

              {state === "idle" && (
                <p className="text-sm text-muted-foreground">{t.tapToSpeak}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
