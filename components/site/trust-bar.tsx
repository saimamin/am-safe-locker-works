import { BadgeCheck, Building2, FileCheck2, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: LucideIcon[] = [BadgeCheck, Building2, FileCheck2, Wrench];

export function TrustBar({ credentials }: { credentials: string[] }) {
  return (
    <div className="border-y border-border/10 bg-surface/70">
      <div className="container-x grid grid-cols-2 gap-x-3 gap-y-5 py-6 sm:gap-x-6 sm:gap-y-6 sm:py-8 lg:grid-cols-4 lg:py-10">
        {credentials.slice(0, 4).map((credential, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div key={credential} className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-background text-accent-text sm:h-10 sm:w-10">
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-bold uppercase leading-snug tracking-[0.06em] text-muted sm:text-xs sm:tracking-[0.1em] lg:text-sm">
                {credential.replace(/J858258-0/, "J858258\u20110")}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
