import type { ReactNode } from "react";
import type { SiteSettings } from "@/lib/types";
import { ContentProtection } from "./content-protection";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { SupportCompanion } from "./support-companion";

export function SiteShell({ settings, children }: { settings: SiteSettings; children: ReactNode }) {
  return (
    <>
      <div className="site-protected flex min-h-screen flex-col print:hidden">
        <SiteHeader brandName={settings.brandName} />
        <main className="min-w-0 flex-1">{children}</main>
        <SiteFooter settings={settings} />
        <SupportCompanion variant="floating" />
        <ContentProtection />
      </div>
      <div className="hidden min-h-screen items-center justify-center p-10 text-center print:flex">
        <p className="font-display text-lg font-bold text-foreground">
          Printing and downloading content from {settings.brandName} is disabled.
        </p>
      </div>
    </>
  );
}
