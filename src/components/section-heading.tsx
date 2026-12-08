import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  titleA: string;
  titleB?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  titleA,
  titleB,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-4",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-10 bg-champagne/60" />
        <span className="eyebrow">{eyebrow}</span>
        {align === "center" && <span className="h-px w-10 bg-champagne/60" />}
      </div>
      <h2 className="mt-6 font-display text-4xl leading-[1.05] text-ivory sm:text-5xl lg:text-6xl">
        {titleA}
        {titleB && (
          <>
            {" "}
            <span className="italic text-champagne">{titleB}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="mt-6 text-sm leading-relaxed text-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
