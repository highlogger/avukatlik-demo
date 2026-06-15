interface SectionHeadingProps {
  overline?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  overline,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      {overline && (
        <p className="text-gold-400 text-[11px] font-medium tracking-[0.25em] uppercase mb-6">
          {overline}
        </p>
      )}
      <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6">
        {title}
      </h2>
      {description && (
        <p className="text-stone-400 text-base lg:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
