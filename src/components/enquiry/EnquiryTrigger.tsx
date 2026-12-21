"use client";

import { useEnquiry } from "./EnquiryProvider";

type Props = {
  subject?: string;
  context?: string;
  className?: string;
  children: React.ReactNode;
  /** Render as a whole clickable card instead of a <button>. */
  asCard?: boolean;
  "aria-label"?: string;
};

/**
 * Anything that would normally navigate to a detail page opens the
 * enquiry popup instead. Usable from server components.
 */
export default function EnquiryTrigger({ subject, context, className, children, asCard, ...rest }: Props) {
  const { open } = useEnquiry();
  const handle = () => open({ subject, context });

  if (asCard) {
    return (
      <div
        role="button"
        tabIndex={0}
        aria-label={rest["aria-label"]}
        onClick={handle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handle();
          }
        }}
        className={className}
      >
        {children}
      </div>
    );
  }

  return (
    <button type="button" onClick={handle} aria-label={rest["aria-label"]} className={className}>
      {children}
    </button>
  );
}
