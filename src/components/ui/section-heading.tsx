interface SectionHeadingProps {
  readonly id?: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: string;
  readonly align?: "left" | "center";
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-violet-300 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span
          className="h-px w-8 bg-gradient-to-r from-violet-400 to-sky-400"
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-zinc-400">{description}</p>
      ) : null}
    </div>
  );
}
