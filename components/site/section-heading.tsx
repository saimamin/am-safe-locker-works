import Reveal from "./reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <p
        className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
          light ? "text-brass-400" : "text-brass-700 dark:text-brass-300"
        }`}
      >
        <span className="h-2 w-0.5 bg-current" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-3xl font-bold leading-[1.12] text-balance sm:text-4xl ${
          light ? "text-steel-50" : "text-navy-950 dark:text-steel-50"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-steel-300" : "text-steel-700 dark:text-steel-300"
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
