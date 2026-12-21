export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false,
  action,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
  action?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <div
      className={`flex flex-col gap-6 ${
        center ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"
      }`}
    >
      <div className={center ? "max-w-3xl" : "max-w-2xl"}>
        <p data-reveal className={`eyebrow ${light ? "!text-saffron-300" : ""}`}>
          {eyebrow}
        </p>
        <h2 data-reveal className={`h-display mt-3 ${light ? "text-white [&_span]:!text-saffron-300" : "text-ink"}`}>
          {title}
        </h2>
      </div>
      {(text || action) && (
        <div data-reveal className={`flex flex-col gap-5 ${center ? "max-w-2xl items-center" : "max-w-md"}`}>
          {text && <p className={light ? "text-white/70" : "text-ink/65"}>{text}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
