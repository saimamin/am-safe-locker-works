import { BadgeCheck, Building2, FileCheck2, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: LucideIcon[] = [BadgeCheck, Building2, FileCheck2, Wrench];

export function TrustBar({ credentials }: { credentials: string[] }) {
  return (
    <div className="border-y border-border/10 bg-surface/70">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4 lg:py-10">
        {credentials.slice(0, 4).map((credential, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div key={credential} className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface text-accent-text">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold uppercase leading-snug tracking-[0.1em] text-foreground/75 sm:text-sm">
                {credential}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
