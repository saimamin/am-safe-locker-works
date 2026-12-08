import type { ReactNode } from "react";
import type { SiteSettings } from "@/lib/types";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { SupportCompanion } from "./support-companion";

export function SiteShell({ settings, children }: { settings: SiteSettings; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader brandName={settings.brandName} />
      <main className="min-w-0 flex-1">{children}</main>
      <SiteFooter settings={settings} />
      <SupportCompanion variant="floating" />
    </div>
  );
}
