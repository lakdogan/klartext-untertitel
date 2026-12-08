/* Hell/Dunkel-Umschaltung. Synchronisiert sich über localStorage zwischen Bühne und Handy-Rahmen (iframe). */
import * as React from "react"

type Theme = "light" | "dark"
const KEY = "proto:theme"

const read = (): Theme => {
  try {
    return localStorage.getItem(KEY) === "dark" ? "dark" : "light"
  } catch {
    return "light"
  }
}
const apply = (t: Theme) => document.documentElement.classList.toggle("dark", t === "dark")

apply(read()) // vor dem ersten Rendern, damit nichts aufblitzt

type ThemeContext = { theme: Theme; resolvedTheme: Theme; setTheme: (t: Theme) => void }
const Ctx = React.createContext<ThemeContext>({ theme: "light", resolvedTheme: "light", setTheme: () => {} })

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, set] = React.useState<Theme>(read)

  const setTheme = React.useCallback((t: Theme) => {
    try {
      localStorage.setItem(KEY, t)
    } catch {
      /* ohne Speicher gilt die Wahl nur in diesem Dokument */
    }
    apply(t)
    set(t)
  }, [])

  React.useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY) return
      const t = read()
      apply(t)
      set(t)
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const value = React.useMemo(() => ({ theme, resolvedTheme: theme, setTheme }), [theme, setTheme])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useTheme = () => React.useContext(Ctx)
