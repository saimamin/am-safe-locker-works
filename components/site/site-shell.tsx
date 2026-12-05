import type { ReactNode } from "react";
import type { SiteSettings } from "@/lib/types";
import { ThemeProvider } from "./theme-provider";
import { CartProvider } from "./cart-provider";
import { CartDrawer } from "./cart-drawer";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { AiAssistPill } from "./ai-assist-pill";
import { ScrollProgressBar } from "./motion-primitives";

export function SiteShell({ settings, children }: { settings: SiteSettings; children: ReactNode }) {
  return (
    <ThemeProvider>
      <CartProvider settings={settings}>
        <div className="flex min-h-screen flex-col bg-steel-100 text-navy-950 transition-colors duration-300 dark:bg-obsidian-950 dark:text-steel-100">
          <ScrollProgressBar />
          <SiteHeader brandName={settings.brandName} />
          <main className="flex-1">{children}</main>
          <SiteFooter settings={settings} />
          <CartDrawer />
          <AiAssistPill />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}
