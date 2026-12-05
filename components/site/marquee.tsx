type MarqueeProps = {
  items: string[];
  dark?: boolean;
};

export function Marquee({ items, dark = false }: MarqueeProps) {
  return (
    <div
      className={`relative overflow-hidden border-y ${
        dark
          ? "border-navy-800 bg-navy-950 dark:bg-obsidian-900"
          : "border-steel-300 bg-steel-200 dark:border-navy-800 dark:bg-obsidian-900"
      }`}
      aria-label={items.join(" · ")}
    >
      <div className="flex w-max animate-marquee items-center py-4">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
            {items.map((item, index) => (
              <span
                key={`${group}-${item}-${index}`}
                className={`flex items-center gap-6 px-6 font-display text-sm font-bold uppercase tracking-[0.22em] sm:gap-10 sm:px-10 ${
                  dark ? "text-steel-100" : "text-navy-950 dark:text-steel-100"
                }`}
              >
                <span
                  className={`h-2 w-2 rotate-45 ${
                    dark ? "bg-brass-400" : "bg-brass-600 dark:bg-brass-400"
                  }`}
                  aria-hidden="true"
                />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
