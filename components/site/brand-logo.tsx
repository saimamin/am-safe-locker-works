export function BrandLogo({
  className = "h-9 w-auto",
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/logo-transparent.png"
        alt="AM Safe & Works Logo"
        className={`h-9 sm:h-10 w-auto object-contain drop-shadow-sm ${invert ? "brightness-0 invert" : ""}`}
      />
      <div className="flex flex-col">
        <span className={`font-display text-sm sm:text-base font-extrabold tracking-tight leading-none ${invert ? "text-white" : "text-navy-950 dark:text-white"}`}>
          AM SAFE
        </span>
        <span className={`text-[9px] sm:text-[10px] font-bold tracking-[0.2em] uppercase mt-0.5 ${invert ? "text-steel-300" : "text-steel-600 dark:text-steel-300"}`}>
          &amp; WORKS
        </span>
      </div>
    </div>
  );
}
