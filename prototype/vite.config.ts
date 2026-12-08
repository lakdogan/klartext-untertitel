import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { viteSingleFile } from "vite-plugin-singlefile"

// `pnpm build`         → dist/ (normaler statischer Build)
// `pnpm build:single`  → ../deliverables/prototype/index.html (EINE Datei, offline lauffähig, per Teams teilbar)
export default defineConfig(({ mode }) => {
  const single = mode === "single"
  return {
    base: "./",
    plugins: [react(), tailwindcss(), ...(single ? [viteSingleFile()] : [])],
    resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
    server: { port: 5180, strictPort: true, host: "127.0.0.1" },
    // Häufig genutzte Pakete vorab bündeln, damit der erste Import mitten im Hackathon keinen Neuaufbau auslöst.
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react-router",
        "radix-ui",
        "lucide-react",
        "class-variance-authority",
        "clsx",
        "tailwind-merge",
        "sonner",
        "vaul",
        "cmdk",
        "recharts",
        "motion/react",
        "date-fns",
        "date-fns/locale",
        "zustand",
        "react-hook-form",
        "zod",
        "@hookform/resolvers/zod",
        "embla-carousel-react",
        "input-otp",
        "react-day-picker",
        "react-resizable-panels",
        "@base-ui/react",
        "@shadcn/react/message-scroller",
      ],
    },
    preview: { port: 4173, host: "127.0.0.1" },
    build: single
      ? { outDir: "../deliverables/prototype", emptyOutDir: true, chunkSizeWarningLimit: 100_000 }
      : { outDir: "dist", chunkSizeWarningLimit: 5_000 },
  }
})
