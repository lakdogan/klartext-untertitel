import { HashRouter, Navigate, Route, Routes } from "react-router"
import { ThemeProvider } from "@/proto/theme"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ProtoShell } from "@/proto/ProtoShell"
import { Konzept } from "@/proto/Konzept"
import { KitCheck } from "@/proto/KitCheck"
import { Board, VariantRoute } from "@/proto/Variants"
import { proto } from "@/screens"

/* Infrastruktur — pro Challenge nicht anfassen. Screens werden in src/screens/index.tsx registriert. */
export default function App() {
  const first = proto.screens[0]
  return (
    <ThemeProvider>
      <TooltipProvider>
        <HashRouter>
          <Routes>
            <Route element={<ProtoShell />}>
              {proto.screens.map((s) => (
                <Route key={s.id} path={s.path} element={s.element} />
              ))}
              <Route path="/varianten" element={<Board />} />
              <Route path="/varianten/:id" element={<VariantRoute />} />
              <Route path="/varianten/:id/look/:look" element={<VariantRoute />} />
              <Route path="/konzept" element={<Konzept />} />
              <Route path="/_kit" element={<KitCheck />} />
              <Route path="*" element={<Navigate to={first ? (first.demoPath ?? first.path) : "/konzept"} replace />} />
            </Route>
          </Routes>
        </HashRouter>
        <Toaster position="top-center" />
      </TooltipProvider>
    </ThemeProvider>
  )
}
