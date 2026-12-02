"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"

const DISMISSAL_KEY = "nexdrak-cookie-notice-dismissed"

export default function CookieNotice() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    try {
      setIsVisible(window.localStorage.getItem(DISMISSAL_KEY) !== "true")
    } catch (error) {
      console.error("Could not read the cookie notice preference:", error)
      setIsVisible(true)
    }
  }, [])

  const dismissNotice = () => {
    setIsVisible(false)

    try {
      window.localStorage.setItem(DISMISSAL_KEY, "true")
    } catch (error) {
      console.error("Could not save the cookie notice preference:", error)
    }
  }

  if (!isVisible) return null

  return (
    <aside
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-4 bottom-4 z-[200] mx-auto flex max-w-3xl items-start gap-3 rounded-lg border border-border bg-background/95 p-4 text-foreground shadow-lg backdrop-blur-md"
    >
      <p className="flex-1 text-xs leading-relaxed sm:text-sm">
        Este sitio usa cookies necesarias para mantener tu sesión y recordar tus preferencias. Al continuar navegando, aceptas nuestros{" "}
        <Link href="/tos" className="underline underline-offset-2 hover:text-primary">Términos</Link>
        {" "}y el uso de cookies descrito en{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-primary">Privacidad</Link>
        {" "}y{" "}
        <Link href="/privacy#cookies" className="underline underline-offset-2 hover:text-primary">Cookies</Link>.
      </p>
      <button
        type="button"
        onClick={dismissNotice}
        aria-label="Cerrar aviso de cookies"
        className="shrink-0 rounded p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </aside>
  )
}
