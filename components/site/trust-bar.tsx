import { BadgeCheck, Building2, FileCheck2, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Reveal from "./reveal";

const icons: LucideIcon[] = [BadgeCheck, Building2, FileCheck2, Wrench];

export function TrustBar({ credentials }: { credentials: string[] }) {
  return (
    <div className="border-y border-navy-800 bg-navy-950 text-steel-100 dark:border-navy-800 dark:bg-obsidian-900">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-6 py-7 lg:grid-cols-4 lg:py-8">
        {credentials.slice(0, 4).map((credential, index) => {
          const Icon = icons[index % icons.length];
          return (
            <Reveal key={credential} delay={index * 0.05} y={14} tilt={4}>
              <div className="flex items-center gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-brass-400/25 bg-navy-900 text-brass-400 dark:bg-navy-950">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold uppercase leading-snug tracking-[0.1em] text-steel-100 sm:text-sm">
                  {credential}
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
