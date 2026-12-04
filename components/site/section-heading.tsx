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
      <span className={light ? "eyebrow !text-accent-text" : "eyebrow"}>
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-[1.1] text-balance sm:text-4xl lg:text-5xl ${
          light ? "text-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            light ? "text-muted" : "text-foreground/60"
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
